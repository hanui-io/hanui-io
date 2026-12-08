<script setup lang="ts">
/**
 * 아이콘 전용 버튼.
 *
 * `icon`을 주면 글자 없이 아이콘만 남는다. 그래서 **`label`이 필수다** —
 * `sr-only`로 렌더되어 화면낭독기에 읽힌다. 빼면 "버튼"이라고만 읽혀 무엇을
 * 하는 버튼인지 알 수 없다(WCAG 4.1.2). 빠뜨리면 개발 모드에서 경고가 뜬다.
 *
 * 아이콘 자체는 KRDS 클래스로 넣는다(`svg-icon ico-*`). 이 컴포넌트가 아이콘을
 * 고르지 않는 이유는 아이콘 세트가 KRDS 쪽 자산이기 때문이다.
 *
 * **이름을 지어내면 안 된다.** 처음에 `ico-search`라고 적었더니 까만 네모가
 * 나왔다 — 그런 클래스는 없고, 검색은 `ico-sch`다. 쓸 수 있는 이름은
 * `base.css`에서 `.ico-`로 찾으면 다 나온다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/button.css';

import { Button } from '@hanui/vue';
</script>

<template>
  <div class="preview-root row">
    <Button icon label="통합검색">
      <i class="svg-icon ico-sch" aria-hidden="true"></i>
    </Button>
    <Button icon border label="인쇄">
      <i class="svg-icon ico-print" aria-hidden="true"></i>
    </Button>
    <Button icon border label="공유">
      <i class="svg-icon ico-share" aria-hidden="true"></i>
    </Button>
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
