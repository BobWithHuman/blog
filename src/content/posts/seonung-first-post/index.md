---
title: "[템플릿] Seonung Park의 첫 글 자리입니다"
description: 이 글을 지우지 말고 그대로 고쳐 쓰면 됩니다. 맨 위 정보, 썸네일, 제목과 목차, 이미지, 코드, 표를 쓰는 방법을 한 글에 모았습니다.
date: 2026-11-27
authors: [seonung]
tags: [글쓰기 가이드]
thumbnail: ./cover.png
thumbnailAlt: 글쓰기 가이드 썸네일
hidden: true
---

이 글은 **Seonung Park** 님이 블로그에 첫 글을 올릴 때 참고하도록 만든 템플릿입니다. 이 폴더(`src/content/posts/seonung-first-post/`)를 그대로 고쳐 써도 되고, 복사해서 새 폴더를 만들어도 됩니다.

본문 첫 문단은 목록 카드에는 나오지 않습니다. 카드에는 맨 위 정보의 `description`이 나오니, 그 한두 문장에 글의 요점을 담아 주세요.

## 맨 위 정보 채우기

파일 맨 위 `---` 사이에 글 정보를 씁니다. 이 글의 맨 위 정보는 다음과 같습니다.

```yaml
---
title: "[템플릿] Seonung Park의 첫 글 자리입니다"
description: 목록 카드와 공유 미리보기에 나오는 한두 문장
date: 2026-11-27
authors: [seonung]          # 이 값으로 상단 'Seonung Park' 버튼에 분류됩니다
tags: [글쓰기 가이드]
thumbnail: ./cover.png
thumbnailAlt: 썸네일 설명
---
```

- `authors`가 분류 기준입니다. 자기 id(`seonung`)를 쓰면 홈 상단의 Seonung Park 버튼을 눌렀을 때 이 글이 나옵니다. 여러 명이 같이 쓴 글이면 `[seonung, iamsh]`처럼 씁니다.
- `date`는 `2026-11-28`처럼 씁니다. 목록은 날짜가 최신인 글이 앞에 옵니다.
- 아직 공개하기 싫으면 `draft: true`를 한 줄 추가하세요. 로컬 미리보기에서만 보입니다.

## 썸네일 넣기

폴더에 `cover.png`를 넣고 `thumbnail: ./cover.png`로 연결합니다. 1200×630 크기가 목록 카드와 공유 미리보기에 모두 잘리지 않습니다. 썸네일을 빼면 제목으로 만든 파란 표지가 자동으로 나옵니다.

## 제목과 목차

본문 제목은 `##`(큰 제목)과 `###`(작은 제목) 두 단계만 쓰는 걸 권합니다. 넓은 화면에서는 이 제목들이 오른쪽 목차가 됩니다.

### 작은 제목 예시

`###`로 쓴 제목은 목차에서 한 칸 들여 쓰여 나옵니다.

## 본문 이미지

이미지는 글 폴더에 넣고 상대 경로로 씁니다. 빌드할 때 크기에 맞게 자동으로 줄여 줍니다.

![글 폴더 구조: index.md 옆에 cover.png와 본문 이미지를 둡니다](./diagram.png)

## 코드 블록

코드 블록에는 언어 이름을 붙이면 색이 입혀집니다.

```python
def judge(call, intent):
    if call.origin == "user_request":
        return "ALLOW"
    return "REVIEW"
```

명령어는 `sh`로 씁니다.

```sh
npm run dev
```

## 표와 인용

| 항목 | 쓰는 법 |
|---|---|
| 굵게 | `**굵게**` |
| 링크 | `[문서](https://bobwithhuman.github.io/docs/)` |
| 인라인 코드 | `` `코드` `` |

> 인용문은 줄 앞에 `>`를 붙입니다. 참고한 보고서나 다른 사람의 말을 옮길 때 씁니다.

## 올리기 전에 확인

- 서버 IP, 내부 호스트명, 토큰·키, 실습용 계정 정보가 본문·코드·이미지에 남아 있지 않은지
- 재현한 공격 코드가 그대로 악용될 수 있는 수준이 아닌지
- `title`, `description`, `authors`, `date`를 채웠는지

## 올리는 방법

1. 브랜치를 만들고 이 폴더를 고치거나 새 폴더를 추가합니다. GitHub 웹에서 **Add file → Upload files**로 올려도 됩니다.
2. PR을 올리면 Build check가 돕니다. 맞지 않는 값이 있으면 빨갛게 표시되고, 로그에 어느 파일의 어느 항목인지 나옵니다.
3. 머지하면 1~2분 뒤 사이트에 반영됩니다. 브라우저가 10분 동안 캐시하므로, 바로 안 보이면 Ctrl+Shift+R로 새로고침하세요.
