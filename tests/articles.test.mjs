// 衛教專區收錄規則的測試：node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { toArticle, skipReason, summarize, topicsOf, readFeed, SOURCES } from '../src/articles-core.mjs';

const [LIN, LEE] = SOURCES;
const entry = (o = {}) => ({
  title: { $t: o.title ?? '切完瘜肉，多久要再做一次大腸鏡？' },
  published: { $t: o.published ?? '2026-12-22T00:30:00.000+08:00' },
  category: (o.labels ?? ['大腸']).map((term) => ({ term })),
  content: { $t: o.html ?? '<p>第一句說明追蹤間隔。</p><p>第二段。</p>' },
  link: [{ rel: 'self', href: 'https://x/' }, { rel: 'alternate', href: o.url ?? 'https://yantinglinmd.blogspot.com/2026/12/a.html' }],
});

test('一般文章：收錄標題、摘要、日期、原文網址', () => {
  const a = toArticle(entry(), LIN);
  assert.equal(skipReason(a), null);
  assert.equal(a.summary, '第一句說明追蹤間隔。');
  assert.equal(a.url, 'https://yantinglinmd.blogspot.com/2026/12/a.html');
  assert.equal(a.author, 'lin');
});
test('日期照台灣時間，不因建置主機在 UTC 而差一天', () => assert.equal(toArticle(entry(), LIN).date, '2026-12-22'));
test('案例文不收：有標籤，或內文有個案段落', () => {
  assert.match(skipReason(toArticle(entry({ labels: ['大腸', '案例分享'] }), LIN)), /案例/);
  assert.match(skipReason(toArticle(entry({ html: '<p>說明。</p><h2>這位病人發生了什麼事？</h2>' }), LIN)), /個案/);
  assert.match(skipReason(toArticle(entry({ html: '<p>一位 52 歲女性來做檢查。</p>' }), LIN)), /個案/);
});
test('李醫師要有「診所官網」標籤才收', () => {
  const url = 'https://drleetalktalk.blogspot.com/2026/12/a.html';
  assert.match(skipReason(toArticle(entry({ url, labels: ['醫學'] }), LEE)), /診所官網/);
  const html = '<p>內容。</p><p>參考文獻：</p><p>1. 某指引</p>';
  assert.equal(skipReason(toArticle(entry({ url, html, labels: ['醫學', '診所官網'] }), LEE)), null);
  assert.match(skipReason(toArticle(entry({ url, labels: ['醫學', '診所官網'] }), LEE)), /參考文獻/);
  assert.match(skipReason(toArticle(entry({ url, labels: ['診所官網', '案例分享'] }), LEE)), /案例/);
});
test('原文網址不在該醫師網誌的不收', () => assert.match(skipReason(toArticle(entry({ url: 'https://example.com/a.html' }), LIN)), /網址/));
test('摘要：去掉 HTML、署名、重點摘要標題與編號，斷在句尾', () => {
  assert.equal(summarize('<p>撰文：李品翰 醫師</p><p>【1 分鐘重點摘要】</p><p>1. A &amp; B 有關。</p>'), 'A & B 有關。');
  assert.equal(summarize('<p>撰文：李品翰<br>醫師</p><p>引言：</p><p>內容在這裡。</p>'), '內容在這裡。');
  const s = summarize(`<p>${'這一句剛好有十個字喔。'.repeat(20)}</p>`);
  assert.ok(s.length <= 90 && s.endsWith('。'));
  assert.equal(summarize('<p>可以。</p><p>30 歲起每 5 年一次。</p>'), '可以。30 歲起每 5 年一次。');
  assert.ok(summarize(`<p>${'沒有句號'.repeat(60)}</p>`).endsWith('…'));
});
test('主題：依標籤與標題歸類，都對不到就放其他', () => {
  assert.deepEqual(topicsOf(['膽', '超音波'], ''), ['liver', 'ultrasound']);
  assert.deepEqual(topicsOf(['醫學'], '旅遊醫學。旅行者腹瀉'), ['wound-travel']);
  assert.deepEqual(topicsOf(['營養保健'], '吃魚油能保護心血管嗎？'), ['general']);
});
test('讀 feed：分頁讀完全部；讀不到或讀到 0 篇（不該是 0 的網誌）就丟出錯誤', async () => {
  const all = Array.from({ length: 5 }, (_, i) => entry({ title: `t${i}` }));
  const ok = (list, total) => ({ ok: true, json: async () => ({ feed: { entry: list, openSearch$totalResults: { $t: String(total) } } }) });
  const paged = async (u) => { const s = +new URL(u).searchParams.get('start-index') - 1; return ok(all.slice(s, s + 2), 5); };
  assert.equal((await readFeed(LIN, paged, 0)).length, 5);
  await assert.rejects(readFeed(LIN, async () => ({ ok: false, status: 503 }), 0), /503/);
  await assert.rejects(readFeed(LIN, async () => ok([], 0), 0), /0 篇/);
});
