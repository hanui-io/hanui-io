<script setup lang="ts">
/**
 * 크기 다섯 가지.
 *
 * `xsmall`부터 `xlarge`까지다. 한 화면에서 **크기를 섞지 않는다** — 크기는
 * 중요도가 아니라 그 자리의 밀도에 맞춘다. 표 안이면 작게, 본문 아래 주요
 * 동작이면 크게.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/button.css';

import { Button } from '@hanui/vue';
</script>

<template>
  <div class="preview-root row">
    <Button size="xsmall">xsmall</Button>
    <Button size="small">small</Button>
    <Button size="medium">medium</Button>
    <Button size="large">large</Button>
    <Button size="xlarge">xlarge</Button>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.8rem;
}
</style>
