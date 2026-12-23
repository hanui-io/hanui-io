# Vue 컴포넌트 목록

2026-12-14 작성, 2026-12-23 Accordion·StepIndicator·Tag·TextList·Switch 추가 반영. · **자동 생성한 사실 목록이다.** export·테스트 수·KRDS partial·문서 쪽은
소스에서 뽑았고, 테스트 수는 `vitest run`이 센 값이다. **품질 통과표가 아니다** —
KRDS 대조·수동 접근성 결과는 여기 없다. 그쪽은 [1차 점검](vue-audit.md)과
[점검 기준](component-checklist.md)을 본다.

> **2026-12-14에 이 파일을 다시 썼다.** 앞 판(2026-09-21)은 제목이 "Vue 컴포넌트 목록"인데
> **내용이 React 목록이었다.** 125줄 중 Vue에 실제로 있는 것은 21개뿐이고 101개는 React 것이다.
> 그래서 Accordion·Calendar·Carousel·Switch·Tag·Tooltip·StepIndicator·Disclosure·
> CriticalAlerts·DateInput이 **이미 있는 것처럼** 보였다 — 전부 Vue에는 없다.
> 반대로 Vue에만 있는 CardList·CheckArea·DropMenu·MainMenu·MobileMenu·Tab은 한 줄도 없었다.
> React 쪽 목록이 필요하면 `packages/react/src/components/`를 직접 본다.

## 만든 것 — 32개

테스트 합계 620개(32개 파일), 전부 통과.

| 컴포넌트         | export | 테스트 | 스토리 | KRDS partial                | 문서 쪽            |
| ---------------- | ------ | ------ | ------ | --------------------------- | ------------------ |
| Accordion        | 예     | 42     | 있음   | `accordion`                 | accordion          |
| Badge            | 예     | 23     | 있음   | `badge`                     | badge              |
| Breadcrumb       | 예     | 7      | 있음   | `breadcrumb`                | breadcrumb         |
| Button           | 예     | 31     | 있음   | `button`                    | button             |
| CardList         | 예     | 13     | 있음   | `structured_list`           | structured-list    |
| CheckArea        | 예     | 10     | 없음   | `form_check`, `form_layout` | check-area         |
| Checkbox         | 예     | 27     | 없음   | `form_check`, `form_chip`   | checkbox           |
| DropMenu         | 예     | 12     | 있음   | — (`common/_dropdown`)      | drop-menu          |
| FileUpload       | 예     | 40     | 있음   | `file_upload`               | file-upload        |
| Footer           | 예     | 10     | 있음   | `footer`                    | footer             |
| FormField        | 예     | 24     | 있음   | `form_layout`               | form-field         |
| Header           | 예     | 11     | 있음   | `header`                    | header             |
| Identifier       | 예     | 3      | 있음   | `identifier`                | identifier         |
| InPageNavigation | 예     | 9      | 있음   | `in_page_navigation`        | in-page-navigation |
| Input            | 예     | 22     | 있음   | `input`                     | input              |
| MainMenu         | 예     | 27     | 있음   | `main_menu`                 | main-menu          |
| Masthead         | 예     | 3      | 있음   | `masthead`                  | masthead           |
| MobileMenu       | 예     | 24     | 있음   | `main_menu`                 | mobile-menu        |
| Modal            | 예     | 37     | 있음   | `modal`                     | modal              |
| Pagination       | 예     | 28     | 있음   | `pagination`                | pagination         |
| Radio            | 예     | 13     | 없음   | `form_check`, `form_chip`   | radio              |
| Select           | 예     | 26     | 있음   | `select`                    | select             |
| SideNavigation   | 예     | 14     | 있음   | `side_navigation`           | side-navigation    |
| SkipLink         | 예     | 7      | 있음   | `skip_link`                 | skiplink           |
| StepIndicator    | 예     | 15     | 있음   | `step_indicator`            | step-indicator     |
| Spinner          | 예     | 4      | 있음   | `spinner`                   | spinner            |
| Switch           | 예     | 18     | 있음   | `switch`                    | switch             |
| Tab              | 예     | 39     | 없음   | `tab`                       | tab                |
| Table            | 예     | 23     | 있음   | `table`                     | table              |
| Tag              | 예     | 17     | 있음   | `tag`                       | tag                |
| TextList         | 예     | 18     | 있음   | `text_list`                 | list               |
| Textarea         | 예     | 23     | 있음   | `input`                     | textarea           |

