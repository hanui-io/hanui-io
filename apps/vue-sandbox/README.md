# vue-sandbox

`@hanui/vue`를 실제로 써 보는 앱. **같은 화면을 CSS 두 방식으로 띄워 비교한다.**

| 주소          | 불러오는 CSS                        |
| ------------- | ----------------------------------- |
| `/`           | `@hanui/vue/styles.css` (전체 묶음) |
| `/split.html` | `base.css` + 쓰는 컴포넌트의 CSS만  |

```bash
pnpm --filter vue-sandbox dev     # 4100번. 두 주소를 번갈아 본다
pnpm --filter vue-sandbox sizes   # 빌드하고 두 방식의 CSS 크기를 찍는다
```

> **규칙의 출처를 보려면 `dev`로 띄운다.** 개발자 도구에서 `_button.scss:55`처럼
> KRDS 원본 위치가 뜬다(`css.devSourcemap`). `preview`는 빌드 산출물을 주는데
> **Vite가 번들한 CSS의 소스맵을 내보내지 않아** 전부 `full-<해시>.css:1`로만
> 보인다. `build.sourcemap`을 켜도, `--minify false`로 해도 안 된다(실측).
> `preview`·`sizes`는 크기를 재는 용도다.

## 이 앱이 하는 일

**두 쪽이 달라 보이면 매핑이 빠진 것이다.** 컴포넌트별 CSS는
`packages/vue/src/styles/component-map.mjs`가 "어느 컴포넌트가 어느 KRDS
partial을 쓰는지" 적어둔 대로 만들어진다. 거기서 하나를 빠뜨려도
**빌드는 통과하고 그 컴포넌트의 모양만 조용히 깨진다.**

실제로 이 앱이 두 번 잡았다(2026-12-01).

- `chip` 변형이 밋밋하게 나왔다 → `_form_chip.scss`가 매핑에 없었다.
  `_form_check.scss`가 `.krds-form-chip`을 **참조**만 하고 모양은
  `_form_chip.scss`가 갖고 있는데, 검사가 "언급"을 "정의"로 세고 있었다.
- Footer·Input·Modal이 안에 그리는 버튼이 깨졌다 → 같은 이유.

`component-map.test.mjs`도 함께 고쳐서 이제 CI가 잡는다. 그래도
**새 컴포넌트를 올리거나 KRDS를 갱신한 뒤에는 이 앱으로 눈으로 한 번 보는 게 빠르다.**

## 컴포넌트를 더할 때

1. `src/App.vue`에 쓴다.
2. `src/main-split.ts`에 그 CSS 한 줄을 더한다 — **빠뜨리면 `/split.html`만 깨진다.**
3. 두 주소를 번갈아 보며 같은지 확인한다.

## 왜 워크스페이스 안에 두나

`@hanui/vue`를 `workspace:*`로 링크해서 **설치 없이** 바로 쓴다.
`packages/vue`를 고치면 `pnpm --filter @hanui/vue build:styles`만 다시 돌리면 된다.

링크여도 `package.json`의 `exports`는 그대로 거치므로
`@hanui/vue/styles/button.css` 같은 **서브패스 오타는 여기서 잡힌다.**

못 잡는 것은 **`files`**(tarball에 무엇이 담기는지)뿐이다. 링크는 `dist`를
직접 보기 때문에, 포장에서 빠져도 여기서는 멀쩡하다. 그건 게시 전에
`npm pack --dry-run`으로 따로 본다.
