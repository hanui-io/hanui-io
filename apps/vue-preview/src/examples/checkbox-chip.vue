<script setup lang="ts">
/**
 * 버튼처럼 생긴 체크박스 (`chip`).
 *
 * 마크업이 통째로 다르다 — `.krds-form-check`가 아니라 `.krds-form-chip`이고
 * 레이블이 곧 버튼 면이 된다(`.krds-form-chip-outline`). 그래서 **`size`와
 * `description`은 칩에서 렌더되지 않는다** (개발 모드에서 경고가 뜬다).
 *
 * 생긴 것만 버튼이지 **여전히 체크박스**다. 탭으로 하나씩 이동하고 스페이스로
 * 켜고 끈다 — 버튼으로 바꿔 만들면 이 동작을 잃는다.
 *
 * **`chipWrap`은 쓰지 않는다.** `.chip-wrap`의 자식 규칙은 KRDS SCSS에서 전부
 * `.radio`를 가리킨다(_form_check.scss:22-34) — 칸을 똑같이 나눠 갖는 **라디오
 * 칩 전용 틀**이다. 체크박스에 씌우면 `justify-content: space-between`만 걸려
 * 칩이 제 너비 그대로 흩어진다. 체크박스 칩은 기본 틀(`.krds-check-area`)이 맞다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/checkbox.css';
import '@hanui/vue/styles/check-area.css';

import { ref } from 'vue';
import { Checkbox, CheckArea } from '@hanui/vue';

const topics = ref<string[]>(['welfare']);
</script>

<template>
  <div class="preview-root">
    <CheckArea legend="관심 분야">
      <Checkbox v-model="topics" value="welfare" label="복지" chip />
      <Checkbox v-model="topics" value="housing" label="주거" chip />
      <Checkbox v-model="topics" value="job" label="일자리" chip />
      <Checkbox v-model="topics" value="edu" label="교육" chip />
      <Checkbox v-model="topics" value="health" label="건강" chip disabled />
    </CheckArea>
  </div>
</template>