**KRDS partial을 안 쓰는 것이 하나 있다.** DropMenu는 `common/_dropdown.scss` 기반이라
component partial을 하나도 쓰지 않는다. Header가 쓴다.

## 안 만든 KRDS 컴포넌트 — 11개

KRDS component partial은 39개다(`component.scss`·`output.scss`는 모음 파일이라 뺀다).
그중 28개를 위 32개가 덮는다 — `form_check` 하나를 Checkbox·Radio·CheckArea 셋이
나눠 쓰는 식이라 수가 다르다.

확인 방법은 둘이고 결과가 같다: ① Vue 소스가 인용한 scss, ② `src/styles/component-map.mjs`가
싣는 partial. 뒤쪽이 더 믿을 만하다 — 주석이 아니라 빌드가 실제로 CSS에 넣는 목록이다.

| KRDS partial        | scss 줄 수 | 원본 HTML                                 |
| ------------------- | ---------- | ----------------------------------------- |
| `calendar`          | 419        | calendar, calendar_range                  |
| `carousel`          | 221        | carousel, carousel_banner                 |
| `coach_mark`        | 142        | coach_mark                                |
| `contextual_help`   | 182        | contextual_help                           |
| `critical_alerts`   | 144        | critical_alerts                           |
| `disclosure`        | 108        | disclosure                                |
| `help_panel`        | 306        | help_panel                                |
| `language_switcher` | 61         | language_switcher, language_switcher_page |
| `resize`            | 100        | resize                                    |
| `tooltip`           | 130        | tooltip, tooltip_box, tooltip_vertical    |
| `tts`               | 296        | tts, tts_icon, tts_size                   |

이 중 **5개는 React 구현이 남아 있다** — `calendar`(Calendar),
`carousel`(Carousel), `critical_alerts`(CriticalAlerts), `disclosure`(Disclosure),
`tooltip`(Tooltip). 백지가 아니라 KRDS 대조 + Vue 이식이다.
나머지 **6개는 React에도 없다** — `coach_mark`, `contextual_help`, `help_panel`,
`language_switcher`, `resize`, `tts`.

React 구현은 **본보기가 아니다.** npm에 올리지 않고 KRDS 대조를 거치지 않은 코드이며,
이 저장소의 React는 소스만 남겨둔 상태다(CLAUDE.md "무엇을 만들고 있나").

**이 셈에 안 잡히는 것이 하나 있다.** `date_input`은 KRDS에 전용 scss partial이 없고
`_input.scss`에 섞여 있어 "덮음"으로 세어진다. 원본 HTML(`date_input.html`)은 따로 있고,
**Vue Input에 날짜용 처리는 없다.** 별도 컴포넌트로 셀지 Input의 변형으로 볼지는 안 정했다.

## 어디서 나온 수치인가

손으로 센 것이 하나도 없다. 컴포넌트를 더하거나 지웠으면 같은 자리를 다시 본다.

| 칸            | 출처                                                                     |
| ------------- | ------------------------------------------------------------------------ |
| 컴포넌트 목록 | `packages/vue/src/components/` 디렉터리                                  |
| export        | `packages/vue/src/index.ts`                                              |
| 테스트 수     | `pnpm --filter @hanui/vue exec vitest run --reporter=json`               |
| 스토리        | `*.stories.*` 파일 존재                                                  |
| KRDS partial  | 컴포넌트 `.vue`의 scss 인용 + `src/styles/component-map.mjs` (둘이 일치) |
| 문서 쪽       | `apps/docs/src/lib/vue-api.json`                                         |
| 안 만든 것    | `vendor/krds-uiux/resources/scss/component/` 빼기 `component-map.mjs`    |
| 원본 HTML     | `reference/krds-uiux/html/code/` (서브모듈)                              |
