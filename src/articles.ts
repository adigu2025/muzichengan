// 衛教專區的文章：建置時讀兩位醫師的 Blogger，每天由 deploy.yml 的排程重建一次。
// 讀不到就讓建置失敗，線上維持前一版，不會變成空頁
import { SOURCES, TOPICS, readFeed, toArticle, skipReason } from './articles-core.mjs';
import { DOCTORS } from './site';

const all = (await Promise.all(SOURCES.map(async (s) => (await readFeed(s)).map((e) => toArticle(e, s))))).flat();
const why: Record<string, number> = {};
export const ARTICLES = all
  .filter((a) => {
    const r = skipReason(a);
    if (r) why[`${a.author}：${r}`] = (why[`${a.author}：${r}`] ?? 0) + 1;
    return !r;
  })
  .sort((a, b) => b.date.localeCompare(a.date));
console.log(`衛教專區：收錄 ${ARTICLES.length} 篇，未收錄 ${JSON.stringify(why)}`);

export type Article = (typeof ARTICLES)[number];
export const byTopic = (id: string) => ARTICLES.filter((a) => a.topics.includes(id));
export const USED_TOPICS = TOPICS.filter((t) => byTopic(t.id).length > 0);

const date = (d: string) => { const [y, m, day] = d.split('-').map(Number); return `${y} 年 ${m} 月 ${day} 日`; };
export const toItem = (a: Article) => ({
  href: a.url,
  title: a.title,
  description: a.summary,
  meta: `${date(a.date)}｜${DOCTORS.find((d) => d.id === a.author)!.name}`,
});
