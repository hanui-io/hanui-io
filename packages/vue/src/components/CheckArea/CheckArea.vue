<script setup lang="ts">
/**
 * CheckArea — KRDS `.krds-check-area` 래퍼. 체크박스·라디오 묶음의 배치와 이름을 맡는다.
 *
 * **KRDS 원본 결함 보완**: 원본 checkbox.html·radio_button.html은 바깥을
 * `<div class="fieldset">`로 감싼다. **진짜 `<fieldset>`도 `<legend>`도 없다**
 * (2026-11-30 확인: 두 파일 모두 `<fieldset`·`<legend` 0건).
 * 그래서 라디오 그룹에 접근 가능한 이름이 없고, 스크린리더는 "무엇을 고르는 중인지"를
 * 읽어주지 못한 채 선택지만 읽는다. `legend`를 주면 진짜 fieldset·legend로 렌더한다.
 *
 * **그룹 이름은 화면낭독기에만 읽힌다.** KRDS reset이 `<legend>`를 요소 단위로
 * `!important`와 함께 감춘다(`.sr-only, legend, caption`에 `position: absolute;
 * clip`). 2026-12-08에 재서 확인했다 — 1×1px.
 *
 * 그래서 "화면에서 숨기기" 선택지는 두지 않는다. 전에 있던 `legendHidden`은
 * 클래스만 붙였을 뿐 **아무것도 바꾸지 못했다.** 눈에 보이는 그룹 제목이
 * 필요하면 KRDS가 하는 대로 FormField의 레이블(`.form-tit`)을 쓰거나 바깥에
 * 제목을 따로 둔다.
 *
 * 라디오는 `name`으로 묶인다. 여기에 한 번 주면 안쪽 Radio가 받아 쓴다 —
 * 항목마다 같은 문자열을 되풀이해 적다가 하나만 틀리면 그 항목이 그룹에서 떨어져
 * 나가는데, 화면으로는 잘 보이지 않는 종류의 결함이다.
 *
 * 루트는 반드시 하나로 둔다. 템플릿 루트에 v-if/v-else를 나란히 두거나 **주석 한 줄만 둬도**
 * Vue가 fragment로 만들어, 바깥에서 준 클래스·속성이 아무 데도 붙지 않는다
 * (2026-11-30에 이걸로 테스트 3개가 깨졌다). 그래서 태그를 `<component :is>`로 바꾼다.
 *
 * 기준: reference/krds-uiux/html/code/checkbox.html, radio_button.html,
 *       resources/scss/component/_form_check.scss (.krds-check-area, .chk-column, .chip-wrap)
 */
import { computed, provide, toRef } from 'vue';
import { CHECK_AREA_KEY } from './check-area';

export interface CheckAreaProps {
  /** 그룹 이름. 진짜 `<fieldset><legend>`로 렌더된다. 화면낭독기 전용이다 */
  legend?: string;
  /** 안쪽 Radio가 공유할 name */
  name?: string;
  // 기본이 가로인 것은 KRDS가 정한 것이다 — `.krds-check-area`가 `display: flex`이고
  // `.chk-column`이 세로를 덧붙이는 수정자다(_form_check.scss:9-15). KRDS 예제도
  // 가로 7곳·세로 2곳이고, checkbox.html·radio_button.html 모두 첫 예제가 가로다.
  // 아래 설명은 props 표에 그대로 실리므로 한 줄로 둔다.
  /** 세로로 쌓기(`.chk-column`). 기본은 가로이므로 바꿀 때만 넘긴다 */
  column?: boolean;
  /**
   * chip을 한 줄에 **균등하게** 나눠 배치 (`.chip-wrap`).
   *
   * KRDS에서 이 틀의 자식 규칙은 전부 `.radio`를 가리킨다
   * (_form_check.scss:22-34: `width: 100%`, `padding: 0`, 안 고른 항목의 체크
   * 표시 감추기). 즉 **라디오 칩 전용**이다 — 기간·등급처럼 선택지가 대등해
   * 칸을 똑같이 나눠야 할 때 쓴다.
   *
   * 체크박스 칩에는 쓰지 않는다. `justify-content: space-between`만 걸려
   * 칩이 제 너비 그대로 흩어진다. 그때는 기본 틀(`.krds-check-area`)이 맞다.
   */
  chipWrap?: boolean;
}

const props = withDefaults(defineProps<CheckAreaProps>(), {
  legend: undefined,
  name: undefined,
  column: false,
  chipWrap: false,
});

provide(CHECK_AREA_KEY, { name: toRef(props, 'name') });

/**
 * 칩을 담는 틀과 보통 항목을 담는 틀은 **서로 바꿔 쓰는 것이지 겹쳐 쓰는 것이 아니다.**
 *
 * 전에는 `.krds-check-area` **안에** `.chip-wrap`을 한 겹 더 뒀다. 그러면 칩이
 * 한 줄을 채우지 못한다 — `.chip-wrap`은 `justify-content: space-between`으로
 * 가로를 나눠 갖는 틀인데, 바깥 `.krds-check-area`가 `display: flex`라서 그 안의
 * `.chip-wrap`은 flex 항목이 되어 **내용만큼만 줄어든다**(`flex-grow: 0`).
 * 2026-12-08에 재서 확인했다: 바깥 852px, `.chip-wrap` 326px.
 * 안쪽 칩은 `flex: 1`을 제대로 받고 있었으므로 326px를 넷이 나눠 가졌을 뿐이다.
 *
 * 게다가 `.chip-wrap .krds-form-chip .radio ~ .krds-form-chip-outline`은 **좌우
 * 여백을 0으로 지운다**(_form_check.scss:33). 늘어난다는 전제가 있어서다.
 * 늘어나지 못한 채 여백만 사라지니 라디오 칩이 글자에 달라붙었다.
 *
 * **그런데 겹침을 푸는 것만으로는 절반만 고쳐졌다.** `legend`를 주면 루트가
 * `<fieldset class="fieldset">`가 되고, 그 클래스도 `align-items: flex-start`인
 * column flex라서(`_form_layout.scss:23-26`) 똑같이 쪼그라든다. 같은 날 다시 재서
 * 찾았다 — 852px 틀에서 `.chip-wrap` 179px, 칩 라벨 **31px**. CheckArea는 radio
 * 묶음에 legend를 쓰라고 경고까지 띄우니 **망가진 쪽이 권장 경로였다.**
 *
 * 그래서 `.chip-wrap { align-self: stretch }`를 `_hanui-fixes.scss` 8번에 넣었다.
 * 부모가 어떤 flex든(또는 flex가 아니든) 늘어난다. 자세한 사유는 그쪽 주석.
 */
const areaClass = computed(() =>
  props.chipWrap ? 'chip-wrap' : ['krds-check-area', { 'chk-column': props.column }]
);

if (import.meta.env.DEV && props.name && !props.legend) {
  console.warn(
    '[hanui] CheckArea: name이 있는데 legend가 없습니다. 라디오 그룹에는 ' +
      '무엇을 고르는지 알려줄 이름이 필요합니다. legend를 주세요 — KRDS가 ' +
      'legend를 감추므로 화면에는 보이지 않고 화면낭독기만 읽습니다.'
  );
}
</script>

<template>
  <component :is="legend ? 'fieldset' : 'div'" :class="legend ? 'fieldset' : areaClass">
    <!-- 클래스를 붙이지 않는다. KRDS reset이 legend를 이미 화면에서 감춘다 -->
    <legend v-if="legend">{{ legend }}</legend>

    <div v-if="legend" :class="areaClass"><slot /></div>
    <slot v-else />
  </component>
</template>
