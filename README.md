# WithHuman 기술블로그

https://bobwithhuman.github.io/blog/

Astro로 만든 정적 사이트입니다. `main`에 머지되면 GitHub Actions가 빌드해서 GitHub Pages에 배포합니다.

## 글 올리기

글 하나는 폴더 하나입니다. 폴더 이름이 주소가 됩니다: `/blog/posts/<폴더 이름>/`.

```
src/content/posts/
  my-analysis/
    index.md      ← 본문
    cover.png     ← 썸네일 (목록 오른쪽, 글 맨 위, 공유 카드)
    diagram.png   ← 본문 이미지
```

1. [`post-template/`](post-template/) 폴더를 복사해 `src/content/posts/<영문-소문자-이름>/`으로 붙여 넣습니다.
2. `index.md` 맨 위의 정보와 본문을 채우고, 썸네일을 `cover.png`로 넣습니다.
3. 브랜치를 만들어 PR을 올립니다. Build check가 통과하면 머지합니다. 머지되면 1~2분 뒤 사이트에 반영됩니다.

로컬 없이 GitHub 웹에서도 됩니다. 저장소에서 `src/content/posts/`로 들어가 **Add file → Upload files**로 폴더째 끌어다 놓고, "Create a new branch"를 골라 PR을 만들면 됩니다.

### 맨 위 정보

```yaml
---
title: 글 제목
description: 목록과 공유 카드에 나오는 한두 문장 요약
date: 2026-12-01
authors: [withhuman]        # src/content/authors.json의 id, 여러 명이면 [a, b]
category: research          # research | engineering | benchmark | integrations | release | news
tags: [Prompt Injection, Claude Code]
thumbnail: ./cover.png      # 선택. 없으면 제목으로 만든 파란 표지가 대신 나옵니다
thumbnailAlt: 썸네일 설명    # 선택
draft: true                 # 선택. true면 로컬 dev에서만 보입니다
---
```

- 썸네일은 16:10 비율(예: 1600×1000)이 목록에서 잘리지 않습니다.
- 맞지 않는 값(없는 카테고리, 없는 작성자 id 등)이 있으면 빌드가 실패하고 PR의 Build check가 빨갛게 됩니다. Actions 로그에 어느 파일의 어느 항목인지 나옵니다.

### 작성자 추가

`src/content/authors.json`에 한 명씩 추가합니다. `avatar`를 비우면 GitHub 프로필 사진을 씁니다.

```json
{
  "id": "gildong",
  "name": "홍길동",
  "role": "Security Researcher",
  "bio": "에이전트 공격 시나리오를 재현하고 분석합니다.",
  "github": "gildong"
}
```

## 공개 전 확인

- 서버 IP, 내부 호스트명, 토큰·키, 실습용 계정 정보가 본문·코드 블록·이미지에 남아 있지 않은지
- 재현한 공격 코드가 그대로 악용될 수 있는 수준이 아닌지

## 로컬 실행

```sh
npm install
npm run dev       # http://localhost:4321/blog/
npm run build     # dist/ 생성 + 검색 색인
npm run preview   # 빌드 결과 확인 (검색은 여기서만 동작)
```

카테고리는 `src/lib/categories.ts`에서 관리합니다.
