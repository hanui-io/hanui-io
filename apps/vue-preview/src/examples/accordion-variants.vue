<script setup lang="ts">
/**
 * 모양과 펼침 방식 — `variant`와 `multiple`.
 *
 * - `variant="line"`은 KRDS `accordion_line.html`의 `.type-line`이다.
 * - `multiple`은 KRDS `data-type="multiOpen"`에 해당한다.
 *
 * 긴 내용을 일부러 넣었다. KRDS 원본은 펼친 상태를 `max-height: 100vh`로 두고
 * `overflow: hidden`을 그대로 둬서 **화면보다 긴 내용이 잘렸다**
 * (375×667 실측: 3102px 중 2435px이 안 보였다). `_hanui-fixes.scss` 11번이
 * grid로 바꿔 내용 길이와 무관하게 다 보이게 한다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/accordion.css';

import { ref } from 'vue';
import { Accordion } from '@hanui/vue';

const line = ref<string | null>(null);
const many = ref<string[]>(['a', 'b']);

const lineItems = [
  { title: '개인정보 수집 항목', value: 'a' },
  { title: '보유 기간', value: 'b' },
  { title: '열람·정정 요구', value: 'c' },
];
</script>

<template>
  <div class="preview-root">
    <p class="caption">variant="line" — 선형. 상자 없이 구분선만 둔다</p>
    <Accordion v-model="line" :items="lineItems" variant="line">
      <template #panel-0><p>성명, 생년월일, 연락처를 받습니다.</p></template>
      <template #panel-1><p>목적 달성 후 지체 없이 파기합니다.</p></template>
      <template #panel-2
        ><p>언제든 열람·정정을 요구할 수 있습니다.</p></template
      >
    </Accordion>

    <p class="caption">multiple — 여러 항목을 동시에 펼친다</p>
    <Accordion v-model="many" :items="lineItems" multiple>
      <template #panel-0>
        <p>성명, 생년월일, 연락처를 받습니다.</p>
        <p v-for="n in 12" :key="n">
          {{ n }}. 내용이 길어도 잘리지 않습니다. 원본은 화면 높이에서
          잘렸습니다.
        </p>
      </template>
      <template #panel-1><p>목적 달성 후 지체 없이 파기합니다.</p></template>
      <template #panel-2
        ><p>언제든 열람·정정을 요구할 수 있습니다.</p></template
      >
    </Accordion>
  </div>
</template>

<style scoped>
/* 미리보기용 설명. KRDS 컴포넌트의 일부가 아니다 */
.caption {
  margin: 0 0 8px;
  font-size: 13px;
  color: #6d7882;
}
.caption:not(:first-child) {
  margin-top: 32px;
}
</style>
