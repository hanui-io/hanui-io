<script setup lang="ts">
/**
 * 내용 삭제(`clearable`)·비밀번호 보기(`passwordToggle`) 버튼.
 *
 * **반드시 FormField 안에서 쓴다.** 이 버튼들은 입력칸의 형제로 그려지고,
 * 오른쪽 끝에 겹쳐 놓는 위치 스타일은 FormField가 만드는
 * `.form-conts.btn-ico-wrap`에 걸려 있다. 바깥 틀 없이 쓰면 버튼이 입력칸
 * **아래로 떨어진다** — 깨져 보이지만 KRDS CSS가 원래 그렇게 되어 있다.
 *
 * 삭제 버튼은 값이 있을 때만 나타난다. 누르면 값을 비우고 `clear`를 쏜 뒤
 * **입력칸으로 초점을 되돌린다** — 초점을 버튼에 남기면 사라진 버튼 자리에
 * 초점이 떠서 키보드 사용자가 길을 잃는다.
 *
 * 두 버튼의 이름은 `.sr-only` 글자로 들어간다(아이콘만으로는 뜻이 없다).
 * 비밀번호 버튼은 `aria-pressed`로 지금 보이는 상태인지 함께 알린다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/form-field.css';
import '@hanui/vue/styles/input.css';

import { ref } from 'vue';
import { FormField, Input } from '@hanui/vue';

const keyword = ref('고령자 주거급여');
const password = ref('hanui1234');
</script>

<template>
  <div class="preview-root stack">
    <FormField label="검색어">
      <Input v-model="keyword" type="search" clearable />
    </FormField>

    <FormField label="비밀번호" hint="영문·숫자를 섞어 8자 이상.">
      <Input v-model="password" type="password" clearable password-toggle />
    </FormField>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
}
</style>
