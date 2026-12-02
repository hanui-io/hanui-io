<script setup lang="ts">
/**
 * MobileMenu 개요 — 햄버거 버튼으로 여는 전체메뉴.
 *
 * **좁은 틀에서만 의미가 있다.** 이 컴포넌트는 창이 1024px 이상이 되면 스스로
 * 닫힌다(`MobileMenu.vue`의 `window.innerWidth >= 1024`). 문서에서는
 * `<VuePreview width={360} />`로 싣는다 — iframe이라 그 안의 `innerWidth`가
 * 실제로 360이다.
 *
 * 열린 메뉴는 화면을 덮는 오버레이라 문서 높이를 늘리지 않는다. 틀 높이는
 * 문서 쪽 `minHeight`로 잡는다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/mobile-menu.css';

import { ref } from 'vue';
import { MobileMenu } from '@hanui/vue';

const open = ref(false);

const items = [
  {
    label: '민원·서비스',
    children: [
      { label: '증명서 발급', href: '/certificate' },
      { label: '민원 신청', href: '/apply', selected: true },
      { label: '수수료 안내', href: '/fee' },
    ],
  },
  {
    label: '정보공개',
    children: [
      { label: '사전정보공표', href: '/open-info' },
      { label: '행정정보공표', href: '/admin-info' },
    ],
  },
  {
    label: '알림·소식',
    children: [
      { label: '공지사항', href: '/notice' },
      { label: '보도자료', href: '/press' },
    ],
  },
];
</script>

<template>
  <div class="preview-root">
    <button
      type="button"
      class="krds-btn"
      aria-controls="mobile-nav"
      :aria-expanded="open"
      @click="open = true"
    >
      전체메뉴
    </button>

    <MobileMenu id="mobile-nav" v-model:open="open" :items="items" />
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
}
</style>
