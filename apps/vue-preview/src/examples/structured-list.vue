<script setup lang="ts">
/**
 * CardList 미리보기 — 카드 격자.
 *
 * `variant="card"`가 기본이다. 1280px 이상에서 3열, 좁아지면 2열 → 1열로 접힌다.
 * 접는 일은 KRDS CSS가 하므로 이쪽에서 열 수를 세지 않는다.
 *
 * **썸네일 자리는 사진이 없어도 남는다.** `thumbSrc`를 비우면 같은 비율의 빈
 * 칸이 들어가, 사진 있는 카드와 없는 카드를 섞어도 높이가 들쭉날쭉해지지 않는다.
 * 비율은 `thumbRatio`로 바꾼다(CSS `aspect-ratio` 값).
 *
 * 썸네일은 `alt=""`로 들어간다. 제목·설명·썸네일이 **한 링크 안**에 있고 그
 * 링크의 이름은 제목이라서다 — 썸네일에 설명을 넣으면 화면낭독기가 같은 내용을
 * 두 번 읽는다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/structured-list.css';

import { CardList, type CardListItem } from '@hanui/vue';

/** 미리보기용 가짜 사진. 실제로는 업로드한 이미지 주소를 넣는다 */
const thumb = (hue: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="hsl(${hue} 42% 88%)"/><circle cx="96" cy="70" r="26" fill="hsl(${hue} 42% 76%)"/><path d="M0 180 110 92l62 52 54-38 94 74z" fill="hsl(${hue} 38% 70%)"/></svg>`
  )}`;

const items: CardListItem[] = [
  {
    title: '2026년 청년 주택 임차보증금 이자지원 신청',
    href: '#none',
    thumbSrc: thumb(210),
    badge: '모집',
    badgeColor: 'primary',
    text: '만 19~39세 무주택 청년에게 임차보증금 대출 이자를 지원합니다. 신청은 온라인으로만 받습니다.',
    meta: [
      { key: '접수 기간', value: '2026-12-01 ~ 2026-12-26' },
      { key: '담당', value: '주택정책과' },
    ],
    tags: ['청년', '주거'],
  },
  {
    title: '시립도서관 겨울 독서교실 참가자 모집',
    href: '#none',
    thumbSrc: thumb(140),
    badge: '모집',
    badgeColor: 'secondary',
    text: '초등학교 3~6학년을 대상으로 4주간 진행합니다. 선정 결과는 개별 문자로 알려드립니다.',
    meta: [{ key: '접수 기간', value: '2026-12-08 ~ 2026-12-19' }],
    tags: ['교육'],
  },
  {
    // 사진이 없는 카드. 빈 썸네일 자리가 남아 옆 카드와 높이가 맞는다
    title: '소상공인 경영안정 자금 지원 결과 공고',
    href: '#none',
    badge: '마감',
    badgeColor: 'gray',
    text: '신청 1,204건 중 876건을 지원 대상으로 선정했습니다. 개별 통보와 함께 공고합니다.',
    meta: [{ key: '공고일', value: '2026-11-28' }],
  },
];
</script>

<template>
  <div class="preview-root">
    <CardList :items="items" label="진행 중인 사업" />
  </div>
</template>
