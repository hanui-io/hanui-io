<script setup lang="ts">
/**
 * 모양 비교 — `variant="line"`과 `variant="fill"`.
 *
 * KRDS는 탭 모양을 둘로 정의한다(`_tab.scss`). **선택된 탭을 구별하는 `.active`
 * 규칙이 그 둘 안에만 있어서**(`:125-131`, `:176-183`) 둘 중 하나는 반드시
 * 붙어야 한다 — 어느 쪽도 없으면 고른 탭이 나머지와 똑같이 보인다(이슈 #124).
 *
 * **`.fill`은 KRDS 원본 HTML에 예제가 없다.** 그래도 정식 모양으로 본다 —
 * 전용 토큰 `--krds-tab--fill-button-*` 6개가 라이트·고대비 양쪽에 정의돼 있다
 * (`resources/css/component/component.css`, 2026-12-21 확인: 정의 14건).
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
    <p class="caption">variant="line" — 기본값. 고른 탭 아래 밑줄이 그려진다</p>
    <Tab v-model="a" :items="items" label="line 예시" variant="line">
      <template #panel-0>에디터가 들어갑니다.</template>
      <template #panel-1>결과 화면이 들어갑니다.</template>
      <template #panel-2>검토 화면이 들어갑니다.</template>
    </Tab>

    <p class="caption">variant="fill" — 고른 탭을 배경색으로 채운다</p>
    <Tab v-model="b" :items="items" label="fill 예시" variant="fill">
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
