<script setup lang="ts">
/**
 * FileUpload 미리보기 — 문서의 `/components/file-upload` 개요에 들어간다.
 *
 * 끌어다 놓기도 받는다. **KRDS 원본은 여기까지 못 한다** — 원본 `ui-script.js`의
 * `krds_fileUpload`는 드롭 영역을 "drag 임시"로 표시만 하고 떨어뜨린 파일로는
 * 아무 일도 하지 않는다. 동작은 hanui가 채웠다.
 *
 * 목록에 이미 올라간 항목을 넣어 두면 **올린 뒤의 모습**이 함께 보인다.
 * `status`가 `error`면 KRDS처럼 `is-error`와 안내 문구가 붙는다.
 *
 * 실제 전송은 앱이 한다 — `add` 이벤트를 받아 항목의 `status`를
 * `uploading` → `done`/`error`로 바꾼다. 이 컴포넌트는 서버로 보내지 않는다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/file-upload.css';
import '@hanui/vue/styles/button.css';

import { ref } from 'vue';
import { FileUpload, type FileUploadItem } from '@hanui/vue';

const files = ref<FileUploadItem[]>([
  { id: 'f1', name: '위임장.hwp', size: 17408, status: 'done' },
  { id: 'f2', name: '주민등록등본.pdf', size: 248320, status: 'done' },
  {
    id: 'f3',
    name: '통장사본.bmp',
    size: 4194304,
    status: 'error',
    error: 'bmp는 올릴 수 없습니다. hwp·pdf·jpg·png로 바꿔 주세요.',
  },
]);
</script>

<template>
  <div class="preview-root">
    <FileUpload
      v-model="files"
      title="증빙서류"
      guide-text="hwp, pdf, jpg, png / 한 개 10MB까지 / 최대 5개"
      accept=".hwp,.pdf,.jpg,.png"
      :max-size="10 * 1024 * 1024"
      :max-files="5"
    />
  </div>
</template>
