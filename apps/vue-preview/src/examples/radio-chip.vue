<script setup lang="ts">
/**
 * 버튼처럼 생긴 라디오 (`chip`).
 *
 * 체크박스 칩과 마크업이 같고 `type`만 다르다. 선택지가 짧고 서로 견주기 쉬울 때
 * 쓴다 — 기간·등급처럼 한 줄에 늘어놓아도 뜻이 통하는 것들이다.
 *
 * 칩에서도 그룹을 묶는 `name`은 그대로 필요하다. 모양이 바뀌었을 뿐 라디오다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/radio.css';
import '@hanui/vue/styles/check-area.css';

import { ref } from 'vue';
import { Radio, CheckArea } from '@hanui/vue';

const period = ref('1m');
</script>

<template>
  <div class="preview-root">
    <CheckArea legend="조회 기간" name="period" chip-wrap>
      <Radio v-model="period" value="1w" label="1주" chip />
      <Radio v-model="period" value="1m" label="1개월" chip />
      <Radio v-model="period" value="3m" label="3개월" chip />
      <Radio v-model="period" value="1y" label="1년" chip />
    </CheckArea>
  </div>
</template>
