<script setup lang="ts">
/**
 * Table 미리보기 — 문서의 `/components/table` 개요에 들어간다.
 *
 * `columns`·`rows`만 넘기면 caption·colgroup·thead·tbody를 만들어 준다.
 * **`caption`은 반드시 넣는다.** KRDS reset이 화면에서 감추지만(`legend`와 같은
 * 규칙) 표의 **이름**이라 화면낭독기가 "무슨 표인지"를 이것으로 읽는다.
 *
 * `rowHeader: true`를 준 열은 `<th scope="row">`로 나간다. 그래야 셀을 읽을 때
 * 열 제목과 **행 제목이 함께** 읽힌다 — 표를 한 칸씩 더듬는 사람에게는 그게
 * 위치를 아는 유일한 단서다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/table.css';

import { Table } from '@hanui/vue';

const columns = [
  { key: 'no', label: '번호', width: '10%' },
  { key: 'title', label: '제목', rowHeader: true },
  { key: 'dept', label: '담당부서', width: '20%' },
  { key: 'date', label: '등록일', width: '18%' },
];

const rows = [
  { no: 128, title: '2027년 주거급여 신청 안내', dept: '주거복지과', date: '2026-12-01' },
  { no: 127, title: '고령자 돌봄 서비스 확대 시행', dept: '노인복지과', date: '2026-11-28' },
  { no: 126, title: '청년 월세 지원 대상자 발표', dept: '청년정책과', date: '2026-11-20' },
];
</script>

<template>
  <div class="preview-root">
    <Table
      caption="공지사항 목록 — 번호, 제목, 담당부서, 등록일"
      :columns="columns"
      :rows="rows"
      row-key="no"
    />
  </div>
</template>
