<script setup lang="ts">
/**
 * 비활성 탭 — 방향키로 옮길 때 건너뛰는지 **직접 눌러 보라고** 두는 예제.
 * 문서의 "비활성 탭" 절 코드와 items를 똑같이 맞춘다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/tab.css';

import { ref } from 'vue';
import { Tab } from '@hanui/vue';

const step = ref('write');
const items = [
  { label: '작성', value: 'write', panelLabel: '작성 영역' },
  { label: '검토', value: 'review', panelLabel: '검토 영역', disabled: true },
  { label: '발행', value: 'publish', panelLabel: '발행 영역' },
];
</script>

<template>
  <div class="preview-root">
    <Tab v-model="step" :items="items" label="진행 단계" full>
      <template #panel-0>작성 화면이 들어갑니다.</template>
      <template #panel-1>검토 화면이 들어갑니다.</template>
      <template #panel-2>발행 화면이 들어갑니다.</template>
    </Tab>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
}
</style>
