<script setup lang="ts">
/**
 * 모양 비교 — `full`이 있고 없고의 차이를 한 화면에서 본다.
 *
 * 이 예제의 요점은 **회색 기준선**이다. KRDS에서 그 선은
 * `.tab.line.full .btn-tab`의 `border-bottom`에서만 나온다. `full`을 빼면
 * 선이 사라진다. 다만 그 조합(`tab line`) 자체는 KRDS 원본에 있다 —
 * `help_panel.html:19`·`tutorial_panel.html:19`가 쓴다. 기본값이 `full`인 것은
 * 대표 예제(`tab.html`)가 `tab line full`이기 때문이지, 다른 쪽이 없어서가 아니다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/tab.css';

import { ref } from 'vue';
import { Tab } from '@hanui/vue';

const a = ref('edit');
const b = ref('edit');
const items = [
  { label: '편집', value: 'edit', panelLabel: '편집 영역' },
  { label: '미리보기', value: 'preview', panelLabel: '미리보기 영역' },
  { label: '검토', value: 'review', panelLabel: '검토 영역' },
];
</script>

<template>
  <div class="preview-root">
    <p class="caption">full — KRDS 기준. 너비가 균등하고 회색 기준선이 있다</p>
    <Tab v-model="a" :items="items" label="full 예시" full>
      <template #panel-0>에디터가 들어갑니다.</template>
      <template #panel-1>결과 화면이 들어갑니다.</template>
      <template #panel-2>검토 화면이 들어갑니다.</template>
    </Tab>

    <p class="caption">
      full 없음 — 기준선이 없다. KRDS에도 있는 조합이지만 기본값은 아니다
    </p>
    <Tab v-model="b" :items="items" label="full 없는 예시" :full="false">
      <template #panel-0>에디터가 들어갑니다.</template>
      <template #panel-1>결과 화면이 들어갑니다.</template>
      <template #panel-2>검토 화면이 들어갑니다.</template>
    </Tab>
  </div>
</template>

<style scoped>
/* 미리보기용 설명. KRDS 컴포넌트의 일부가 아니다 */
.caption {
  margin: 0 0 8px;
  font-size: 13px;
  color: #6d7882;
}
.caption:not(:first-child) {
  margin-top: 32px;
}
</style>
