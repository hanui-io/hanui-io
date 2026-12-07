<script setup lang="ts">
/**
 * chip 균등 배치 — KRDS `.chip-wrap`. 한 줄을 똑같이 나눠 갖는다.
 *
 * **라디오 칩에만 쓴다.** `.chip-wrap`의 자식 규칙은 KRDS SCSS에서 전부
 * `.radio`를 가리킨다(_form_check.scss:22-34) — 칩을 `width: 100%`로 늘리고
 * 좌우 여백을 지우고, 고르지 않은 항목의 체크 표시를 감춘다. 체크박스 칩에
 * 씌우면 `justify-content: space-between`만 걸려 칩이 제 너비로 흩어진다.
 *
 * 선택지가 대등해서 **칸 크기로 우열을 말하지 않아야 할 때** 쓴다 —
 * 기간·등급처럼.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/check-area.css';
import '@hanui/vue/styles/radio.css';

import { ref } from 'vue';
import { CheckArea, Radio } from '@hanui/vue';

const grade = ref('b');
</script>

<template>
  <div class="preview-root">
    <CheckArea legend="신청 등급" name="grade" chip-wrap>
      <Radio v-model="grade" value="a" label="1등급" chip />
      <Radio v-model="grade" value="b" label="2등급" chip />
      <Radio v-model="grade" value="c" label="3등급" chip />
      <Radio v-model="grade" value="d" label="4등급" chip />
    </CheckArea>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
}
</style>
