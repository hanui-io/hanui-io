<script setup lang="ts">
/**
 * `action` 슬롯 — 목차 아래 신청 버튼.
 *
 * 내용이 있을 때만 그려진다. 신청 버튼처럼 목차에 붙는 것이 없으면 빈 칸이
 * 남지 않는다.
 *
 * 버튼을 쓰므로 `button.css`도 받는다. 목차만 쓸 때는 필요 없다 —
 * `in-page-navigation.css`에 버튼 모양은 들어 있지 않다.
 *
 * `.krds-btn`은 KRDS CSS가 이 자리에서 `width: 100%`로 늘린다. 버튼 크기를
 * 따로 맞출 필요가 없다는 뜻이다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/in-page-navigation.css';
import '@hanui/vue/styles/button.css';

import { Button, InPageNavigation, type InPageNavItem } from '@hanui/vue';

const items: InPageNavItem[] = [
  { label: '지원 대상', href: '#section_01' },
  { label: '지원 내용', href: '#section_02' },
  { label: '신청 방법', href: '#section_03' },
];
</script>

<template>
  <div class="preview-root">
    <div class="krds-in-page-navigation-type">
      <InPageNavigation title="청년 월세 특별지원" :items="items">
        <template #action>
          <Button href="#none" size="medium">온라인 신청하기</Button>
          <p class="quick-info">청년 월세 특별지원 외 <strong>1건</strong></p>
        </template>
      </InPageNavigation>
    </div>
  </div>
</template>

<style scoped>
.preview-root :deep(.krds-in-page-navigation-area) {
  position: static;
}
</style>
