<script setup lang="ts">
/**
 * 입력창 안 스피너 — `.form-spinner`로 감싸 Input과 겹친다 (KRDS 구조).
 *
 * Spinner가 주는 것은 원 하나뿐이다. 입력창 안에 넣는 배치는 `.form-spinner`가
 * 맡고 그 클래스는 `_input.scss`에 있으므로 **input CSS를 따로 싣는다.**
 * `spinner.css`만 싣으면 원이 입력창 밖 아래에 떨어진다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/spinner.css';
import '@hanui/vue/styles/input.css';
import '@hanui/vue/styles/form-field.css';

import { Spinner, Input, FormField } from '@hanui/vue';
</script>

<template>
  <div class="preview-root">
    <FormField label="사업자등록번호" id="biz-no">
      <div class="form-spinner">
        <Input id="biz-no" model-value="123-45-67890" readonly />
        <!-- 무엇을 기다리는지 적는다. "로딩 중"만으로는 어느 칸인지 모른다 -->
        <Spinner label="사업자등록번호 확인 중" />
      </div>
    </FormField>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
}
</style>
