<script setup lang="ts">
/**
 * 가로로 넓은 표 (`scroll`).
 *
 * 열이 많아 한 화면에 안 들어갈 때 쓴다. 틀에 `role="region"`과 `tabindex="0"`이
 * 붙어 **키보드만으로도 좌우로 밀 수 있다** — 이것이 없으면 마우스·터치가 없는
 * 사람은 오른쪽 열을 영영 못 본다.
 *
 * `mobScroll`은 좁은 화면에서만 같은 일을 한다.
 *
 * 스크롤 영역에는 이름이 필요하다. `caption`이 그 이름이 된다 — 화면낭독기가
 * 영역에 들어갈 때 "공지사항 목록, 영역"처럼 읽는다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/table.css';

import { Table } from '@hanui/vue';

const columns = [
  { key: 'no', label: '번호', width: '8rem' },
  { key: 'title', label: '사업명', width: '28rem', rowHeader: true },
  { key: 'dept', label: '담당부서', width: '16rem' },
  { key: 'budget', label: '예산(천원)', width: '14rem' },
  { key: 'start', label: '시작일', width: '14rem' },
  { key: 'end', label: '종료일', width: '14rem' },
  { key: 'state', label: '진행상태', width: '12rem' },
];

const rows = [
  {
    no: 3,
    title: '노후 공공임대 리모델링',
    dept: '주거복지과',
    budget: '1,240,000',
    start: '2026-03-02',
    end: '2026-12-31',
    state: '진행중',
  },
  {
    no: 2,
    title: '청년 월세 한시 특별지원',
    dept: '청년정책과',
    budget: '860,000',
    start: '2026-01-02',
    end: '2026-11-30',
    state: '종료',
  },
  {
    no: 1,
    title: '고령자 돌봄 통합서비스',
    dept: '노인복지과',
    budget: '2,015,000',
    start: '2025-07-01',
    end: '2027-06-30',
    state: '진행중',
  },
];
</script>

<template>
  <div class="preview-root">
    <Table
      caption="사업 현황 — 번호, 사업명, 담당부서, 예산, 시작일, 종료일, 진행상태"
      :columns="columns"
      :rows="rows"
      row-key="no"
      scroll
    />
  </div>
</template>
