<script setup lang="ts">
/**
 * Accordion — KRDS `.krds-accordion`
 *
 * 마크업·클래스는 KRDS accordion.html 그대로다
 * (`.krds-accordion > .accordion-item > .accordion-header > button.btn-accordion`,
 * `.accordion-collapse.collapse > .accordion-body`). 화면은 원본과 같다 —
 * KRDS CSS가 `.active`로 그린다.
 *
 * **원본 결함 보완 (v1.1.0, 2026-12-23 확인)**
 * ① 펼친 내용이 화면 높이에서 잘린다. `_accordion.scss:94-100`이 펼친 상태를
 *    `max-height: 100vh`로 두고 `overflow: hidden`을 그대로 둬서, 화면보다 긴 내용은
 *    **넘는 부분을 볼 방법이 없다** — 스크롤도 안 된다. 실측(문단 60개):
 *    375×667에서 내용 3102px 중 **2435px가 잘리고 48개 문단이 안 보였다.**
 *    → `_hanui-fixes.scss` 11번이 `grid-template-rows: 0fr→1fr`로 바꾼다. 높이를
 *      재지 않으므로 내용이 아무리 길어도 다 보인다(수정 후 잘림 0px).
 * ② `aria-expanded`가 HTML에 없다. KRDS 자바스크립트(`krds_accordion.setupAriaAttributes`)가
 *    런타임에 붙인다 — 그 스크립트를 안 쓰면 펼침 상태가 보조기기에 전달되지 않는다.
 *    → 상태에 직접 묶었다.
 * ③ 그 스크립트가 **HTML에 적힌 id를 덮어쓴다.** `accordionHeader-id-<난수>` 꼴로
 *    다시 매겨서, 예제에 적힌 `accordionHeaderSample01`도 바깥에서 그 id를 가리키던
 *    링크·라벨도 끊긴다. → `useId()`로 한 번만 만들고 바꾸지 않는다.
 * ④ 제목이 `<h5>`로 박혀 있다. 원본 예제에는 **h1~h4가 하나도 없어** 단계가
 *    건너뛰어져 있다(KWCAG 제목 구조). `.accordion-header`에 태그에 기대는 스타일이
 *    없으므로 단계는 쓰는 쪽이 정할 일이다. → `headingLevel`로 연다(기본 3).
 * ⑤ 키보드가 Tab·Enter뿐이다. APG 아코디언 패턴이 권하는 위/아래·Home·End가 없다.
 *    → 넷을 넣고 끝에서 돈다. 접힘·펼침은 네이티브 button이 처리한다.
 *
 * **KRDS 자바스크립트를 같이 불러오지 않는다.** `krds_accordion.init()`이
 * `.btn-accordion` 전부에 click 핸들러를 걸어 이 컴포넌트와 상태를 두 번 토글한다.
 * 이 컴포넌트는 그 스크립트 없이 동작한다.
 *
 * 기준: reference/krds-uiux/html/code/accordion.html, accordion_line.html,
 *       resources/js/component/ui-script.js (krds_accordion, 792-859행),
 *       resources/scss/component/_accordion.scss
 */
import { computed, nextTick, ref, useId } from 'vue';

export type AccordionValue = string | number;

