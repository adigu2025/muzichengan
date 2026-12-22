// 衛教專區的收錄規則（純函式，測試在 tests/articles.test.mjs）
// 只取標題、開頭一兩句、日期、標籤與網址；全文留在醫師的網誌，不複製到官網

// label：只收有這個標籤、而且附參考文獻的文章。林醫師的文章全收（案例文除外）；李醫師由他自己加標籤決定（規則在 診所官網架構企劃.md）
export const SOURCES = [
  { author: 'lin', blog: 'https://yantinglinmd.blogspot.com', label: null },
  { author: 'lee', blog: 'https://drleetalktalk.blogspot.com', label: '診所官網' },
];

// 主題：labels 對 Blogger 標籤，title 對標題。一篇可以屬於多個主題，都對不到的放最後一個
export const TOPICS = [
  { id: 'stomach', name: '胃與食道', summary: '胃鏡、胃食道逆流、幽門桿菌、消化性潰瘍。', labels: ['胃', '食道', '幽門桿菌', '胃食道逆流', '消化性潰瘍'], title: /胃鏡|胃食道|幽門桿菌|十二指腸/ },
  { id: 'colon', name: '大腸與肛門', summary: '大腸鏡、瘜肉、大腸癌篩檢、痔瘡。', labels: ['大腸', '瘜肉', '痔瘡', '肛門', '腸道菌'], title: /大腸|闌尾|痔瘡/ },
  { id: 'liver', name: '肝膽', summary: '脂肪肝、病毒性肝炎、酒精與肝臟、膽結石。', labels: ['肝', '脂肪肝', '膽', '酒精'], title: /脂肪肝|膽囊|膽管|肝炎/ },
  { id: 'chronic', name: '三高與體重', summary: '高血壓、糖尿病、膽固醇、體重控制。', labels: ['心血管', '高血壓', '膽固醇', '肥胖', '減重'], title: /三高|糖尿病|糖化血色素|高血壓|減重|體重管理|代謝症候群|動脈硬化|腸泌素/ },
  { id: 'ultrasound', name: '超音波與甲狀腺', summary: '腹部與甲狀腺超音波看得到什麼、怎麼準備。', labels: ['超音波', '甲狀腺'], title: /超音波|甲狀腺/ },
  { id: 'wound-travel', name: '傷口與旅遊醫學', summary: '傷口照護、異物處理、疫苗、高山症。', labels: [], title: /外傷|傷口|異物|旅遊醫學|蚊蟲|冷凍治療/ },
  { id: 'general', name: '營養與其他主題', summary: '飲食、營養補充品、特殊內視鏡與其他常見問題。', labels: ['營養保健'], title: null },
];

export function topicsOf(labels, title) {
  const hit = TOPICS.filter((t) => t.labels.some((l) => labels.includes(l)) || t.title?.test(title)).map((t) => t.id);
  return hit.length ? hit : [TOPICS.at(-1).id];
}

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) => s.replace(/&(#x?[\da-f]+|\w+);/gi, (m, e) =>
  e[0] === '#' ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e.toLowerCase()] ?? m);

const linesOf = (html) => decode(
  html.replace(/<(style|script|figcaption|table)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/<\/(p|div|h\d|li|blockquote)>|<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ''),
).split('\n').map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);

// 摘要：第一段正文，最多 90 字，斷在句尾；第一段太短（例如只有「可以。」）就接下一段
export function summarize(html, max = 90) {
  const [first = '', next = ''] = linesOf(html)
    .filter((s) => !/^(撰文|作者)|^李品翰|^醫師$|^【[^】]*】$|[：:]$/.test(s))
    .map((s) => s.replace(/^(\d+[.、]|※)\s*/, ''));
  const line = first.length < 8 ? first + next : first;
  let out = '';
  for (const s of line.match(/[^。！？]+[。！？]?[」』）]*/g) ?? []) {
    if (out && (out + s).length > max) break;
    out += s;
  }
  return out.length > max ? `${out.slice(0, max - 1)}…` : out;
}

export function toArticle(e, source) {
  const title = decode(e.title.$t).trim();
  const labels = (e.category ?? []).map((c) => c.term);
  const html = e.content?.$t ?? '';
  return {
    title,
    summary: summarize(html),
    date: e.published.$t.slice(0, 10), // Blogger 給的是 +08:00 的時間，直接取日期，不轉時區
    url: (e.link ?? []).find((l) => l.rel === 'alternate')?.href ?? '',
    labels,
    author: source.author,
    topics: topicsOf(labels, title),
    text: linesOf(html).join('\n'), // 只給收錄檢查用，不放上官網
  };
}

// 收錄檢查：回傳不收錄的原因，可以收錄就回傳 null。
// 醫療法第 85、86 條的字詞檢查（阿福卡片「官網法規檢查晨報」）加在 CHECKS 就好
export const CHECKS = [
  (a, s) => (!a.url.startsWith(`${s.blog}/`) || !a.title ? '缺標題，或原文網址不在醫師的網誌' : null),
  (a, s) => (s.label && !a.labels.includes(s.label) ? `沒有「${s.label}」標籤` : null),
  (a) => (a.labels.includes('案例分享') || /案例分享|個案分享/.test(a.title) ? '案例分享' : null),
  (a) => (/這位病人|一位\s*\d+\s*(多\s*)?歲/.test(a.text) ? '內文有個案描述' : null),
  (a, s) => (s.label && !/參考文獻|參考資料|\breferences?\b/i.test(a.text) ? '沒有參考文獻' : null),
];
export function skipReason(a) {
  const s = SOURCES.find((x) => x.author === a.author);
  for (const check of CHECKS) {
    const why = check(a, s);
    if (why) return why;
  }
  return null;
}

// 讀完一個網誌的全部文章。Blogger 一次最多回 150 篇，用 start-index 分頁；每頁最多試 3 次
export async function readFeed(source, get = fetch, wait = 3000) {
  const out = [];
  for (let total = 1; out.length < total; ) {
    const u = `${source.blog}/feeds/posts/default?alt=json&max-results=150&start-index=${out.length + 1}`;
    let feed, err;
    for (let i = 0; i < 3 && !feed; i++) {
      if (i) await new Promise((r) => setTimeout(r, wait));
      try {
        const r = await get(u, { signal: AbortSignal.timeout(30000) });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        feed = (await r.json()).feed;
      } catch (e) { err = e; }
    }
    if (!feed) throw new Error(`讀不到網誌文章（${err.message}）：${u}`);
    total = +feed.openSearch$totalResults.$t;
    if (!feed.entry?.length) {
      if (out.length) break;
      throw new Error(`網誌回傳 0 篇文章：${u}`);
    }
    out.push(...feed.entry);
  }
  return out;
}
