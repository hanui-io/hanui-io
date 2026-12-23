<script setup lang="ts">
/**
 * 안내문 목록 — 공공기관 "유의 사항"·"구비 서류"가 이 모양이다.
 *
 * 단계마다 모양이 다르다(점 → 하이픈 → 빈 원). KRDS 클래스 이름은 `decimal`인데
 * 실제로는 숫자가 아니라 6px 점이라, 이 컴포넌트에서는 `dot`으로 부른다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/text-list.css';

import { TextList, type TextListItem } from '@hanui/vue';

const items: TextListItem[] = [
  {
    text: '신청 자격을 확인합니다',
    note: '만 19세 이상 세대주만 신청할 수 있습니다.',
    items: [
      { text: '주민등록상 세대주' },
      {
        text: '소득 기준 충족',
        items: [{ text: '중위소득 150% 이하' }, { text: '재산 3억 원 이하' }],
      },
    ],
  },
  { text: '구비 서류를 준비합니다' },
  { text: '접수처에 제출합니다' },
];
</script>

<template>
  <div class="preview-root">
    <TextList :items="items" />
  </div>
</template>
