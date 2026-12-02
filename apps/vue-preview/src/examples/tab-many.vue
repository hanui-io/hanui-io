<script setup lang="ts">
/**
 * 탭이 많을 때 — 좁은 폭에서 어떻게 되는지 보는 예제.
 *
 * KRDS는 `.tab > ul`에 `overflow-x: auto`를 둔다. 좁아지면 줄바꿈이 아니라
 * **가로 스크롤**이다. 모바일 분기(`max-width: 767px`)에서는 글자 크기도
 * 작아진다(`--krds-tab--full-button-mobile-font-size`).
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/tab.css';

import { ref } from 'vue';
import { Tab } from '@hanui/vue';

const picked = ref('notice');
const items = [
  { label: '공지사항', value: 'notice', panelLabel: '공지사항 영역' },
  { label: '보도자료', value: 'press', panelLabel: '보도자료 영역' },
  { label: '입찰공고', value: 'bid', panelLabel: '입찰공고 영역' },
  { label: '채용정보', value: 'job', panelLabel: '채용정보 영역' },
  { label: '자료실', value: 'archive', panelLabel: '자료실 영역' },
  { label: '민원안내', value: 'civil', panelLabel: '민원안내 영역' },
  { label: '행사일정', value: 'event', panelLabel: '행사일정 영역' },
];
</script>

<template>
  <div class="preview-root">
    <Tab v-model="picked" :items="items" label="게시판 구분" full>
      <template #panel-0>공지사항 목록이 들어갑니다.</template>
      <template #panel-1>보도자료 목록이 들어갑니다.</template>
      <template #panel-2>입찰공고 목록이 들어갑니다.</template>
      <template #panel-3>채용정보 목록이 들어갑니다.</template>
      <template #panel-4>자료실 목록이 들어갑니다.</template>
      <template #panel-5>민원안내 목록이 들어갑니다.</template>
      <template #panel-6>행사일정 목록이 들어갑니다.</template>
    </Tab>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
}
</style>
