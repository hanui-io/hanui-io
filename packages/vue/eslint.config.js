import vue from 'eslint-plugin-vue';
import vueA11y from 'eslint-plugin-vuejs-accessibility';
import vueParser from 'vue-eslint-parser';
import tsParser from '@typescript-eslint/parser';

export default [
  {
    ignores: ['dist/**', 'vendor/**', 'node_modules/**', 'storybook-static/**'],
  },
  ...vue.configs['flat/recommended'],
  ...vueA11y.configs['flat/recommended'],
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tsParser,
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
      },
    },
  },
  {
    files: ['**/*.vue', '**/*.ts', '**/*.tsx'],
    rules: {
      'vue/multi-word-component-names': 'off',
      // prettier가 포맷을 담당하므로 줄바꿈 스타일 규칙은 끈다
      'vue/max-attributes-per-line': 'off',
      'vue/singleline-html-element-content-newline': 'off',
      'vue/html-self-closing': 'off',
      // 이 규칙은 prettier와 **정면으로 충돌한다.** Textarea의 글자수 표시는
      // `<span class="count-now">`와 `<span class="count-total">`이 **공백 없이**
      // 붙어야 한다 — 사이에 공백이 생기면 `16`과 `/200` 사이가 벌어진다.
      // 한 줄로 쓰면 97자라 `printWidth: 80`을 넘고, 공백을 안 만들면서 쪼개는
      // 유일한 방법이 prettier가 쓰는 `</span\n>` 꼴인데 이 규칙이 그걸 지적한다.
      // 서식은 prettier가 맡으므로 이쪽을 끈다(2026-12-21).
      'vue/html-closing-bracket-newline': 'off',

      // **끄지 않고 완화한다.** 기본값은 `every: ['nesting','id']`라 `for`가 있어도
      // **레이블이 컨트롤을 감싸기까지** 해야 통과한다. KRDS 마크업은 체크박스·
      // 라디오·FormField 모두 `<input>`과 `<label for>`를 **형제로** 둔다
      // (`reference/krds-uiux/html/code/*.html` 기준) — 감싸는 쪽으로 바꾸면
      // KRDS CSS의 `input + label` 선택자가 전부 어긋난다.
      // `some`이면 둘 중 하나로 충분하니 `for` 연결 누락은 그대로 잡는다.
      'vuejs-accessibility/label-has-for': [
        'error',
        { required: { some: ['nesting', 'id'] } },
      ],
    },
  },

  // `no-static-element-interactions`를 **이 6개 파일에서만** 끈다.
  //
  // 여섯 자리 모두 **감싸개에 건 키보드·배경막 처리**다 — 가짜 버튼이 아니다.
  //   DropMenu       div  @keydown(방향키·Esc) @focusout(밖 누르면 닫기)
  //                       → 실제 조작은 안의 `<button @click="toggle">`
  //   MainMenu       nav  @keydown — 방향키를 위임받는다. 누르는 건 안의 링크
  //   SideNavigation div  @focusout @keydown — 팝업 감싸개
  //   Modal          section role="dialog" @click(배경막) @keydown(Esc·초점 덫)
  //   MobileMenu     div  @click(배경막) @keydown(Esc) — 대안이 같은 요소에 있다
  //   FileUpload     div  @dragenter/@dragover/@dragleave/@drop — 끌어놓기는
  //                       키보드로 못 한다. 대안은 같은 영역의
  //                       `<button @click="openPicker">`
  //
  // **줄마다 `eslint-disable-next-line`을 넣으려다 실패했다.** Vue는 템플릿의
  // 주석을 DOM 주석 노드로 내보내서, 루트 요소 **앞**에 주석이 붙으면 컴포넌트가
  // 다중 루트가 된다. 그러면 속성 전달(`$attrs` fallthrough)이 깨진다 —
  // 2026-12-09 실측: DropMenu에서 `wrapper.classes()`가 `[]`가 되어 테스트 3개가
  // 깨졌다. 그래서 예외를 템플릿이 아니라 여기에 적는다.
  //
  // **`click-events-have-key-events`는 끄지 않는다.** 키보드 없는 `<div @click>`을
  // 잡는 건 그 규칙이고, 위 여섯은 거기에 걸리지 않는다(전부 키보드 경로가 있다).
  {
    files: [
      'src/components/DropMenu/DropMenu.vue',
      'src/components/FileUpload/FileUpload.vue',
      'src/components/MainMenu/MainMenu.vue',
      'src/components/MobileMenu/MobileMenu.vue',
      'src/components/Modal/Modal.vue',
      'src/components/SideNavigation/SideNavigation.vue',
    ],
    rules: {
      'vuejs-accessibility/no-static-element-interactions': 'off',
    },
  },
];
