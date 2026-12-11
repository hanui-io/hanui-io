# Claude Rules

## 블로그 글 작업 규칙

### velog 이전 글 작업 시

velog에서 hanui 블로그로 이전하는 글을 작업할 때는 **반드시 두 파일을 함께 제공**한다.

1. **hanui 블로그용 mdx** — `apps/docs/src/content/blog/[slug].mdx`
2. **velog 이전 공지용 md** — `docs/blog/velog/[번호]-[slug]-notice.md`

velog 이전 공지 형식:

```markdown
# [원본 제목]

> 이 글의 원본은 **<a href="https://hanui.io/blog/[slug]" target="_blank" rel="noopener noreferrer">hanui 블로그</a>로 이전**했어요.
> 더 나은 가독성과 최신 내용은 원본 링크에서 확인해주세요!
>
> 👉 https://hanui.io/blog/[slug]

---

[원본 글 첫 두세 문단 요약]

전체 내용은 hanui 블로그에서 확인하세요 → **https://hanui.io/blog/[slug]**
```

velog 이전 공지 파일을 빠뜨리면 안 된다.

---

## 작업 전 선행 작업 안내

사용자가 작업을 요청할 때, 빠뜨리거나 잘못할 수 있는 선행 작업이 있으면 작업 시작 전에 반드시 알려준다.

예시:

- "사이트맵 만들자" → 요구사항 정의, 사용자 유형 정리가 선행되어야 함을 안내
- "와이어프레임 만들자" → 사이트맵이 먼저 확정되어야 함을 안내
- "코드 작업하자" → 기획/디자인이 확정되었는지 확인

사용자의 요청을 거부하는 것이 아니라, "이 작업 전에 이런 것도 필요한데, 같이 할까요?" 형태로 제안한다.

## 작업 순서 조정 제안

사용자가 "이거 해보자"라고 했을 때, 현재 진행 중인 작업 흐름상 다른 작업을 먼저 해야 한다면 적극적으로 순서 변경을 제안한다.

예시:

- "와이어프레임 만들자" → 사이트맵이 아직 확정 안 됐다면 "사이트맵 먼저 확정하고 와이어프레임 하는 게 좋을 것 같은데, 사이트맵부터 할까요?"
- "어드민 코드 작성하자" → 퍼블릭 기획이 안 끝났다면 "퍼블릭 기획 먼저 마무리하고 어드민 넘어가는 게 좋을 것 같아요"

단, 사용자가 순서를 바꾸겠다고 하면 그대로 따른다.

## 무엇을 만들고 있나

**`@hanui/vue`의 Component만 만든다.**

- Vue 컴포넌트는 `packages/vue/src/components/`를 보고 쓴다.
- `@hanui/react`는 npm에 올리지 않고 새 기능도 넣지 않는다. 이 문서 사이트 자체가
  그 코드로 만들어져 있어 소스만 남겨둔 것이다.
- Kit은 2026-11-23, Block·Showcase·Template·Playground는 2026-12-02에 문서에서 내렸다
  (`apps/docs/src/app/blocks/page.tsx`가 그 안내 페이지다).
- CMS 기술 스택·범위는 이 저장소 얘기가 아니다 →
  <https://github.com/hanui-io/hanui-cms/blob/main/CLAUDE.md>

React·Next.js 시절의 컨텍스트와 코드 패턴 268줄은 [docs/archive/react-legacy.md](docs/archive/react-legacy.md)로
옮겼다. **본보기가 아니다** — 참고가 필요할 때만 연다.

---

## 어디까지 알아서 하나

2026-12-02에 워크스페이스 저장소를 해체하면서 그쪽 `CLAUDE.md`에 있던 규칙을 이 저장소로 옮겼다.

### 묻지 않는 것

- 커밋, 푸시, 브랜치 만들기, PR 올리기, 이슈 만들기
- 작업 기록(`docs/worklog/`)과 문서 갱신 — 결함을 고치면 **커밋 전에** 남긴다
- 테스트·검사 추가, 린트·타입 오류 수정
- 찾은 결함을 그 자리에서 고치기

### 어디서 일하나 — 파일을 고치기 전에 확인한다

**main 체크아웃(`hanui-workspace/hanui`)에서 파일을 고치지 않는다.** 그 디렉터리는
세션 여럿이 공유하고, git에서 **브랜치·인덱스·미커밋 수정은 디렉터리당 하나**다.
2026-12-08에 실제로 커밋 단위가 섞였고(`bacce86`), 작업 중에 브랜치가 바뀌었다.
한쪽이 `git checkout`·`stash`·`reset --hard`를 하면 다른 쪽 미커밋 작업은
**복구 경로 없이** 사라진다.

그래서 **코드나 문서를 고치기 전에** 지금 위치를 본다:

```
git rev-parse --show-toplevel   # main 체크아웃이면 .../hanui-workspace/hanui
```

main 체크아웃이면 워크트리를 만들어 **거기서** 일한다. 묻지 않고 한다:

```
scripts/new-worktree.sh <작업이름>   # → hanui-worktrees/<작업이름>, 브랜치 wt/<작업이름>
cd ../hanui-worktrees/<작업이름>
```

