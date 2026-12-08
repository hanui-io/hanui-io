<script setup lang="ts">
/**
 * Checkbox 미리보기 — 문서의 `/components/checkbox` 개요에 들어간다.
 *
 * v-model 두 가지를 한 화면에 둔다. 체크박스에서 제일 자주 틀리는 것이
 * **"하나만 쓸 때와 여러 개 쓸 때 v-model이 다르다"**는 점이라서다.
 *
 *   boolean — 단일. 동의 여부처럼 켜고 끄는 것
 *   배열    — 여러 개 중 고르기. `value`가 배열에 들어가고 빠진다
 *
 * 여러 개를 고르는 묶음은 **CheckArea로 감싼다.** 손으로 `<fieldset>`을 짜지
 * 않는다 — 배치(`.krds-check-area`)와 그룹 이름을 한 군데서 맡기 위해서다.
 * 그룹 이름(`legend`)은 KRDS reset이 모든 `<legend>`를 감추므로 **화면에는
 * 안 보이고 화면낭독기만 듣는다**(직접 재서 확인: 1×1, clip).
 *
 * 고른 값을 아래에 글로 찍는다. 체크 표시만 보여주면 배열 쪽이 실제로 무엇을
 * 담고 있는지 보이지 않는다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/checkbox.css';
import '@hanui/vue/styles/check-area.css';

import { ref } from 'vue';
import { Checkbox, CheckArea } from '@hanui/vue';

const agreed = ref(false);
const picked = ref<string[]>(['sms']);
</script>

<template>
  <div class="preview-root stack">
    <Checkbox v-model="agreed" label="개인정보 수집·이용에 동의합니다." />

    <CheckArea legend="받을 알림" column>
      <Checkbox v-model="picked" value="sms" label="문자" />
      <Checkbox v-model="picked" value="email" label="이메일" />
      <Checkbox v-model="picked" value="push" label="앱 푸시" />
    </CheckArea>

    <p class="state">
      동의 <b>{{ agreed ? '예' : '아니오' }}</b> · 알림
      <b>{{ picked.length ? picked.join(', ') : '없음' }}</b>
    </p>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
}
.state {
  margin: 0;
  font-size: 1.5rem;
  /* 색을 따로 정하지 않는다. `--krds-color-light-*`는 **팔레트** 토큰이라
     고대비 모드에서 바뀌지 않는다(base.css에서 확인). 글자색은 body가
     모드별로 정해 주므로 물려받는 것이 맞다. */
}
</style>
