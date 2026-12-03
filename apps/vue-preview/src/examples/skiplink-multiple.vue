<script setup lang="ts">
/**
 * 건너뛰기 링크 여러 개 — `links`로 도착지를 늘린다.
 *
 * 순서가 중요하다. Tab을 누르는 순서대로 나오므로 **가장 많이 쓰는 것을 먼저**
 * 둔다. 본문 → 주메뉴 → 검색 순이 흔하다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/skiplink.css';

import { SkipLink } from '@hanui/vue';

const links = [
  { target: 'main-content', label: '본문 바로가기' },
  { target: 'gnb', label: '주메뉴 바로가기' },
  { target: 'search', label: '검색 바로가기' },
];
</script>

<template>
  <div class="preview-root">
    <SkipLink :links="links" />

    <p class="hint">
      이 틀 안을 누른 뒤 <kbd>Tab</kbd>을 세 번 누르면 세 링크가 차례로
      나타납니다.
    </p>

    <nav id="gnb" aria-label="예시 주메뉴" class="fake">주메뉴</nav>
    <!-- 검색은 초점을 받을 수 있는 요소다. 그런 대상에는 tabindex를
         붙이지 않는다 — SkipLink가 `matches(FOCUSABLE)`로 구분한다. -->
    <div class="fake">
      <label for="search">검색</label>
      <input id="search" type="search" />
    </div>
    <main id="main-content" class="fake">본문</main>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
}
.hint {
  margin: 0 0 16px;
  font: 1.4rem/1.6 system-ui, sans-serif;
  color: #4b4b4b;
}
.hint kbd {
  padding: 1px 5px;
  border: 1px solid #c1c1c1;
  border-radius: 3px;
  font: inherit;
  background: #f5f5f5;
}
.fake {
  padding: 12px 16px;
  border: 1px dashed #c1c1c1;
  font: 1.4rem/1.6 system-ui, sans-serif;
}
.fake + .fake {
  margin-top: 8px;
}
.fake:focus {
  outline: 2px solid #256ef4;
  outline-offset: 2px;
}
</style>
