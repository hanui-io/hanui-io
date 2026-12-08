<script setup lang="ts">
/**
 * 탭이 많을 때 — 좁은 폭에서 어떻게 되는지 보는 예제.
 *
 * **이 예제는 깨지는 쪽을 보여준다.** `full`이 붙으면 `.tab.full > ul`이
 * `flex-wrap: wrap; gap: 0`로 덮이고 `li`가 `equal-width`가 되어, 기본
 * `.tab > ul`의 `overflow-x: auto`는 스크롤할 거리를 못 만든다. 대신 `li`가
 * 균등 분할되는데 안의 버튼은 `white-space: nowrap`이라 **글자가 서로 겹친다.**
 * 375px·탭 7개 실측: `li` 47px, 안의 버튼 64px, ul은 clientWidth 327 /
 * scrollWidth 337 — 스크롤이 아니다.
 *
 * 가로 스크롤이 필요하면 `full`을 뺀다. 그 모양은 `tab-scroll.vue`에 있다.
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
