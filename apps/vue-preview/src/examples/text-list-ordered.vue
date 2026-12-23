<script setup lang="ts">
/**
 * 번호 목록 — 번호를 **데이터에서 자동으로 매긴다.**
 *
 * KRDS 원본은 `<span class="num">1. </span>`을 손으로 적는다. 전역 reset이
 * `list-style: none`이라 브라우저가 번호를 매기지 않으므로, 글자를 빠뜨리면
 * 번호가 아예 안 보인다. 항목을 중간에 끼우면 뒤 번호를 전부 고쳐야 했다.
 *
 * 단계별로 `1.` → `a.` → `①`, 원본 예제가 쓰는 순서 그대로다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/text-list.css';

import { ref } from 'vue';
import { TextList, type TextListItem } from '@hanui/vue';

const items = ref<TextListItem[]>([
  {
    text: '유의 사항을 확인합니다',
    items: [
      { text: '신청 기간을 확인하세요', items: [{ text: '마감일 18시' }] },
      { text: '중복 신청은 할 수 없습니다' },
    ],
  },
  { text: '신청서를 작성합니다' },
  { text: '접수 결과를 확인합니다' },
]);

const insert = () => {
  items.value.splice(1, 0, { text: '수수료를 납부합니다' });
};
</script>

<template>
  <div class="preview-root">
    <TextList :items="items" marker="ordered" />
    <p>
      <button type="button" @click="insert">2번 자리에 항목 끼우기</button>
    </p>
  </div>
</template>
