<script setup lang="ts">
/**
 * CheckArea 개요 — 체크박스 여럿을 묶는다. **배치는 가로가 기본이다.**
 *
 * 기본을 먼저 보여준다. 전에는 이 미리보기도, 문서의 모든 예제도 `column`을
 * 넘겨서 "항상 지정해야 하는 옵션"처럼 보였다. KRDS는 `.krds-check-area`가
 * `display: flex`(가로)이고 `.chk-column`이 세로를 덧붙이는 수정자다.
 *
 * `check-area.css` 하나면 된다. CheckArea와 Checkbox·Radio가 같은 KRDS
 * partial(`_form_check.scss`, `_form_chip.scss`)을 쓰기 때문이다
 * (`packages/vue/src/styles/component-map.mjs`).
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/check-area.css';

import { ref } from 'vue';
import { CheckArea, Checkbox } from '@hanui/vue';

const picked = ref<string[]>(['notice']);
</script>

<template>
  <div class="preview-root">
    <CheckArea legend="받을 알림">
      <Checkbox v-model="picked" value="notice" label="공지사항" />
      <Checkbox v-model="picked" value="comment" label="댓글 알림" />
    </CheckArea>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
}
</style>
