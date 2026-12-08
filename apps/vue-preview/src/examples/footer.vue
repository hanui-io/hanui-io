<script setup lang="ts">
/**
 * Footer 미리보기 — 문서의 `/components/footer` 개요에 들어간다.
 *
 * JS 동작이 없는 순수 마크업이다. 구조가 길어 보이지만 넘기는 것은 데이터뿐이다.
 *
 * **한 레이아웃에 하나만 둔다.** KRDS CSS가 `#krds-footer`라는 **id 선택자**로
 * 걸려 있어, 두 개를 두면 둘째부터는 id가 겹쳐 HTML 규칙을 어긴다.
 *
 * `identifier`를 주면 아래쪽에 정부 기관 표시(`.krds-identifier`)가 함께 붙는다.
 * 그래서 이 컴포넌트의 CSS에는 `identifier`와 `button`이 같이 들어 있다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/footer.css';

import { Footer } from '@hanui/vue';
</script>

<template>
  <div class="preview-root">
    <Footer
      logo-text="한우이시 청"
      address="(00000) 세종특별자치시 한우이로 1 정부세종청사 00동"
      :contacts="[
        { title: '대표전화 044-000-0000', note: '(유료, 평일 09시~18시)' },
        { title: '팩스 044-000-0001' },
      ]"
      :links="[
        { label: '찾아오시는 길', href: '#' },
        { label: '조직도', href: '#' },
        { label: '공공데이터 개방', href: '#', external: true },
      ]"
      :sns="[
        { label: '인스타그램', href: '#', icon: 'instagram' },
        { label: '유튜브', href: '#', icon: 'youtube' },
      ]"
      :policies="[
        { label: '개인정보처리방침', href: '#', point: true },
        { label: '저작권 정책', href: '#' },
        { label: '웹 접근성 안내', href: '#' },
      ]"
      copyright="© Hanui City. All rights reserved."
      identifier="이 누리집은 한우이시 청 누리집입니다."
    />
  </div>
</template>
