<script setup lang="ts">
/**
 * Textarea 미리보기 — 문서의 `/components/textarea` 개요에 들어간다.
 *
 * `maxlength`를 주면 KRDS 글자수 표시(`.textarea-count`)가 함께 나온다.
 * 그 표시의 id가 `aria-describedby`에 들어가므로, 화면낭독기는 입력칸에
 * 들어갈 때 "12/200"을 같이 읽는다 — **눈으로만 세는 표시가 아니다.**
 *
 * **높이에 `rows`는 듣지 않는다.** KRDS CSS가 14.4rem으로 고정한다.
 *
 * 글자수는 `Array.from`으로 센다 — 이모지처럼 UTF-16으로 두 칸을 차지하는
 * 글자를 한 자로 세기 위해서다. 다만 브라우저의 `maxlength`는 UTF-16으로
 * 세므로 둘이 어긋날 수 있다(아래 본문의 국기 이모지로 확인할 수 있다).
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/textarea.css';

import { ref } from 'vue';
import { Textarea } from '@hanui/vue';

const body = ref('이모지도 한 자로 셉니다 🇰🇷');
</script>

<template>
  <div class="preview-root">
    <Textarea
      v-model="body"
      aria-label="문의 내용"
      placeholder="문의하실 내용을 적어주세요."
      :maxlength="200"
    />
  </div>
</template>
