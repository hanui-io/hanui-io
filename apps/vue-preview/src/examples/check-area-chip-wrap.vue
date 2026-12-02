<script setup lang="ts">
/** chip 가로 배치 — KRDS `.chip-wrap`. chip을 가로로 늘어놓는다. */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/check-area.css';

import { ref } from 'vue';
import { CheckArea, Checkbox } from '@hanui/vue';

const tags = ref<string[]>(['public']);
</script>

<template>
  <div class="preview-root">
    <CheckArea legend="관심 분야" chip-wrap>
      <Checkbox v-model="tags" value="public" label="공공" chip />
      <Checkbox v-model="tags" value="edu" label="교육" chip />
      <Checkbox v-model="tags" value="welfare" label="복지" chip />
      <Checkbox v-model="tags" value="culture" label="문화" chip />
    </CheckArea>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
}
</style>
