<script setup lang="ts">
/**
 * InPageNavigation 미리보기 — 본문 구역 목차.
 *
 * **상위에 `.krds-in-page-navigation-type`이 있어야 한다.** 컴포넌트는 안쪽
 * `.krds-in-page-navigation-area`만 그리고, KRDS CSS 규칙이 전부 그 바깥 클래스
 * 아래에 들어 있다. 감싸지 않으면 **글머리 없는 맨 목록**이 나온다 — 빌드도
 * 타입도 통과하므로 화면을 보기 전에는 모른다(2026-12-07에 실제로 그렇게 나왔다).
 *
 * 감싸는 일을 컴포넌트가 하지 않는 이유는, 그 바깥 클래스가 **배치**를 정하기
 * 때문이다. KRDS 원본에서 이 영역은 `position: fixed`로 본문 오른쪽 여백에
 * 붙는다. 어디에 띄울지는 쓰는 쪽 레이아웃의 몫이다.
 *
 * 그래서 이 미리보기는 `position: static`으로 되돌려 놓는다. 고정 배치는 전체
 * 페이지 폭(`--krds-contents-wrap-size`)을 기준으로 오른쪽 여백을 계산하는데,
 * 미리보기 틀에는 그 폭이 없어 화면 밖으로 나간다. 보여줄 것은 배치가 아니라
 * 목차의 생김새다.
 *
 * `title`은 보통 **그 페이지의 제목**을 그대로 적는다. 목차만 떼어 봤을 때 무슨
 * 페이지의 목차인지 알 수 있어야 한다. `caption`은 `nav`의 이름으로 쓰인다
 * (기본 "이 페이지의 구성") — 한 화면에 `nav`가 여럿이면 화면낭독기가 이름으로
 * 구별하므로 비우지 않는다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/in-page-navigation.css';

import { InPageNavigation, type InPageNavItem } from '@hanui/vue';

const items: InPageNavItem[] = [
  { label: '지원 대상', href: '#section_01' },
  { label: '지원 내용', href: '#section_02' },
  { label: '신청 방법', href: '#section_03' },
  { label: '제출 서류', href: '#section_04' },
  { label: '문의처', href: '#section_05' },
];
</script>

<template>
  <div class="preview-root">
    <div class="krds-in-page-navigation-type">
      <InPageNavigation title="청년 월세 특별지원" :items="items" />
    </div>
  </div>
</template>

<style scoped>
/* 미리보기 전용 — 위 주석의 "배치는 쓰는 쪽 몫" 참고 */
.preview-root :deep(.krds-in-page-navigation-area) {
  position: static;
}
</style>
