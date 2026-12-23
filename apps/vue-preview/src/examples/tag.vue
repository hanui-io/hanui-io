<script setup lang="ts">
/**
 * 지울 수 있는 태그 — 검색 조건을 늘어놓는 자리.
 *
 * 삭제 버튼 이름이 `서울 삭제`처럼 태그 이름을 달고 나온다. 원본은 전부 '삭제'라
 * 화면낭독기로는 어느 태그를 지우는지 알 수 없었다. 지운 뒤 초점도 다음 태그로
 * 옮긴다 — 원본대로면 `<body>`로 떨어져 처음부터 Tab을 다시 눌러야 한다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/tag.css';

import { ref } from 'vue';
import { Tag, type TagItem } from '@hanui/vue';

const items = ref<TagItem[]>([
  { label: '서울', value: 'seoul' },
  { label: '경기', value: 'gyeonggi' },
  { label: '인천', value: 'incheon' },
  { label: '부산', value: 'busan' },
]);

const onDelete = (_item: TagItem, index: number) => {
  items.value.splice(index, 1);
};

const reset = () => {
  items.value = [
    { label: '서울', value: 'seoul' },
    { label: '경기', value: 'gyeonggi' },
    { label: '인천', value: 'incheon' },
    { label: '부산', value: 'busan' },
  ];
};
</script>

<template>
  <div class="preview-root">
    <Tag :items="items" deletable label="선택한 지역" @delete="onDelete" />
    <p>
      <button type="button" @click="reset">되돌리기</button>
    </p>
  </div>
</template>
