// 門診時刻表：建置時直接讀 book 預約頁的排班（DOC、SESSION_TIME），兩邊永遠同一份資料。
// book 調班後，官網下次建置就跟著更新。讀不到或格式變了就讓建置失敗，不發布過期的門診表。
const BOOK = 'https://adigu2025.github.io/book/';

export type Session = 'AM' | 'PM' | 'EVE';
export const SESSIONS: [Session, string][] = [['AM', '早診'], ['PM', '午診'], ['EVE', '晚診']];
export const WEEK = ['一', '二', '三', '四', '五', '六', '日'];

const html = await fetch(BOOK).then((r) => {
  if (!r.ok) throw new Error(`讀不到 book 預約頁（${r.status}）：${BOOK}`);
  return r.text();
});

function pick(name: string): string {
  const m = html.match(new RegExp(`const ${name} = (\\{[^}]*\\});`));
  if (!m) throw new Error(`book 預約頁找不到 ${name}，排班格式可能改了`);
  return m[1];
}
// 只解析「鍵: '字串'」，不執行 book 的程式碼
const obj = (s: string) => Object.fromEntries([...s.matchAll(/(\w+):\s*'([^']*)'/g)].map((x) => [x[1], x[2]]));

// book 有寫下一版班表（DOC_NEXT）而且已到生效日（台灣時間），就用新班表；生效日凌晨由 deploy.yml 的排程重新建置
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const next = html.includes('const DOC_NEXT =') ? obj(pick('DOC_NEXT')) : null;
if (next && !/^\d{4}-\d{2}-\d{2}$/.test(next.from ?? '')) throw new Error(`book 新班表的生效日格式不對：${next.from}`);
// YT 2026-12-22 決定 2027-01-01 這一版在官網提前換上；之後的新班表仍照生效日切換
const EARLY = '2027-01-01';
const doc = (next && (next.from === EARLY || today >= next.from) ? next : obj(pick('DOC'))) as Record<Session, string>;
export const TIMES = obj(pick('SESSION_TIME')) as Record<Session, string>;
for (const [s] of SESSIONS) {
  if (!/^[A-Z-]{7}$/.test(doc[s] ?? '')) throw new Error(`book 排班 ${s} 格式不對：${doc[s]}`);
  if (!TIMES[s]) throw new Error(`book 門診時間 ${s} 缺少`);
}

// 週一到週日，每格是醫師代碼（A／B）或 null。book 的字串從週日開始
export const grid = (s: Session) => [1, 2, 3, 4, 5, 6, 0].map((d) => (doc[s][d] === '-' ? null : doc[s][d]));

// 週日早診標「自費約診」（2026-12-23 定案）。只在官網標示，預約頁沒有這一項；book 若在這格排了醫師，就照 book 顯示
export const selfPay = (s: Session, i: number) => s === 'AM' && i === 6 && grid(s)[i] === null;

// 某位醫師的門診時段，例如「週一早診」
export const sessionsOf = (code: string) =>
  WEEK.flatMap((w, i) => SESSIONS.filter(([s]) => grid(s)[i] === code).map(([, label]) => `週${w}${label}`));
