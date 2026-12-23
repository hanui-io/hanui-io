/**
 * 컴포넌트별 CSS를 빌드하기 위한 매핑 — 어느 컴포넌트가 KRDS SCSS partial 중
 * 무엇을 필요로 하는지.
 *
 * 왜 손으로 들고 있나 — KRDS 원본에는 "이 컴포넌트는 이 파일을 쓴다"는 정보가
 * 없다. 클래스 이름으로 역추적할 수는 있지만 `small`·`medium` 같은 수정자가
 * 여러 partial 안에 중첩돼 있어 자동 추론이 틀린다. 그래서 사실을 한 곳에 적고
 * `component-map.test.mjs`가 CI에서 지킨다.
 *
 * 어떻게 정했나 — 각 `.vue`의 헤더 주석이 이미 쓰는 partial을 적어두고 있어서
 * 그것을 기준으로 삼고(예: `Button.vue`의 "_button.scss를 그대로 사용"),
 * 템플릿의 `krds-` 접두사 클래스를 실제로 정의하는 partial과 대조해
 * 빠진 것을 채웠다(2026-12-01). `krds-btn`처럼 다른 컴포넌트를 안에 그리는
 * 경우가 그렇게 드러났다.
 *
 * 고칠 때 — 컴포넌트가 새 KRDS 클래스를 쓰기 시작하면 여기 한 줄을 고친다.
 * 빠뜨리면 **빌드는 통과하고 그 컴포넌트의 스타일만 조용히 빠진다.**
 * 검사가 잡지만, 검사는 `krds-` 접두사만 본다 — 수정자까지는 못 본다.
 */

/**
 * 모든 페이지에 항상 필요한 것. `index.scss`의 순서와 같아야 한다.
 *
 * `common/dropdown`이 여기 있는 이유 — Header·MainMenu·DropMenu가 모두
 * `krds-drop-wrap`을 쓰고 크기도 작아서, 컴포넌트로 쪼개는 것보다 기반에 두는
 * 쪽이 단순하다. `index.scss`도 그렇게 한다.
 *
 * @type {string[]}
 */
export const baseStyles = [
  'common/root',
  'common/icon',
  'common/dropdown',
  'common/reset',
];

/**
 * @typedef {object} ComponentStyle
 * @property {string} slug  내놓는 CSS 파일 이름. `vue-api.json`의 슬러그와 같다.
 * @property {string[]} partials  필요한 partial. `vendor/krds-uiux/resources/scss` 기준.
 */

/**
 * 컴포넌트 디렉터리 이름 → 스타일.
 *
 * `partials`가 둘 이상인 것은 **그 컴포넌트가 다른 KRDS 컴포넌트를 안에
 * 그리기 때문**이다. 각 줄에 이유를 적는다.
 *
 * @type {Record<string, ComponentStyle>}
 */
