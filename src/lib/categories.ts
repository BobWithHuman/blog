export const CATEGORIES = [
  { id: 'research', label: 'Research', description: '에이전트를 노리는 공격 시나리오와 분석' },
  { id: 'engineering', label: 'Engineering', description: '엔진 내부 구조와 설계 결정' },
  { id: 'benchmark', label: 'Benchmark', description: '평가 방법과 결과' },
  { id: 'integrations', label: 'Integrations', description: '코딩 에이전트와 도구 연동' },
  { id: 'release', label: 'Release', description: '릴리스 노트와 변경 사항' },
  { id: 'news', label: '소식', description: '팀 소식과 공지' },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]['id'];

export const CATEGORY_IDS = CATEGORIES.map((c) => c.id) as [CategoryId, ...CategoryId[]];

export const categoryOf = (id: string) => CATEGORIES.find((c) => c.id === id)!;
