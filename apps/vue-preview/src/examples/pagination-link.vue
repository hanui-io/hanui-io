<script setup lang="ts">
/**
 * 주소가 바뀌는 목록 (`getHref`).
 *
 * `getHref`를 주면 각 쪽이 **진짜 `<a href>`**가 된다. 게시판처럼 쪽마다 주소가
 * 따로 있는 목록에 맞다 — 새 탭으로 열기, 북마크, 검색엔진 수집이 다 된다.
 * `v-model`로 만든 버튼으로는 그중 아무것도 안 된다.
 *
 * `siblingCount`는 지금 쪽 **양옆에 몇 개**를 보일지다. 기본 2.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/pagination.css';

import { Pagination } from '@hanui/vue';
</script>

<template>
  <div class="preview-root">
    <Pagination
      :model-value="7"
      :total-pages="20"
      :sibling-count="1"
      :get-href="(p: number) => `?page=${p}`"
    />
  </div>
</template>
