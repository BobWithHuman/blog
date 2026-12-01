import { getPosts, type Post } from './posts';

/** What the weekly log is called across the site. */
export const LOG_NAME = '개발일지';

/** Week 1 starts Tue 2026-09-01 (KST); week 0 is the week before. Week n covers 7 days from START + 7(n-1). */
export const START = new Date('2026-09-01T00:00:00+09:00');
export const FIRST = 0;
export const WEEKS = 16;
const DAY = 86_400_000;

/** What the team was doing, by week. From week 5 on it follows withhuman-core's history. */
export const PHASES = [
  { name: '출발선', weeks: [0, 0] },
  { name: '무엇을 막을지 찾기', weeks: [1, 4] }, // study and ideas, through Chuseok (9/24–26)
  { name: '엔진 세우기', weeks: [5, 8] }, // core opened 9/30; Collector · Generator · Decision, AgentGateway
  { name: '원인 잇기', weeks: [9, 10] }, // SubGraph, intent, Jev; judging scripts by their code; PostgreSQL
  { name: '조직에 들이기', weeks: [11, 12] }, // inventory, keys and kill switch, EDR, managed setup, admin app
  { name: '모든 에이전트로', weeks: [13, 13] }, // OpenClaw, Hermes, Copilot, Antigravity, personal engine, many judging fixes
  { name: '마무리', weeks: [14, 16] },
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

/** First day of a phase's first week to the last day of its last week */
export function phaseRange(i: number): string {
  const [a, b] = PHASES[i].weeks;
  return `${md(weekRange(a).from)} – ${md(weekRange(b).to)}`;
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
