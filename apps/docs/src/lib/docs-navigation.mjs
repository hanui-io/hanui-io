/**
 * 문서 사이드바의 목록 데이터.
 *
 * 왜 따로 뺐나 — 이 순서는 사이드바만 쓰는 게 아니다. 페이지 아래 이전/다음
 * 이동도 같은 순서를 따라야 한다. 전에는 각 문서가 이전/다음을 손으로 적어둬서,
 * Vue 주소에서 **Vue에 없는 컴포넌트로 가는 화살표**가 남아 있었다
 * (사이드바에선 이미 감춘 항목인데).
 *
 * 목록은 데이터일 뿐이라 `.mjs`로 둔다 — `component-links.test.mjs`가
 * 빌드 없이 바로 읽어 죽은 링크를 잡는다.
 *
 * @typedef {{ title: string, href: string }} NavItem
 * @typedef {{ title: string, items: NavItem[] }} NavGroup
 */

/** @type {NavGroup[]} */
export const getStartedNavigation = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Introduction', href: '/docs/introduction' },
      { title: 'Quick Start', href: '/docs/quick-start' },
      { title: 'Installation', href: '/docs/installation' },
    ],
  },
  {
    title: 'Design System',
    items: [
      { title: 'Colors', href: '/docs/colors' },
      { title: 'Typography', href: '/docs/typography' },
      { title: 'Spacing', href: '/docs/spacing' },
      { title: 'Layout', href: '/docs/layout' },
    ],
  },
];

/** @type {NavGroup[]} */
export const designSystemNavigation = [
  {
    title: 'Design System',
    items: [
      { title: 'Colors', href: '/docs/colors' },
      { title: 'Typography', href: '/docs/typography' },
      { title: 'Spacing', href: '/docs/spacing' },
      { title: 'Border Radius', href: '/docs/border-radius' },
      { title: 'Layout', href: '/docs/layout' },
    ],
  },
];

/**
 * 주석 처리된 항목은 **Vue 컴포넌트가 아직 없는 것**이다(2026-11-30 기준 40개).
 *
 * 왜 지우지 않고 주석으로 두나 — 문서 라우트와 React 구현은 그대로 있다.
 * 지우면 무엇이 남았는지 알 수 없고, KRDS 55종을 채워갈 때 매번 이름을 다시
 * 찾아야 한다. 주석은 **남은 일 목록**이기도 하다.
 *
 * 푸는 조건 — `packages/vue`에 컴포넌트를 만들고 그 문서까지 Vue로 쓴 뒤
 * 한 줄을 푼다. **컴포넌트와 페이지는 세트로 나간다.** 컴포넌트만 만들고
 * 풀면 방문자는 React 문서를 Vue 문서로 알고 읽는다.
 *
 * 어긋나면 `vue-doc-wiring.test.mjs`가 CI에서 잡는다 — 살아 있는 항목에
 * Vue 컴포넌트가 없거나, Vue 컴포넌트가 주석 안에 갇혀 있으면 실패한다.
 *
 * @type {NavGroup[]}
 */
export const componentsNavigation = [
  {
    title: 'Components',
    items: [
      { title: 'Overview', href: '/components' },
      // { title: 'Accordion', href: '/components/accordion' },
      // { title: 'Alert', href: '/components/alert' },
      // { title: 'AlertDialog', href: '/components/alert-dialog' },
      // { title: 'AspectRatio', href: '/components/aspect-ratio' },
      { title: 'Badge', href: '/components/badge' },
      // { title: 'Body', href: '/components/body' },
      { title: 'Breadcrumb', href: '/components/breadcrumb' },
      { title: 'Button', href: '/components/button' },
      // { title: 'Card', href: '/components/card' },
      // { title: 'Carousel', href: '/components/carousel' },
      // { title: 'Center', href: '/components/center' },
      { title: 'Checkbox', href: '/components/checkbox' },
      { title: 'CheckArea', href: '/components/check-area' },
      // { title: 'Code', href: '/components/code' },
      // { title: 'Combobox', href: '/components/combobox', isNew: true },
      // { title: 'Container', href: '/components/container' },
      // {
      // title: 'Critical Alerts',
      // href: '/components/critical-alerts',
      // },
      // { title: 'DataTable', href: '/components/data-table' },
      // { title: 'Date Input', href: '/components/date-input' },
      // { title: 'Disclosure', href: '/components/disclosure' },
      // { title: 'Display', href: '/components/display' },
      // { title: 'DropdownMenu', href: '/components/dropdown-menu' },
      { title: 'File Upload', href: '/components/file-upload' },
      // { title: 'Flex', href: '/components/flex' },
      { title: 'Footer', href: '/components/footer' },
      { title: 'Form Field', href: '/components/form-field' },
      // { title: 'Grid', href: '/components/grid' },
      { title: 'Header', href: '/components/header' },
      // { title: 'Heading', href: '/components/heading' },
      { title: 'Identifier', href: '/components/identifier' },
      // { title: 'Image', href: '/components/image' },
      { title: 'In-page Navigation', href: '/components/in-page-navigation' },
      { title: 'Input', href: '/components/input' },
      // { title: 'Label', href: '/components/label' },
      // { title: 'Link', href: '/components/link' },
      // { title: 'List', href: '/components/list' },
      { title: 'Main Menu', href: '/components/main-menu' },
      { title: 'Masthead', href: '/components/masthead' },
      { title: 'Modal', href: '/components/modal' },
      { title: 'Pagination', href: '/components/pagination' },
      // { title: 'Progress', href: '/components/progress' },
      { title: 'Radio', href: '/components/radio' },
      // {
      // title: 'Section Heading System',
      // href: '/components/section-heading-system',
      // },
      { title: 'Select', href: '/components/select' },
      { title: 'Mobile Menu', href: '/components/mobile-menu' },
      { title: 'Drop Menu', href: '/components/drop-menu' },
      { title: 'Side Navigation', href: '/components/side-navigation' },
      // { title: 'Sidebar', href: '/components/sidebar' },
      // { title: 'SimpleGrid', href: '/components/simple-grid' },
      // { title: 'Skeleton', href: '/components/skeleton' },
      { title: 'SkipLink', href: '/components/skiplink' },
      // { title: 'Slider', href: '/components/slider' },
      { title: 'Spinner', href: '/components/spinner' },
      { title: 'Structured List', href: '/components/structured-list' },
      // { title: 'Stack', href: '/components/stack', isNew: true },
      // {
      // title: 'Step Indicator',
      // href: '/components/step-indicator',
      // isNew: true,
      // },
      // { title: 'Switch', href: '/components/switch' },
      // { title: 'Tab Bars', href: '/components/tabbars' },
      { title: 'Tab', href: '/components/tab' },
      { title: 'Table', href: '/components/table' },
      // { title: 'Tabs', href: '/components/tabs' },
      // { title: 'Tag', href: '/components/tag' },
      { title: 'Textarea', href: '/components/textarea' },
      // { title: 'Toast', href: '/components/toast' },
      // { title: 'Tooltip', href: '/components/tooltip' },
      // { title: 'Visually Hidden', href: '/components/visually-hidden' },
      // { title: 'Wrap', href: '/components/wrap' },
    ],
  },
];
