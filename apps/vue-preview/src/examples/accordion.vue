<script setup lang="ts">
/**
 * 기본 아코디언 — 한 번에 하나만 펼친다(KRDS `singleOpen` 기본값).
 *
 * 공공기관 FAQ·이용안내가 이 모양이다. 제목 단계는 `headingLevel`로 정한다 —
 * 원본은 `<h5>`로 박혀 있는데 예제 페이지에 h1~h4가 하나도 없어 단계가
 * 건너뛰어져 있다(KWCAG 제목 구조).
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/accordion.css';

import { ref } from 'vue';
import { Accordion } from '@hanui/vue';

const open = ref<string | null>('apply');
const items = [
  { title: '신청은 어떻게 하나요?', value: 'apply' },
  { title: '구비 서류가 무엇인가요?', value: 'docs' },
  { title: '처리 기간은 얼마나 걸리나요?', value: 'period' },
];
</script>

<template>
  <div class="preview-root">
    <Accordion v-model="open" :items="items" :heading-level="3">
      <template #panel-0>
        <p>
          온라인 신청은 정부24에서, 방문 신청은 주소지 관할 주민센터에서
          가능합니다.
        </p>
      </template>
      <template #panel-1>
        <p>신분증과 신청서가 필요합니다. 대리 신청은 위임장을 함께 냅니다.</p>
      </template>
      <template #panel-2>
        <p>접수일로부터 영업일 기준 3일 이내에 처리됩니다.</p>
      </template>
    </Accordion>
  </div>
</template>
