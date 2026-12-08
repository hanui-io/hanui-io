<script setup lang="ts">
/**
 * `variant="full"` — 한 줄에 한 장.
 *
 * KRDS `.type-full`이다. 카드가 넓어지므로 **설명이 긴 목록**에 쓴다. 격자(`card`)는
 * 설명을 3줄에서 자르는데, 자르는 자리가 열 수에 따라 달라져 같은 글이 화면
 * 크기마다 다르게 보인다. 공고문처럼 앞부분을 읽혀야 하는 목록은 이쪽이다.
 *
 * 여기서는 `thumbRatio="16 / 5"`로 썸네일을 납작하게 눌렀다. 한 줄 카드는 폭이
 * 그대로 본문 너비라, 기본 비율(16:9)이면 사진 한 장이 화면을 거의 다 차지한다.
 * 사진을 아예 안 쓰는 목록이라면 비율을 줄여 빈 칸을 얇게 남긴다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/structured-list.css';

import { CardList, type CardListItem } from '@hanui/vue';

/** 미리보기용 가짜 배너. 실제로는 업로드한 이미지 주소를 넣는다 */
const banner = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 200"><rect width="640" height="200" fill="hsl(210 42% 88%)"/><path d="M0 200 220 96l124 62 108-46 188 88z" fill="hsl(210 38% 72%)"/></svg>'
)}`;

const items: CardListItem[] = [
  {
    title: '개인정보 처리방침 개정 안내',
    href: '#none',
    thumbSrc: banner,
    badge: '공지',
    badgeColor: 'primary',
    text: '위탁 업체 변경에 따라 개인정보 처리방침 제7조(처리의 위탁)를 개정합니다. 개정 내용은 2027-01-01부터 적용되며, 이의가 있으신 분은 2026-12-26까지 의견을 제출해 주시기 바랍니다.',
    meta: [{ key: '시행일', value: '2027-01-01' }],
  },
  {
    // 사진이 없는 카드. 빈 썸네일 자리가 그대로 남는다 — 위 카드와 같은 높이로
    // 맞추려는 것이다. 사진을 아예 안 쓰는 목록이라면 `thumbRatio`를 더 낮춰
    // 빈 칸을 얇게 남긴다 — 아예 없애는 설정은 없다.
    title: '누리집 정기 점검에 따른 서비스 일시 중단',
    href: '#none',
    text: '12월 14일(일) 02:00~06:00 사이 서버 점검으로 민원 신청과 증명서 발급이 중단됩니다. 점검 시간은 작업 진행에 따라 단축될 수 있습니다.',
    meta: [{ key: '중단 시간', value: '2026-12-14 02:00 ~ 06:00' }],
  },
];
</script>

<template>
  <div class="preview-root">
    <CardList
      :items="items"
      variant="full"
      thumb-ratio="16 / 5"
      label="공지사항"
    />
  </div>
</template>
