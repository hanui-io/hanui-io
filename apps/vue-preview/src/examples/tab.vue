<script setup lang="ts">
/**
 * Tab 미리보기 — 문서의 `/components/tab` 개요에 들어간다.
 *
 * 이 예제에 필요한 CSS만 싣는다. `base.css`는 토큰·reset·아이콘과,
 * KRDS가 컴포넌트 partial 안에 둬서 옮겨 담은 전역 규칙이 들어 있어 늘 필요하다.
 * 전체 묶음(`@hanui/vue/styles.css`)을 쓰면 1MB를 받는다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/tab.css';

import { ref } from 'vue';
import { Tab } from '@hanui/vue';

const mode = ref('edit');

// 비활성 탭을 하나 둔다 — 방향키로 건너뛰는지 눈으로 확인할 수 있어야 한다.
const items = [
  { label: '편집', value: 'edit', panelLabel: '편집 영역' },
  { label: '미리보기', value: 'preview', panelLabel: '미리보기 영역' },
  { label: '검토', value: 'review', panelLabel: '검토 영역', disabled: true },
];
</script>

<template>
  <div class="preview-root">
    <!-- `full`을 붙인다. KRDS 원본 HTML은 `tab line full` 한 조합만 쓰고,
         탭 전체를 가로지르는 회색 기준선은 `.tab.line.full .btn-tab`의
         `border-bottom`에서만 나온다. `full` 없이 쓰면 그 선이 없다. -->
    <Tab v-model="mode" :items="items" label="편집 방식" full>
      <template #panel-0>에디터가 들어갑니다.</template>
      <template #panel-1>결과 화면이 들어갑니다.</template>
      <template #panel-2>검토 화면이 들어갑니다.</template>
    </Tab>
  </div>
</template>

<style scoped>
/* KRDS가 body를 직접 그린다. 여백은 바깥이 아니라 여기서 준다. */
.preview-root {
  padding: 24px;
}
</style>
