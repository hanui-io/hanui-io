<script setup lang="ts">
/**
 * Pagination 미리보기 — 문서의 `/components/pagination` 개요에 들어간다.
 *
 * `v-model`을 쓰면 **버튼**으로 그린다. 페이지를 자바스크립트로 갈아끼우는
 * 목록(검색 결과처럼 주소를 바꾸지 않는 것)에 맞다.
 *
 * 지금 페이지는 KRDS 원본대로 `.sr-only` "현재페이지" 글자로 알린다 —
 * **색과 굵기만으로는 전해지지 않기 때문이다**(WCAG 1.4.1).
 *
 * 첫 쪽·끝 쪽에서는 이전·다음이 사라진다(KRDS 규칙). 그때 **사라진 버튼에
 * 초점이 남지 않도록** 컴포넌트가 초점을 옮긴다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/pagination.css';

import { ref } from 'vue';
import { Pagination } from '@hanui/vue';

const page = ref(4);
</script>

<template>
  <div class="preview-root">
    <Pagination v-model="page" :total-pages="12" />
    <p class="state">
      지금 <b>{{ page }}</b>쪽
    </p>
  </div>
</template>

<style scoped>
.state {
  margin: 1.6rem 0 0;
  text-align: center;
  font-size: 1.5rem;
}
</style>
