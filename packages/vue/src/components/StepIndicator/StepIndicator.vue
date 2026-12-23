<script setup lang="ts">
/**
 * StepIndicator — KRDS `ol.krds-step-wrap` 래퍼
 *
 * 민원 신청처럼 여러 쪽에 걸친 흐름에서 "지금 몇 단계인지"를 보여 준다.
 * JS 동작이 없는 순수 마크업이다 — 현재 단계는 `current` prop으로 받는다.
 *
 * ## KRDS 원본에서 보완한 것
 *
 * ① **완료한 단계가 보조기술에 전달되지 않는다.** 시각적으로는 체크 아이콘이 보이는데
 *    (`_step_indicator.scss:84-92`, `ico_step_done` 배경 이미지) 접근성 트리에는
 *    "1단계 유의 사항 확인"뿐이다. 끝난 단계인지 남은 단계인지 알 수 없다.
 *    → 완료한 단계에 `<span class="sr-only">완료</span>`를 넣는다. 원본이 현재 단계에
 *      `<em class="sr-only">현재단계</em>`를 넣는 것과 같은 방식이다.
 *
 * ② **목록에 이름이 없다.** `<ol>`에 `aria-label`이 없어 "목록, 항목 5개"로만 읽힌다.
 *    → `label`(기본 '진행 단계')을 `aria-label`로 넣는다.
 *
 * ③ **`aria-current`가 없다.** 원본은 `<em class="sr-only">현재단계</em>` 텍스트로만
 *    알린다. 읽히기는 하지만 표준이 아니고, `<em>`이 강조 의미까지 얹는다.
 *    → `aria-current="step"`을 넣고, 안내 문구는 `<span>`으로 낸다(강조가 아니다).
 *      원본의 '현재단계' 문구도 남긴다 — 빼면 `aria-current`를 안 읽는 보조기술에서
 *      현재 단계를 알 수 없게 된다.
 *
 * ④ **죽은 CSS 변수 하나.** `--krds-step--padding-txt-right`를 두 번 선언해 놓고
 *    (`:12`, `:136`) 아무 데서도 읽지 않는다. `padding-right`가 엉뚱하게
 *    `--krds-step--padding-txt-top`을 읽는다(`:53`). 데스크톱에서는 두 값이 같아
 *    안 드러나고, **모바일에서만** 0px 의도가 20px로 나온다(실측).
 *    → `_hanui-fixes.scss` 12번에서 `padding-right`가 제 변수를 읽게 한다.
 *
 * ⑤ **768~1023px에서 긴 단계명이 가로 스크롤을 만든다.** `.step-tit`에
 *    `white-space: nowrap`이 걸려 있어(`:76`) 칸이 글자만큼 벌어진다. 공공기관
 *    단계명 길이로 재니 컨테이너 720px에 내용 849px — **문서 전체가 105px 가로로
 *    스크롤된다.** 320px 기준 reflow(WCAG 1.4.10)에도 걸린다.
 *    → 12번에서 1023px 이하에 줄바꿈을 허용한다.
 *
 * ## 모바일(767px 이하)에서는 단계 이름이 보이지 않는다
 *
 * KRDS가 그렇게 설계했다 — `.step`과 `.step-tit`에 `sr-only`를 걸어(`:145-150`)
 * 점만 남긴다. **보완하지 않았다.** 모양을 바꾸면 KRDS 검수에서 지적받을 수 있고,
 * 원본 예제가 단계 표시기를 `page-title-wrap`과 함께 쓰는 것을 보면 제목이 맥락을
 * 맡는 구조다. 쓰는 쪽에서 쪽 제목에 단계명을 같이 적는 것을 권한다 — 문서에 적었다.
 *
 * 기준: reference/krds-uiux/html/code/step_indicator.html,
 *       resources/scss/component/_step_indicator.scss
 */
export interface StepIndicatorItem {
  /** 단계 이름 ('이사 전 살던 곳') */
  label: string;
  /**
   * 단계 번호 글자. 기본은 '<순번>단계'.
   * 원본은 `<i class="step">1단계</i>`로 적는다.
   */
  step?: string;
}

export interface StepIndicatorProps {
  items: StepIndicatorItem[];
  /** 현재 단계 (1부터). 범위를 벗어나면 개발 중 경고하고 그대로 그린다 */
  current: number;
  /** `<ol>`의 aria-label. 한 쪽에 여럿이면 구분되게 적는다 */
  label?: string;
  id?: string;
}

const props = withDefaults(defineProps<StepIndicatorProps>(), {
  label: '진행 단계',
  id: undefined,
});

/** 완료 / 현재 / 남음 */
const statusOf = (index: number): 'done' | 'active' | '' => {
  const n = index + 1;
  if (n < props.current) return 'done';
  if (n === props.current) return 'active';
  return '';
};

const stepTextOf = (item: StepIndicatorItem, index: number) =>
  item.step ?? `${index + 1}단계`;

if (import.meta.env?.DEV) {
  if (props.items.length === 0) {
    console.warn('[hanui] StepIndicator: items가 비어 있습니다.');
  }
  if (props.current < 1 || props.current > props.items.length) {
    console.warn(
      `[hanui] StepIndicator: current(${props.current})가 1~${props.items.length} 밖입니다. ` +
        '현재 단계가 어디에도 표시되지 않습니다.'
    );
  }
}
</script>

<template>
  <ol :id="id" class="krds-step-wrap" :aria-label="label">
    <li
      v-for="(item, index) in items"
      :key="index"
      :class="statusOf(index)"
      :aria-current="statusOf(index) === 'active' ? 'step' : undefined"
    >
      <span>
        <!-- 원본에는 완료 안내가 없다. 체크 아이콘이 CSS 배경이라 보조기술엔 안 보인다 -->
        <span v-if="statusOf(index) === 'done'" class="sr-only">완료</span>
        <!-- 원본은 <em>. 강조가 아니라 상태 안내이므로 <span>으로 낸다 -->
        <span v-else-if="statusOf(index) === 'active'" class="sr-only">
          현재단계
        </span>
        <i class="step">{{ stepTextOf(item, index) }}</i>
        <span class="step-tit">{{ item.label }}</span>
      </span>
    </li>
  </ol>
</template>
