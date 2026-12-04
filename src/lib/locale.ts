export type Locale = 'en' | 'ko';

export function href(path = '', locale: Locale = 'en'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = locale === 'ko' ? `${base}/kor` : base;
  return `${prefix}/${path.replace(/^\//, '')}`;
}

export function localeFor(pathname: string): Locale {
  const korean = href('', 'ko');
  return pathname === korean.slice(0, -1) || pathname.startsWith(korean) ? 'ko' : 'en';
}

export function alternatePath(pathname: string): string {
  const locale = localeFor(pathname);
  return href(pathname.slice(href('', locale).length), locale === 'ko' ? 'en' : 'ko');
}

export const siteCopy = {
  en: {
    name: 'WithHuman Tech Blog',
    description: 'Research and engineering from WithHuman, a security engine that stops unintended tool calls by AI coding agents before execution.',
  },
  ko: {
    name: 'WithHuman 기술블로그',
    description: 'AI 코딩 에이전트의 의도하지 않은 도구 호출을 실행 전에 막는 보안 엔진, WithHuman 팀의 연구와 엔지니어링 기록',
  },
};
