<script setup lang="ts">
/**
 * 탭이 많고 화면이 좁을 때 — `full`을 **빼는** 쪽.
 *
 * `.tab.full > ul`은 `gap: 0; flex-wrap: wrap`이라 좁아지면 탭이 찌그러지거나
 * 줄바꿈된다. `full`을 빼면 `.tab > ul`의 `overflow-x: auto`와
 * `white-space: nowrap`이 살아 **가로 스크롤**이 된다 — KRDS 규격 그림의
 * 스크롤형 탭이 이 모양이다.
 *
 * 폭을 묶는 일은 이제 `@hanui/vue`가 한다 — `_hanui-fixes.scss` 7번의
 * `.krds-tab-area .tab { max-width: 100% }`. 그게 없으면 `.tab`이 내용
 * 너비(525px)로 커져 컨테이너(358px)를 넘치고, 스크롤되는 건 탭 띠가 아니라
 * 페이지다(WCAG 1.4.10).
 *
 * 대신 회색 기준선이 사라진다. 그 선이 `.tab.line.full`에만 있기 때문이다.
 * KRDS 원본 스타일시트로는 "스크롤되면서 기준선도 있는" 탭을 만들 수 없다.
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
    <Tab v-model="picked" :items="items" label="게시판 구분" :full="false">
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
