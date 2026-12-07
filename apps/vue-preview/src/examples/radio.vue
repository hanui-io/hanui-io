<script setup lang="ts">
/**
 * Radio 미리보기 — 문서의 `/components/radio` 개요에 들어간다.
 *
 * **`name`이 라디오 그룹을 묶는 유일한 수단이다.** 같은 `name`을 쓴 것끼리만
 * 하나로 묶여서, 방향키가 그룹 안에서만 돌고 하나만 선택된다. 빠뜨리면
 * 개발 모드에서 경고가 뜨고, 실제로는 항목마다 따로 선택돼 버린다.
 *
 * 그래서 **CheckArea에 `name`을 한 번만 적는다.** 항목마다 같은 문자열을
 * 되풀이하다 하나만 틀리면 그 항목이 그룹에서 떨어져 나가는데, 화면으로는
 * 잘 보이지 않는 종류의 결함이다.
 *
 * `description`으로 항목 아래 한 줄을 붙일 수 있다 — 선택지가 서로 무엇이
 * 다른지 설명이 필요할 때 쓴다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/radio.css';
import '@hanui/vue/styles/check-area.css';

import { ref } from 'vue';
import { Radio, CheckArea } from '@hanui/vue';

const method = ref('online');
</script>

<template>
  <div class="preview-root">
    <CheckArea legend="신청 방법" name="apply-method" column>
      <Radio
        v-model="method"
        value="online"
        label="온라인 신청"
        description="공동인증서로 본인확인을 거칩니다. 처리까지 3일."
      />
      <Radio
        v-model="method"
        value="visit"
        label="방문 신청"
        description="주민센터에 신분증을 가지고 오세요. 당일 처리."
      />
      <Radio
        v-model="method"
        value="mail"
        label="우편 신청"
        description="접수 마감일이 지나 지금은 고를 수 없습니다."
        disabled
      />
    </CheckArea>

    <p class="state">
      고른 값 <b>{{ method }}</b>
    </p>
  </div>
</template>

<style scoped>
.state {
  margin: 2.4rem 0 0;
  font-size: 1.5rem;
}
</style>
