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
  /** 그룹 이름. 주면 진짜 `<fieldset><legend>`로 렌더해 그룹에 이름이 생긴다 */
  legend?: string;
  /** legend를 화면에서 숨기고 스크린리더에만 남긴다 (`.sr-only`) */
  legendHidden?: boolean;
  /** 안쪽 Radio가 공유할 name */
  name?: string;
  // 기본이 가로인 것은 KRDS가 정한 것이다 — `.krds-check-area`가 `display: flex`이고
  // `.chk-column`이 세로를 덧붙이는 수정자다(_form_check.scss:9-15). KRDS 예제도
  // 가로 7곳·세로 2곳이고, checkbox.html·radio_button.html 모두 첫 예제가 가로다.
  // 아래 설명은 props 표에 그대로 실리므로 한 줄로 둔다.
  /** 세로로 쌓기(`.chk-column`). 기본은 가로이므로 바꿀 때만 넘긴다 */
  column?: boolean;
  /** chip을 가로로 균등 배치 (`.chip-wrap`) */
  chipWrap?: boolean;
}

const props = withDefaults(defineProps<CheckAreaProps>(), {
  legend: undefined,
  legendHidden: false,
  name: undefined,
  column: false,
  chipWrap: false,
});

provide(CHECK_AREA_KEY, { name: toRef(props, 'name') });

const areaClass = computed(() => [
  'krds-check-area',
  { 'chk-column': props.column },
]);

if (import.meta.env.DEV && props.name && !props.legend) {
  console.warn(
    '[hanui] CheckArea: name이 있는데 legend가 없습니다. 라디오 그룹에는 ' +
      '무엇을 고르는지 알려줄 이름이 필요합니다. 화면에 보이지 않아도 된다면 ' +
      'legend와 legend-hidden을 함께 주세요.'
  );
}
</script>

<template>
  <component :is="legend ? 'fieldset' : 'div'" :class="legend ? 'fieldset' : areaClass">
    <legend v-if="legend" :class="legendHidden ? 'sr-only' : undefined">
      {{ legend }}
    </legend>

    <div v-if="legend" :class="areaClass">
      <div v-if="chipWrap" class="chip-wrap"><slot /></div>
      <slot v-else />
    </div>

    <template v-else>
      <div v-if="chipWrap" class="chip-wrap"><slot /></div>
      <slot v-else />
    </template>
  </component>
</template>
