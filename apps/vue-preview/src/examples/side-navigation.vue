<script setup lang="ts">
/**
 * SideNavigation 미리보기 — 문서의 `/components/side-navigation` 개요에 들어간다.
 *
 * `selected`를 가진 가지는 **펼친 채로 시작한다**(`containsSelected`). 지금 보고
 * 있는 페이지가 접힌 메뉴 안에 숨어 있으면 어디에 있는지 알 수 없다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/side-navigation.css';

import { SideNavigation } from '@hanui/vue';
import type { SideNavNode } from '@hanui/vue';

const items: SideNavNode[] = [
  // 하위가 없으면 그대로 링크다
  { label: '기관장 인사말', href: '/about/greeting' },
  {
    label: '조직 안내',
    children: [
      { label: '조직도', href: '/about/org' },
      // selected: 현재 페이지. .selected + aria-current="page"가 붙고
      // 이 항목을 품은 '조직 안내'가 펼쳐진 채로 시작한다
      { label: '부서 안내', href: '/about/departments', selected: true },
      { label: '직원 검색', href: '/about/staff' },
    ],
  },
  {
    label: '찾아오시는 길',
    children: [
      { label: '주소와 약도', href: '/about/directions' },
      { label: '대중교통', href: '/about/transit' },
    ],
  },
];
</script>

<template>
  <div class="preview-root">
    <!-- title은 보통 1depth 메뉴명이다. nav 랜드마크의 이름이 되므로
         (aria-labelledby) 빠뜨리면 "이름 없는 내비게이션"이 된다. -->
    <SideNavigation title="기관 소개" :items="items" />
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px;
  /* 실제 페이지에서는 2단 배치의 왼쪽 칸이다. 폭을 주지 않으면 iframe 전체로
     늘어나 실제보다 넓게 보인다. */
  max-width: 280px;
}
</style>