export interface AccordionItem {
  /** 제목. 버튼 안에 들어간다 */
  title: string;
  /** v-model 값. 없으면 순번을 쓴다 */
  value?: AccordionValue;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  /**
   * 펼친 항목.
   *
   * - `multiple`이 꺼져 있으면(기본) 값 하나 또는 `null`.
   * - 켜져 있으면 값 배열.
   *
   * 배열을 주면 `multiple` 여부와 무관하게 배열로 읽는다 — 모양을 바꿔 가며
   * 쓰다 값이 사라지는 일을 막기 위해서다. 내보낼 때는 `multiple`에 맞춘다.
   */
  modelValue?: AccordionValue | AccordionValue[] | null;
  /**
   * 여러 항목을 동시에 펼친다. 기본은 하나만(KRDS `data-type`의 기본값
   * `singleOpen`과 같다. `multiOpen`이 이쪽이다).
   */
  multiple?: boolean;
  /**
   * 모양. KRDS가 정의한 둘 중 하나다.
   *
   * - `'default'`(기본) — 상자형. `accordion.html`이 이것이다.
   * - `'line'` — 선형(`.type-line`). `accordion_line.html`이 이것이다.
   */
  variant?: 'default' | 'line';
  /**
   * 제목 태그 단계. **페이지 제목 구조에 맞춰 준다.**
   *
   * 원본은 `<h5>`로 박아 뒀는데, 예제 페이지에 h1~h4가 하나도 없어 단계가
   * 건너뛰어진 상태다. `.accordion-header`에는 태그에 기대는 스타일이 없어
   * (모양은 안쪽 `.btn-accordion`이 낸다) 단계를 바꿔도 화면은 같다.
   *
   * 기본값 3은 "본문 제목(h2) 아래"를 가정한 것이다. 쓰는 자리가 다르면 바꾼다.
   */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

const props = withDefaults(defineProps<AccordionProps>(), {
  modelValue: undefined,
  multiple: false,
  variant: 'default',
  headingLevel: 3,
});

const emit = defineEmits<{
  'update:modelValue': [value: AccordionValue | AccordionValue[] | null];
}>();

const uid = useId();
const buttonRefs = ref<HTMLButtonElement[]>([]);

const valueOf = (item: AccordionItem, i: number) => item.value ?? i;
const headerId = (i: number) => `${uid}-header-${i}`;
const panelId = (i: number) => `${uid}-panel-${i}`;

/**
 * v-model 없이 쓰는 경우의 내부 상태. 이것이 없으면 `modelValue`가 영영
 * undefined라 눌러도 펼쳐지지 않는다(Tab과 같은 이유).
 */
const localValue = ref<AccordionValue[]>([]);

/** 밖에서 준 값과 내부 값을 **항상 배열로** 읽는다 */
const openValues = computed<AccordionValue[]>(() => {
  const given = props.modelValue;
  if (given === undefined) return localValue.value;
  if (given === null) return [];
  return Array.isArray(given) ? given : [given];
});

const isOpen = (i: number) =>
  openValues.value.includes(valueOf(props.items[i]!, i));

/** `multiple`에 맞춘 모양으로 내보낸다. 단일일 때 빈 값은 `null`이다 */
const publish = (next: AccordionValue[]) => {
  localValue.value = next;
  emit('update:modelValue', props.multiple ? next : (next[0] ?? null));
};

const toggle = (i: number) => {
  const item = props.items[i];
  if (!item || item.disabled) return;
  const value = valueOf(item, i);
  if (isOpen(i)) {
    publish(openValues.value.filter((v) => v !== value));
    return;
  }
  publish(props.multiple ? [...openValues.value, value] : [value]);
};

/** 비활성 항목은 건너뛰며 다음 후보를 찾는다. 끝에 닿으면 반대쪽으로 돈다 */
const step = (from: number, dir: 1 | -1) => {
  const n = props.items.length;
  for (let k = 1; k <= n; k++) {
    const at = (from + dir * k + n * k) % n;
    if (!props.items[at]?.disabled) return at;
  }
  return from;
};

const edge = (dir: 1 | -1) => {
  const order =
    dir === 1 ? [...props.items.keys()] : [...props.items.keys()].reverse();
  // 전부 disabled면 옮길 곳이 없다. 첫 항목을 돌려줘도 focus()가 안 먹는다.
  return order.find((i) => !props.items[i]?.disabled) ?? 0;
};

const focusHeader = async (i: number) => {
  await nextTick();
  buttonRefs.value[i]?.focus();
};

const onKeydown = (event: KeyboardEvent, i: number) => {
  // 원본에는 이 넷이 없다. 펼침·접힘은 네이티브 button이 맡으므로 건드리지 않는다.
  const map: Record<string, () => number> = {
    ArrowDown: () => step(i, 1),
    ArrowUp: () => step(i, -1),
    Home: () => edge(1),
    End: () => edge(-1),
  };
  const next = map[event.key];
  if (!next) return;
  event.preventDefault();
  void focusHeader(next());
};

if (import.meta.env.DEV) {
  if (!props.items.length) {
    console.warn('[hanui] Accordion: items가 비어 있습니다.');
  }
  const values = props.items.map(valueOf);
  if (new Set(values).size !== values.length) {
    console.warn(
      '[hanui] Accordion: items의 value가 겹칩니다. 같은 값을 가진 항목이 함께 펼쳐집니다.'
    );
  }
}

const rootClass = computed(() => [
  'krds-accordion',
  { 'type-line': props.variant === 'line' },
]);
</script>

<template>
  <div :class="rootClass">
    <div
      v-for="(item, i) in items"
      :key="headerId(i)"
      class="accordion-item"
      :class="{ active: isOpen(i) }"
    >
      <!-- 태그 단계는 페이지 구조가 정한다. 원본은 h5로 박혀 있다 -->
      <component :is="`h${headingLevel}`" class="accordion-header">
        <button
          :id="headerId(i)"
          ref="buttonRefs"
          type="button"
          class="btn-accordion"
          :class="{ active: isOpen(i) }"
          :aria-expanded="isOpen(i) ? 'true' : 'false'"
          :aria-controls="panelId(i)"
          :disabled="item.disabled"
          @click="toggle(i)"
          @keydown="onKeydown($event, i)"
        >
          {{ item.title }}
        </button>
      </component>

      <!-- 접혔을 때 KRDS CSS가 visibility: hidden을 걸어 보조기기와 Tab 순서
           양쪽에서 빠진다. 그래서 hidden 속성을 따로 두지 않는다 —
           두면 display: none이 되어 펼침 전환이 사라진다. -->
      <div
        :id="panelId(i)"
        class="accordion-collapse collapse"
        role="region"
        :aria-labelledby="headerId(i)"
      >
        <div class="accordion-body">
          <slot :name="`panel-${i}`" :item="item" :index="i">
            <slot name="panel" :item="item" :index="i" />
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>
