# WithHuman 기술 블로그

https://bobwithhuman.github.io/blog/

Astro로 만든 정적 사이트입니다. `main`에 머지되면 GitHub Actions가 빌드해서 GitHub Pages에 배포합니다.

## 로컬 실행

```sh
npm install
npm run dev       # http://localhost:4321/blog/
npm run build     # dist/ 생성 + 검색 색인
npm run preview   # 빌드 결과 확인 (검색은 여기서만 동작)
```

## 글 쓰기

`src/content/posts/<slug>.md`(또는 `.mdx`)를 만듭니다. 파일 이름이 주소가 됩니다: `/blog/posts/<slug>/`.

```yaml
---
title: 글 제목
description: 목록과 공유 카드에 나오는 한두 문장 요약
date: 2026-11-28
authors: [withhuman]        # src/content/authors.json의 id
category: research          # research | engineering | benchmark | integrations | release | news
tags: [Prompt Injection, Claude Code]
hero: ./images/cover.png    # 선택, 글 파일 기준 상대 경로
heroAlt: 대표 이미지 설명
draft: true                 # 선택, true면 dev에서만 보임
---
```

- 본문 `##`, `###` 제목이 오른쪽 목차가 됩니다.
- 글쓴이는 `src/content/authors.json`에 추가합니다.
- 카테고리는 `src/lib/categories.ts`에서 관리합니다.

## 공개 전 확인

- 서버 IP, 내부 호스트명, 토큰·키, 실습용 계정 정보가 본문·코드 블록·이미지에 남아 있지 않은지
- 재현한 공격 코드가 그대로 악용될 수 있는 수준이 아닌지
- PR의 Build check가 통과했는지
