<script setup lang="ts">
/**
 * 세로로 쌓기 — `column`(KRDS `.chk-column`).
 *
 * **바꿀 때만 넘기는 옵션이다.** 선택지 글이 길거나 많아 한 줄에 들어가지 않으면
 * 가로 배치가 줄바꿈되며 어느 설명이 어느 선택지에 붙는지 흐려진다. 그럴 때 쌓는다.
 * 짧은 선택지 두세 개는 기본(가로)이 KRDS 예제의 모양이다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/check-area.css';

import { ref } from 'vue';
import { CheckArea, Radio } from '@hanui/vue';

const method = ref('parcel');
</script>

<template>
  <div class="preview-root">
    <CheckArea name="delivery" legend="수령 방법" column>
      <Radio v-model="method" value="parcel" label="택배로 받기 (3일 이내, 무료)" />
      <Radio v-model="method" value="visit" label="방문 수령 (평일 09:00~18:00)" />
      <Radio v-model="method" value="quick" label="퀵서비스 (당일, 요금 별도 부과)" />
    </CheckArea>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
}
</style>
