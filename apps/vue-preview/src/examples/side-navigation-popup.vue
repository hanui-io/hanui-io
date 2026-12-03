<script setup lang="ts">
/**
 * 3depth — 2depth 항목에 `children`을 또 주면 **팝업**으로 열린다.
 *
 * 2depth는 펼쳐지고(여러 개 동시에 가능) 3depth는 겹쳐 뜬다. KRDS가 그렇게
 * 정했다(`.lnb-submenu-lv2`). 열면 팝업 제목 버튼이 초점을 받고, 그 버튼을
 * 다시 누르거나 <kbd>Esc</kbd>를 누르면 열었던 버튼으로 초점이 돌아온다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/side-navigation.css';

import { SideNavigation } from '@hanui/vue';
import type { SideNavNode } from '@hanui/vue';

const items: SideNavNode[] = [
  {
    label: '민원 신청',
    children: [
      { label: '신청 안내', href: '/service/guide' },
      {
        // children이 있는 2depth 항목 → 3depth 팝업을 여는 버튼이 된다
        label: '증명서 발급',
        children: [
          { label: '주민등록등본', href: '/service/resident' },
          { label: '건축물대장', href: '/service/building', selected: true },
          { label: '토지이용계획확인서', href: '/service/land' },
        ],
      },
      { label: '처리 현황 조회', href: '/service/status' },
    ],
  },
  { label: '자주 묻는 질문', href: '/faq' },
];
</script>

<template>
  <div class="preview-root">
    <SideNavigation title="민원·서비스" :items="items" />
    <p class="hint">
      <strong>증명서 발급</strong>을 누르면 3depth가 팝업으로 열립니다.
    </p>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
  max-width: 280px;
}
.hint {
  margin: 16px 0 0;
  font: 1.4rem/1.6 system-ui, sans-serif;
  color: #4b4b4b;
}
</style>
