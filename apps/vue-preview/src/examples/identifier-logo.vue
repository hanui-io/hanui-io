<script setup lang="ts">
/**
 * 기관 로고를 넣은 Identifier.
 *
 * `logoSrc`를 주면 KRDS 기본 로고(배경 이미지)를 끄고 `<img>`로 바꾼다.
 * 대체 텍스트는 `logoText`가 된다 — **기관명을 적는다.** "로고"라고 적으면
 * 화면낭독기 사용자는 어느 기관인지 알 수 없다.
 *
 * 미리보기라 외부 주소 대신 data URI를 쓴다. 실제로는 기관 로고 파일 경로다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/identifier.css';

import { Identifier } from '@hanui/vue';

const logo =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="24" viewBox="0 0 120 24">
       <rect width="120" height="24" rx="4" fill="#0b57d0"/>
       <text x="60" y="16" font-family="sans-serif" font-size="11" fill="#fff" text-anchor="middle">○○광역시</text>
     </svg>`
  );
</script>

<template>
  <div class="preview-root">
    <Identifier
      text="이 누리집은 ○○광역시 공식 누리집입니다."
      logo-text="○○광역시"
      :logo-src="logo"
    />
  </div>
</template>