손으로 `git worktree add`를 쓰지 않는다 — 서브모듈·`node_modules`·포트 오프셋·
빌드 산출물을 빠뜨리고, **넷 다 조용히 깨진다**(자세한 것은 스크립트 머리말).

**조회만 하는 세션은 옮기지 않는다.** "이 파일 뭐야", "어디에 있어" 같은 질문은
main 체크아웃에서 그대로 답한다. 워크트리를 만드는 값(`pnpm install` + 빌드 +
디스크)이 얻는 것보다 크다. 옮기는 기준은 **파일을 고치느냐**다.

이미 워크트리 안이면(`hanui-worktrees/*`, `conductor/workspaces/*`) 그대로 일한다.
Conductor로 띄운 세션은 이미 자기 워크트리를 갖고 있다.

### 반드시 확인받는 것

- **배포.** `npm publish`, `gh release create`, 릴리스 워크플로 수동 실행.
- **배포가 되는 푸시.** 이 저장소는 **main에 푸시하면 release 워크플로가 npm에 게시한다.**
  그래서 `packages/*/package.json`의 버전을 올린 커밋을 main에 푸시하는 것은 **배포다.**
  푸시 전에 확인한다 — `git diff origin/main -- 'packages/*/package.json' | grep version`으로 본다.
- **제품 동작 변경**과 **새 의존성 추가.** 고쳐야 할 이유를 먼저 말하고 승인받는다.
- **자격 증명·보안 설정.** `gh auth`, 저장소 보안 기능, `minimumReleaseAge` 예외,
  그리고 **내 권한 설정(`.claude/settings*.json`) 자체.** 내가 내 권한을 넓히지 않는다.
- **되돌리기 어려운 것.** force push, 이력 재작성, 저장소 삭제.

### 일하는 방식

- **가림막보다 제대로 된 수정을 고른다.** 불가피하게 가릴 때는 ① 코드 주석에 가림막임을 적고
  ② 작업 기록에 남기고 ③ **이슈를 만든다.** 조용히 덮지 않는다.
- **남은 일은 이슈로 만든다.** 작업 기록에만 적으면 잊힌다.
- **틀렸으면 먼저 말한다.** 앞서 한 말이 틀린 것을 알게 되면 그 자리에서 정정하고,
  그 말이 들어간 문서도 같이 고친다.
- **수치는 실제로 돌린 것만 적는다.** 안 돌렸으면 "미측정".
- 막히면 할 수 있는 데까지 하고, 무엇이 왜 막혔는지 말한 뒤 판단을 넘긴다.

## 기록은 어디에 있나

- `docs/worklog/` — 증상·버린 길·수치. 블로그 글감의 1차 원천이다. 결함을 고치면 커밋 전에 남긴다.
- `docs/project-notes/` — KRDS·Vue 계열 기록(`krds-source-audit.md`, `krds-button-baseline.md`,
  `vue-audit.md`, `vue-inventory.md`, `component-checklist.md`).
- **확정된 결정과 할 일은 hanui-cms에 있다** — `decisions.md`·`tasks.md`·`v1-roadmap.md`·`vision.md`.
  내용의 대부분이 CMS 얘기라 2026-12-02에 그쪽으로 보냈다.
- `reference/krds-uiux/` — KRDS 원본(서브모듈, v1.1.0). 소스 주석이 `html/code/*.html`을 기준으로 인용한다.
  처음 받을 때는 `git submodule update --init`.

## 띄우는 방법

이 저장소만 쓸 때는 `pnpm dev:docs`(문서 사이트), `pnpm dev:vue`(Vue 샌드박스).

**포트는 워크트리마다 다르다.** 기준 포트(문서 4000, 샌드박스 4100, 스토리북 6006)에
그 워크트리의 오프셋을 더한다. 오프셋은 저장소 루트의 `.worktree-port`에 있고
(추적하지 않는다) `scripts/new-worktree.sh`가 겹치지 않게 배정한다. 없으면 0이다.
계산은 `scripts/port.mjs`가 한다 — 띄울 때 로그에 실제 주소가 찍히니 그것을 본다.

워크트리를 새로 만들 때는 `scripts/new-worktree.sh <이름>`을 쓴다. 손으로
`git worktree add`를 하면 서브모듈·`node_modules`·포트 오프셋을 빠뜨린다.

한 번만 다른 포트로 띄우려면 `PORT`를 준다 — `PORT=5000 pnpm dev:docs`.

**세 레포를 한 폴더에 두고 오갈 때의 명령과 포트는 hanui-cms에 있다** —
<https://github.com/hanui-io/hanui-cms/blob/main/docs/running.md>.
CMS·KRDS Checker까지 포함한 포트 9개를 한 표로 정리했고, 폴더를 옮기지 않고
`pnpm -C hanui …` 꼴로 돌리는 방법을 적어 뒀다. 내용이 세 레포에 걸쳐 있어
한쪽에 둘 수밖에 없었고, 분량상 CMS 쪽이 많아 그리로 갔다.
