<script setup lang="ts">
/**
 * 크기 셋과 링크 태그.
 *
 * KRDS는 `.small`·`.medium`·`.large`로 가른다. 링크 태그(`tag_link.html`)는
 * `<a class="krds-btn-tag link">`이고 삭제 버튼이 붙지 않는다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/tag.css';

import { Tag } from '@hanui/vue';

const 지역 = [
  { label: '서울', value: 'seoul' },
  { label: '경기', value: 'gyeonggi' },
];
const 분류 = [
  { label: '복지', href: '#welfare' },
  { label: '교육', href: '#education' },
  { label: '주택', href: '#housing' },
];
</script>

<template>
  <div class="preview-root">
    <Tag :items="지역" size="large" deletable />
    <Tag :items="지역" size="medium" deletable />
    <Tag :items="지역" size="small" deletable />
    <Tag :items="분류" label="분류" />
  </div>
</template>
