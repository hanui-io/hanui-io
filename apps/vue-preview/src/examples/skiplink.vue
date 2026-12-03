<script setup lang="ts">
/**
 * SkipLink 미리보기 — 문서의 `/components/skiplink` 개요에 들어간다.
 *
 * **이 미리보기는 처음에 아무것도 보이지 않는다.** 그게 맞는 모양이다 —
 * `#krds-skip-link a:not(:focus)`가 `sr-only`이고, 초점을 받을 때만 나타난다
 * (`_skip_link.scss:30-33`). 그래서 안내 문구를 함께 둔다. 빈 칸만 있으면
 * 미리보기가 깨진 것으로 보인다.
 *
 * 높이를 위해 아래 가짜 본문을 둔다. `#krds-skip-link`는 `position: fixed`라
 * 레이아웃 높이가 0이고, 이것만 있으면 iframe이 여백만큼으로 접힌다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/skiplink.css';

import { SkipLink } from '@hanui/vue';
</script>

<template>
  <div class="preview-root">
    <!-- 페이지에 하나만 둔다. KRDS CSS가 id 선택자(#krds-skip-link)라
         두 개를 두면 둘째부터 스타일이 겹친다. -->
    <SkipLink />

    <p class="hint">
      이 틀 안을 한 번 누른 뒤 <kbd>Tab</kbd>을 누르세요. 위쪽에 검은 띠로
      <strong>본문 바로가기</strong>가 나타납니다.
    </p>

    <!-- 건너뛸 것 — 실제 페이지라면 머리글·주메뉴가 여기 온다 -->
    <nav aria-label="예시 주메뉴" class="fake">
      <a href="#">기관 소개</a> · <a href="#">민원</a> · <a href="#">정보공개</a>
    </nav>

    <!-- 도착지. id가 기본값 `main-content`와 같아야 초점이 옮겨진다 -->
    <main id="main-content" class="fake">
      <h2>본문</h2>
      <p>건너뛰기 링크를 누르면 이 영역이 초점을 받습니다.</p>
    </main>
  </div>
</template>

<style scoped>
/* KRDS가 body를 직접 그린다. 여백은 바깥이 아니라 여기서 준다. */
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
.fake h2 {
  margin: 0 0 4px;
  font-size: 1.5rem;
}
.fake p {
  margin: 0;
}
/* 초점을 받은 main이 테두리로 드러나야 "옮겨졌다"를 눈으로 확인할 수 있다 */
.fake:focus {
  outline: 2px solid #256ef4;
  outline-offset: 2px;
}
</style>
