<script setup lang="ts">
/**
 * 이름을 화면에서 숨기기 — `legend-hidden`.
 *
 * **화면에는 안 보이지만 화면낭독기에는 읽힌다.** 보이는 것과 읽히는 것이
 * 다르다는 점이 요점이라, 미리보기만으로는 반쪽이다. 문서의 설명과 같이 본다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/check-area.css';

import { ref } from 'vue';
import { CheckArea, Radio } from '@hanui/vue';

const sort = ref('new');
</script>

<template>
  <div class="preview-root">
    <CheckArea name="sort" legend="정렬 기준" legend-hidden>
      <Radio v-model="sort" value="new" label="최신순" chip />
      <Radio v-model="sort" value="view" label="조회순" chip />
    </CheckArea>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
}
</style>