export const componentStyles = {
  Accordion: { slug: 'accordion', partials: ['component/accordion'] },
  Badge: { slug: 'badge', partials: ['component/badge'] },
  Breadcrumb: { slug: 'breadcrumb', partials: ['component/breadcrumb'] },
  Button: { slug: 'button', partials: ['component/button'] },
  // KRDS 이름은 structured_list다. 슬러그도 그쪽을 따른다(디렉터리만 CardList).
  //
  // `component/badge`가 필요한 이유 — 카드 머리에 분류 뭇지를 그린다
  // (`CardList.vue`가 `<Badge>`를 import한다. KRDS 원본도 `structured_list.html:6`에서
  // `.krds-badge bg-light-primary`를 쓴다). 빼면 뭇지가 맨 글자로 나온다 —
  // 2026-12-07에 미리보기를 띄우고나서 찾았다. 색이 빠졌을 뿐 빌드도
  // 타입도 검사도 전부 초록이었다.
  CardList: {
    slug: 'structured-list',
    partials: ['component/structured_list', 'component/badge'],
  },
  // chip 배치(chip-wrap)와 chip 모양은 _form_chip.scss가 갖고 있다.
  //
  // `_form_layout.scss`는 **일부러 넣지 않는다.** legend를 주면
  // `<fieldset class="fieldset">`로 그리는데, 그 클래스의 규칙
  // (`display:flex; flex-direction:column; gap`)이 이 자리에서는 화면을 바꾸지
  // 않는다 — 흐름에 남는 자식이 `.krds-check-area` 하나뿐이라 flex든 block이든
  // 같다(실측: 양쪽 48px). 넣으면 check-area.css가 65.6 kB → 97.1 kB가 되고
  // 얻는 것이 없다. 2026-12-01에 넣었다가 재어 보고 되돌렸다.
  CheckArea: {
    slug: 'check-area',
    partials: ['component/form_check', 'component/form_chip'],
  },
  // chip 변형을 쓰면 _form_chip.scss가 필요하다.
  Checkbox: {
    slug: 'checkbox',
    partials: ['component/form_check', 'component/form_chip'],
  },
  // 드롭다운 자체는 기반에 있다. 안에 krds-btn을 그려서 button이 필요하다.
  DropMenu: { slug: 'drop-menu', partials: ['component/button'] },
  // 업로드 버튼(krds-btn)과 진행 표시(krds-spinner)를 안에 그린다.
  FileUpload: {
    slug: 'file-upload',
    partials: [
      'component/file_upload',
      'component/button',
      'component/spinner',
    ],
  },
  // 푸터 아래 기관 정보(krds-identifier)와 버튼(krds-btn)을 안에 그린다.
  Footer: {
    slug: 'footer',
    partials: ['component/footer', 'component/identifier', 'component/button'],
  },
  FormField: { slug: 'form-field', partials: ['component/form_layout'] },
  // `component/button`을 **넣지 않는다.** KRDS는 utility 슬롯의 링크에
  // `class="krds-btn small text"`를 쓰지만(`header.html:11`), 그것을 그리는 쪽은
  // Header가 아니라 쓰는 사람이다. 넣으면 utility를 안 쓰는 사람까지 값을 치른다 —
  // 2026-12-08 실측: `header.css` 49.2 kB(gzip 7.5) → 105.2 kB(gzip 11.7).
  // Input·MainMenu가 `component/button`을 선언하는 것은 **그 컴포넌트가 직접**
  // `.krds-btn`을 그리기 때문이고, Header는 그렇지 않다.
  // utility에 버튼 모양을 쓸 사람은 `@hanui/vue/styles/button.css`를 함께 불러온다.
  Header: { slug: 'header', partials: ['component/header'] },
  Identifier: { slug: 'identifier', partials: ['component/identifier'] },
  InPageNavigation: {
    slug: 'in-page-navigation',
    partials: ['component/in_page_navigation'],
  },
  // 지우기 버튼 등 krds-btn을 안에 그린다.
  Input: {
    slug: 'input',
    partials: ['component/input', 'component/button'],
  },
  // 메뉴 안에 krds-btn을 그린다.
  MainMenu: {
    slug: 'main-menu',
    partials: ['component/main_menu', 'component/button'],
  },
  Masthead: { slug: 'masthead', partials: ['component/masthead'] },
  // PC 전체메뉴와 같은 partial을 쓴다. 안에 krds-btn을 그린다.
  // 검색 슬롯을 쓰면 `<div class="sch-input">`로 감싸는데, `.sch-input`은
  // _form_layout.scss가 갖고 있다. `krds-` 접두사가 없어 오래 안 보였다
  // — 2026-12-01에 검사를 넓히면서 찾았다.
  MobileMenu: {
    slug: 'mobile-menu',
    partials: [
      'component/main_menu',
      'component/button',
      'component/form_layout',
    ],
  },
  // 닫기·확인 버튼을 안에 그린다.
  Modal: {
    slug: 'modal',
    partials: ['component/modal', 'component/button'],
  },
  Pagination: { slug: 'pagination', partials: ['component/pagination'] },
  // chip 변형을 쓰면 _form_chip.scss가 필요하다.
  Radio: {
    slug: 'radio',
    partials: ['component/form_check', 'component/form_chip'],
  },
  Select: { slug: 'select', partials: ['component/select'] },
  SideNavigation: {
    slug: 'side-navigation',
    partials: ['component/side_navigation'],
  },
  SkipLink: { slug: 'skiplink', partials: ['component/skip_link'] },
  Spinner: { slug: 'spinner', partials: ['component/spinner'] },
  StepIndicator: {
    slug: 'step-indicator',
    partials: ['component/step_indicator'],
  },
  // KRDS partial 이름은 switch인데 HTML은 toggle_switch다.
  Switch: { slug: 'switch', partials: ['component/switch'] },
  Tab: { slug: 'tab', partials: ['component/tab'] },
  Table: { slug: 'table', partials: ['component/table'] },
  Tag: { slug: 'tag', partials: ['component/tag'] },
  TextList: { slug: 'text-list', partials: ['component/text_list'] },
  // 입력창과 같은 partial을 쓴다.
  Textarea: { slug: 'textarea', partials: ['component/input'] },
};

/** 쪼갠 조각이 전부 합쳐 쓰는 partial 집합. 전체 묶음과 대조하는 데 쓴다. */
export function allPartials() {
  const out = new Set(baseStyles);
  for (const { partials } of Object.values(componentStyles))
    for (const p of partials) out.add(p);
  return out;
}
