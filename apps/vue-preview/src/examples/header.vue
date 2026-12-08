<script setup lang="ts">
/**
 * Header 미리보기 — 로고와 상단 메뉴.
 *
 * 슬롯 넷(`utility`·`actions`·`menu`·`mobile`) 가운데 앞의 둘만 쓴 꼴이다.
 * 주메뉴는 `header-main-menu.vue`에서 따로 본다 — 1024px 미만에서 KRDS CSS가
 * PC 주메뉴를 감추기 때문에, 한 미리보기에 같이 두면 좁은 화면에서 빈 자리만 남는다.
 *
 * `scrollBehavior`는 기본값 `true`지만 **이 틀 안에서는 아무 일도 하지 않는다** —
 * 내려갈 때 헤더를 감추는 동작은 KRDS 페이지 구조(`#wrap`)를 찾아 클래스를 붙이는
 * 방식이라, 그 뼈대가 없으면 sticky 헤더로만 남는다. 끄려고 `false`를 줄 필요는 없다.
 *
 * **`utility` 줄은 1023px 이하에서 사라진다.** KRDS CSS가
 * `.header-utility`를 `display: none`으로 덮는다(`_header.scss`,
 * `size-large-less`). 문서 본문 칸은 896px라 **이 미리보기에서는 그
 * 줄이 안 보이는 것이 맞다.**
 *
 * `scroll={1280}`으로 넓히지 않는다. 머리글은 중요한 것(통합검색·로그인)이
 * **오른쪽 끝에 붙어** 있어, 넓히면 보이는 영역(896px) 밖으로 밀려나 로고만
 * 남는다 — 2026-12-07에 그렇게 띄웠다가 되돌렸다. 넓은 화면은
 * `header-main-menu.vue` 쪽에서 본다.
 *
 * `logoSrc`를 주지 않았다. KRDS CSS의 기본 로고(배경 이미지)가 그려진다 —
 * 기관 로고로 바꾸는 방법은 `identifier-logo.vue`와 같다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/header.css';
// utility 링크의 `krds-btn small text` 때문에 필요하다 — header.css에는
// `.krds-btn` 규칙이 없다(component-map.mjs의 Header 주석 참고)
import '@hanui/vue/styles/button.css';

import { Header } from '@hanui/vue';
</script>

<template>
  <div class="preview-root">
    <Header logo-text="하누이구청" logo-href="#none">
      <template #utility>
        <!-- KRDS는 utility 링크에 `krds-btn small text`를 붙인다(header.html:11) -->
        <li><a href="#none" class="krds-btn small text">누리집 안내</a></li>
        <li><a href="#none" class="krds-btn small text">민원 안내</a></li>
        <li><a href="#none" class="krds-btn small text">기관 소개</a></li>
      </template>

      <template #actions>
        <!--
          `btn-navi` 뒤의 낱말(`sch`·`login`·`join`·`all`)이 아이콘을 고른다.
          KRDS 원본 `header.html:78-80` 그대로다. 글자를 숨기는 것도 CSS가
          하므로 `sr-only`로 감싸지 않는다 — 감싸면 이름이 두 번 생긴다.
        -->
        <button type="button" class="btn-navi sch" title="통합검색 레이어">
          통합검색
        </button>
        <a href="#none" class="btn-navi login">로그인</a>
      </template>
    </Header>
  </div>
</template>
