<script setup lang="ts">
/**
 * 슬롯 — 메뉴 위아래 영역을 채운다. `utils`·`login`·`service`·`search`·`bottom`.
 *
 * `search` 슬롯을 쓰면 `<div class="sch-input">`로 감싼다. 그 클래스는
 * `_form_layout.scss`가 갖고 있고, 2026-12-01까지 `mobile-menu.css` 매핑에서
 * 빠져 있었다 — 전체 묶음(`styles.css`)을 쓰면 멀쩡하고 컴포넌트별 CSS만
 * 쓰면 검색창 배치가 깨지던 상태였다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/mobile-menu.css';
// 검색창은 이 컴포넌트가 주는 게 아니다 — `sch-input` 감싸개만 MobileMenu 몫이고,
// 안에 넣는 입력은 쓰는 쪽이 고른다. 그래서 input CSS를 따로 싣는다.
import '@hanui/vue/styles/input.css';

import { ref } from 'vue';
import { MobileMenu } from '@hanui/vue';

const open = ref(false);

const items = [
  {
    label: '민원·서비스',
    children: [
      { label: '증명서 발급', href: '/certificate' },
      { label: '민원 신청', href: '/apply', selected: true },
    ],
  },
  {
    label: '정보공개',
    children: [{ label: '사전정보공표', href: '/open-info' }],
  },
];
</script>

<template>
  <div class="preview-root">
    <button
      type="button"
      class="krds-btn"
      aria-controls="mobile-nav-slots"
      :aria-expanded="open"
      @click="open = true"
    >
      전체메뉴 (슬롯 포함)
    </button>

    <MobileMenu id="mobile-nav-slots" v-model:open="open" :items="items">
      <template #login>
        <a href="/login" class="krds-btn primary">로그인</a>
      </template>
      <template #search>
        <input type="search" class="krds-input" placeholder="검색어를 입력하세요" />
      </template>
      <template #utils>
        <a href="/lang" class="krds-btn small text">ENGLISH</a>
      </template>
      <template #bottom>
        <a href="/sites" class="krds-btn small text">관련 사이트</a>
      </template>
    </MobileMenu>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
}
</style>
