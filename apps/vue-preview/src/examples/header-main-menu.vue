<script setup lang="ts">
/**
 * `menu` 슬롯 — 주메뉴를 품은 헤더. **이것이 실제 쓰는 꼴이다.**
 *
 * `main-menu.vue`에는 z-index 보정이 하나 붙어 있다. MainMenu를 홀로 두면
 * 자기 배경막(`.gnb-backdrop`, `z-index: 60`)에 덮이기 때문인데, **여기서는
 * 그 보정이 없다** — `#krds-header`의 `z-index: 70`이 띄워주므로 Header 안에
 * 두는 것만으로 해결된다. 보정이 필요했던 쪽이 예외고, 이쪽이 기본이다.
 *
 * **1024px 미만에서는 주메뉴가 보이지 않는다.** KRDS CSS가 PC 주메뉴를 감추고
 * 모바일 전체메뉴(`mobile` 슬롯)로 넘기기 때문이다. 그래서 이 미리보기는
 * 문서에서 `scroll={1280}`으로 띄운다(틀을 넓히고 가로 스크롤) — 좁게 보면 로고만 남는다.
 *
 * 높이도 넉넉히 잡는다. 펼침 영역이 `calc(70vh - 17rem)`이고 `vh`는 이 틀의
 * 높이라서, 낮으면 열려도 0px이다(`main-menu.vue` 주석 참고).
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/header.css';
import '@hanui/vue/styles/main-menu.css';
import '@hanui/vue/styles/button.css';

import { onMounted, ref } from 'vue';
import { Header, MainMenu } from '@hanui/vue';
import type { MainMenuItem } from '@hanui/vue';

const items: MainMenuItem[] = [
  {
    label: '기관 소개',
    selected: true,
    children: [
      {
        label: '인사말',
        href: '#none',
        items: [
          { label: '기관장 인사말', href: '#none' },
          { label: '비전과 목표', href: '#none', active: true },
        ],
      },
      {
        label: '조직',
        href: '#none',
        items: [
          { label: '조직도', href: '#none' },
          { label: '부서 안내', href: '#none' },
        ],
      },
    ],
  },
  {
    label: '민원·서비스',
    children: [
      {
        label: '증명서 발급',
        href: '#none',
        items: [
          { label: '주민등록등본', href: '#none' },
          { label: '건축물대장', href: '#none' },
        ],
      },
    ],
  },
  { label: '정보공개', href: '#none' },
];

const menu = ref<InstanceType<typeof MainMenu> | null>(null);
onMounted(() => menu.value?.open(0));
</script>

<template>
  <div class="preview-root">
    <Header logo-text="하누이구청" logo-href="#none">
      <template #utility>
        <!-- KRDS는 utility 링크에 `krds-btn small text`를 붙인다(header.html:11) -->
        <li><a href="#none" class="krds-btn small text">누리집 안내</a></li>
        <li><a href="#none" class="krds-btn small text">기관 소개</a></li>
      </template>

      <template #actions>
        <button type="button" class="btn-navi sch" title="통합검색 레이어">
          통합검색
        </button>
        <a href="#none" class="btn-navi login">로그인</a>
      </template>

      <template #menu>
        <MainMenu ref="menu" :items="items" label="주메뉴" />
      </template>
    </Header>
  </div>
</template>
