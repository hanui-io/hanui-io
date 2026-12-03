<script setup lang="ts">
/**
 * 설명이 붙는 목록 — `descriptions`를 주면 `.type-description`으로 그린다.
 *
 * 메뉴 이름만으로 무엇인지 알기 어려운 서비스에 쓴다. `items`와 함께 줄 수는
 * 없다 — `descriptions`가 있으면 그쪽만 그린다.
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
    label: '사업 안내',
    children: [
      {
        label: '지원 사업',
        href: '/business/support',
        descriptions: [
          {
            title: '청년 창업 지원',
            href: '/business/youth',
            text: '만 39세 이하 창업 3년 이내 기업에 사업화 자금과 공간을 지원합니다.',
          },
          {
            title: '수출 바우처',
            href: '/business/export',
            text: '해외 전시회 참가와 통역·번역 비용을 바우처로 지원합니다.',
          },
          {
            title: '기업마당',
            href: 'https://www.bizinfo.go.kr',
            text: '중소벤처기업부의 전체 지원 사업을 한곳에서 찾아봅니다.',
            external: true,
          },
        ],
      },
      { label: '사업 공고', href: '/business/notice' },
    ],
  },
  { label: '알림마당', href: '/news' },
];

const menu = ref<InstanceType<typeof MainMenu> | null>(null);
onMounted(() => menu.value?.open(0));
</script>

<template>
  <div class="preview-root">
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
