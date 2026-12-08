<script setup lang="ts">
/**
 * Modal 미리보기 — 문서의 `/components/modal` 개요에 들어간다.
 *
 * `teleport`를 **끈다**(`:teleport="false"`). 기본값은 `body`인데, 이 미리보기 틀은
 * 높이를 `#app`의 크기로 재서 바깥 문서에 알린다 — body로 옮겨 버리면 모달이
 * 측정 대상 밖에 놓여 **iframe이 접힌다.** 실제 앱에서는 기본값을 그대로 둔다.
 *
 * 닫기 버튼의 이름은 `.sr-only` 글자다. ✕ 아이콘에는 `aria-hidden`이 붙는다 —
 * 모양만으로는 뜻이 전해지지 않는다.
 *
 * Esc로 닫힌다. KRDS 원본 JS는 Esc 리스너를 `{ once: true }`로 걸어 **다른 키를
 * 먼저 누르면 Esc가 듣지 않았는데**, 여기서는 늘 듣는다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/modal.css';
import '@hanui/vue/styles/button.css';

import { ref } from 'vue';
import { Modal } from '@hanui/vue';

const open = ref(false);
</script>

<template>
  <div class="preview-root">
    <button type="button" class="krds-btn medium primary" @click="open = true">
      신청 취소하기
    </button>

    <Modal v-model:open="open" title="신청을 취소할까요?" :teleport="false">
      <p>
        취소하면 지금까지 적은 내용이 모두 사라집니다. 임시저장한 것도 함께
        지워집니다.
      </p>

      <template #footer="{ close }">
        <button type="button" class="krds-btn medium secondary" @click="close">
          돌아가기
        </button>
        <button type="button" class="krds-btn medium primary" @click="close">
          취소하기
        </button>
      </template>
    </Modal>
  </div>
</template>

<style scoped>
.preview-root {
  /* 모달이 틀 안에 머무르도록 자리를 만든다(teleport를 껐기 때문이다) */
  min-height: 32rem;
}
</style>
