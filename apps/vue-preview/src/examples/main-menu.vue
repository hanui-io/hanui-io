<script setup lang="ts">
/**
 * MainMenu 미리보기 — 문서의 `/components/main-menu` 개요에 들어간다.
 *
 * `button.css`를 함께 싣는다. 하위 목록 제목 옆 "바로가기"가
 * `krds-btn link basic small`이라서다(KRDS `main_menu_pc.html:20` 그대로).
 * 빼면 그 링크가 맨 글자로 나온다.
 *
 * **이 메뉴는 열 때 `body`에 클래스를 붙인다**(`is-gnb-web`·`hasScrollY`,
 * KRDS 동작). iframe 안의 body이므로 문서 페이지에는 영향이 없다.
 *
 * **미리보기 높이를 넉넉히 잡아야 한다.** 펼침 영역은
 * `max-height: calc(70vh - 17rem)`이고(`_main_menu.scss`), `vh`는 iframe의
 * 높이다. 틀이 243px보다 낮으면 그 값이 음수가 되어 **메뉴가 열려도 높이가
 * 0이다** — 2026-12-03에 실제로 그렇게 보였다(aria-expanded는 true인데 화면은
 * 그대로). 실제 페이지에서는 마스트헤드·머리글이 위에 있고 창이 훨씬 높아
 * 생기지 않는 일이라 KRDS 결함으로 보지 않는다.
 *
 * 그래서 **뜨자마자 첫 메뉴를 열어 둔다.** 닫힌 채로 두면 높은 틀에 빈 칸만
 * 남고, 정작 보여줘야 할 펼친 모습은 눌러야 나온다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/main-menu.css';
import '@hanui/vue/styles/button.css';

import { onMounted, ref } from 'vue';
import { MainMenu } from '@hanui/vue';
import type { MainMenuItem } from '@hanui/vue';

const items: MainMenuItem[] = [
  {
    label: '기관 소개',
    // selected: 지금 보고 있는 대분류. `.selected`로 강조만 하고 링크는 아니다
    selected: true,
    children: [
      {
        label: '인사말',
        href: '/about/greeting',
        items: [
          { label: '기관장 인사말', href: '/about/greeting' },
          { label: '비전과 목표', href: '/about/vision', active: true },
          { label: '연혁', href: '/about/history' },
        ],
      },
      {
        label: '조직',
        href: '/about/org',
        items: [
          { label: '조직도', href: '/about/org' },
          { label: '부서 안내', href: '/about/departments' },
        ],
      },
      // items도 descriptions도 없으면 바로 이동하는 링크가 된다(.is-link)
      { label: '찾아오시는 길', href: '/about/directions' },
    ],
  },
  {
    label: '민원·서비스',
    children: [
      {
        label: '증명서 발급',
        href: '/service/certificate',
        items: [
          { label: '주민등록등본', href: '/service/certificate/resident' },
          { label: '건축물대장', href: '/service/certificate/building' },
        ],
      },
      {
        label: '민원 신청',
        href: '/service/apply',
        items: [
          { label: '신청하기', href: '/service/apply' },
          { label: '처리 현황', href: '/service/status' },
          // external: 새 창. target·rel·title="새 창 열림"이 함께 붙는다
          { label: '정부24', href: 'https://www.gov.kr', external: true },
        ],
      },
    ],
  },
  // 하위가 없으면 1depth가 그대로 링크다
  { label: '정보공개', href: '/open-info' },
];

const menu = ref<InstanceType<typeof MainMenu> | null>(null);
onMounted(() => menu.value?.open(0));
</script>

<template>
  <div class="preview-root">
    <!-- 안내 문구를 두지 않는다. 메뉴가 열린 동안 배경막(.gnb-backdrop)이
         아래를 덮어 읽을 수 없다 — 실제로 그렇게 가려지는 것이 맞는 모양이다. -->
    <MainMenu ref="menu" :items="items" label="주메뉴" />
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px 0 0;
}

/*
  **미리보기 전용 보정.** MainMenu를 Header 밖에 홀로 두면 **자기 배경막에
  덮인다** — `.gnb-backdrop`이 `z-index: 60`인데 `.krds-main-menu` 자체에는
  z-index가 없고, 실제 페이지에서는 이 메뉴를 품는 `#krds-header`의
  `z-index: 70`이 띄워주기 때문이다(2026-12-03 실측).
  쓰는 쪽은 Header 안에 두면 되므로 컴포넌트는 손대지 않았다.
  기록: docs/project-notes/krds-source-audit.md
*/
.preview-root :deep(.krds-main-menu) {
  z-index: 70;
}
</style>
