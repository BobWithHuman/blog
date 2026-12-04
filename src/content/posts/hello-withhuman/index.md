---
title: WithHuman 기술 블로그를 시작합니다
description: 에이전트가 시키지 않은 일을 하기 전에 멈추게 하는 엔진을 만들고 있습니다. 이 블로그에 무엇을 쓸지 정리했습니다.
date: 2026-11-28
authors: [withhuman]
category: news
tags: [WithHuman, AI Agent, Security]
---

AI 코딩 에이전트는 이제 파일을 고치고, 셸 명령을 실행하고, 외부 문서를 읽고, 그 내용을 바탕으로 다음 행동을 정합니다. 편리한 만큼 위험도 커졌습니다. 에이전트가 읽은 README 한 줄, 이슈 본문 한 문단이 사용자가 시킨 적 없는 명령으로 이어질 수 있기 때문입니다.

WithHuman은 이 문제를 풀기 위해 만든 실행 보안 엔진입니다. 이 블로그에는 엔진을 만들면서 부딪힌 문제와 그 과정에서 배운 것을 기록합니다.

## WithHuman이 하는 일

WithHuman은 도구 호출이 실제로 실행되기 전에 끼어듭니다.

1. 사용자가 무엇을 요청했는지, 에이전트가 매 턴 어떤 목표를 말했는지 기록합니다.
2. 도구 호출이 생기면 그 호출이 어디서 비롯됐는지 거슬러 올라갑니다. 사용자의 요청인지, 아니면 다른 누군가가 쓴 도구 결과인지 확인합니다.
3. 그 결과에 따라 호출을 허용하거나(allow), 사람에게 확인을 받거나(review), 막습니다(deny).

Claude Code, Codex, Cursor, GitHub Copilot 같은 코딩 에이전트에는 각자의 Hook으로 연결합니다. 엔진은 Docker Compose 파일 하나로 직접 띄울 수 있습니다. 처음에는 `shadow` 모드로 시작해서, 모든 호출을 판정하고 기록하되 아무것도 막지 않습니다. 판정 결과가 믿을 만하다고 판단되면 그때 차단 모드로 바꾸면 됩니다.

## 이 블로그에서 다룰 것

| 카테고리 | 내용 |
|---|---|
| Research | 에이전트를 노리는 공격 시나리오를 직접 재현하고 분석한 기록 |
| Engineering | 실행 그래프, 원인 추적, 판정 모듈처럼 엔진 내부의 설계 결정 |
| Benchmark | 공개 벤치마크와 자체 시나리오로 엔진을 평가한 방법과 결과 |
| Integrations | 코딩 에이전트별 Hook 연동에서 겪은 차이와 해결 방법 |
| Release | 릴리스마다 달라진 점 |

## 더 알아보기

- 프로젝트 소개: [bobwithhuman.github.io](https://bobwithhuman.github.io/)
- 문서: [bobwithhuman.github.io/docs](https://bobwithhuman.github.io/docs/)
- 소스 코드: [github.com/BobWithHuman/withhuman-core](https://github.com/BobWithHuman/withhuman-core)

새 글은 [RSS](https://bobwithhuman.github.io/blog/kor/rss.xml)로 받아볼 수 있습니다.
