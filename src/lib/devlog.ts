import { getPosts, type Post } from './posts';

/** What the weekly log is called across the site. */
export const LOG_NAME = '개발일지';

/** Week 1 starts Tue 2026-09-01 (KST); week 0 is the week before. Week n covers 7 days from START + 7(n-1). */
export const START = new Date('2026-09-01T00:00:00+09:00');
export const FIRST = 0;
export const WEEKS = 16;
const DAY = 86_400_000;

/** Four weeks to a phase. Rename here to match how the project actually went. */
export const PHASES = [
  { name: '기획', weeks: [0, 4] },
  { name: '엔진', weeks: [5, 8] },
  { name: '뷰어', weeks: [9, 12] },
  { name: '검증·출시', weeks: [13, 16] },
] as const;

export const phaseOf = (week: number) => PHASES.findIndex((p) => week >= p.weeks[0] && week <= p.weeks[1]);

export function weekRange(week: number): { from: Date; to: Date } {
  const from = new Date(START.valueOf() + (week - 1) * 7 * DAY);
  return { from, to: new Date(from.valueOf() + 6 * DAY) };
}

const md = (d: Date) =>
  new Intl.DateTimeFormat('ko-KR', { month: 'numeric', day: 'numeric', timeZone: 'Asia/Seoul' })
    .formatToParts(d)
    .filter((p) => p.type === 'month' || p.type === 'day')
    .map((p) => p.value)
    .join('/');

export function rangeLabel(week: number): string {
  const { from, to } = weekRange(week);
  return `${md(from)} – ${md(to)}`;
}

/** "2026.8.25 – 12.21": the first day of week 0 to the last day of week 16 */
export function periodLabel(): string {
  const f = new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'numeric', day: 'numeric', timeZone: 'Asia/Seoul' });
  const ymd = (d: Date) => f.formatToParts(d).filter((p) => ['year', 'month', 'day'].includes(p.type)).map((p) => p.value);
  const [y, m, d] = ymd(weekRange(FIRST).from);
  const [, m2, d2] = ymd(weekRange(WEEKS).to);
  return `${y}.${m}.${d} – ${m2}.${d2}`;
}

export const pad = (week: number) => String(week).padStart(2, '0');

/** Dev log posts keyed by week. */
export async function getDevlog(): Promise<Map<number, Post>> {
  const posts = await getPosts();
  return new Map(posts.filter((p) => p.data.week != null).map((p) => [p.data.week!, p]));
}
