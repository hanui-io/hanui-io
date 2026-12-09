<script setup lang="ts">
/**
 * Tab — KRDS `.krds-tab-area` 래퍼
 *
 * 마크업·클래스는 KRDS tab.html 그대로다(`.tab.line.full > ul[role=tablist] > li`,
 * `.tab-conts-wrap > section.tab-conts`). 화면은 원본과 같다 — KRDS CSS가 `.active`로 그린다.
 *
 * **원본 결함 보완 (v1.1.0, 2026-11-30 확인)**
 * ① `role="tab"`이 `<li>`에 있는데 초점은 안쪽 `<button>`이 받는다. APG는 tab 역할을
 *    초점 받는 요소에 두라고 한다. 지금 구조에서는 스크린리더가 "버튼"이라 읽고
 *    "탭 1/2"로 읽지 않는다. → 역할·aria-selected·aria-controls를 button으로 옮겼다.
 * ② 그래서 원본은 숨긴 "선택됨" 글자를 DOM에 끼워 넣는다. 소스 주석이 이유를 밝힌다 —
 *    "초점이 버튼이라 aria-selected 대체 텍스트 필요". 고친 게 아니라 덮은 것이라
 *    ①을 바로잡고 이 끼워넣기는 쓰지 않는다. aria-selected가 그대로 읽힌다.
 * ③ 방향키가 절반만 동작한다. ArrowRight에만 preventDefault가 있고 ArrowLeft엔 없다.
 *    Home·End도, 끝에서 처음으로 도는 순환도 없다. → 넷 다 넣고 순환시킨다.
 * ④ roving tabindex가 없어 Tab 키로 탭을 하나씩 지나야 한다. → 선택된 탭만 tabindex=0.
 * ⑤ JS가 `.krds-tab-area.layer`만 찾는다. `.layer` 없이 쓰면 키보드도 ARIA도 안 붙는다.
 *    → 이 컴포넌트는 layer 여부와 무관하게 동작한다.
 *
 * 기준: reference/krds-uiux/html/code/tab.html,
 *       resources/js/component/ui-script.js (krds_tab),
 *       resources/scss/component/_tab.scss
 */
import { computed, nextTick, ref, useId } from 'vue';

export interface TabItem {
  /** 탭 이름 */
  label: string;
  /** v-model 값. 없으면 순번을 쓴다 */
  value?: string | number;
  /** 패널 제목. 화면에 보이지 않고 스크린리더에만 읽힌다 (원본의 h3.sr-only) */
  panelLabel?: string;
  disabled?: boolean;
}

export interface TabProps {
  items: TabItem[];
  /** 고른 탭의 value */
  modelValue?: string | number;
  /**
   * 밑줄형(`.tab.line`). **끄지 않는 것이 좋다.**
   *
   * KRDS가 정의한 탭 모양은 `.line`과 `.fill` 둘뿐이고, **선택된 탭을 구별하는
   * `.active` 규칙이 그 둘 안에만 있다**(`_tab.scss:125-131`, `:176-183`).
   * 이 컴포넌트는 `.fill`을 내지 않으므로, `line`을 끄면 `.tab.full`만 남아
   * **고른 탭이 나머지와 똑같이 보인다**(WCAG 1.4.1·2.4.7).
   * KRDS 원본 HTML에도 `tab full`(line 없이) 조합은 한 곳도 없다.
   */
  line?: boolean;
  /**
   * 탭 너비를 균등하게 하고 탭 전체를 가로지르는 **회색 기준선**을 만든다.
   *
   * 기본값이 `true`인 이유 — 기준선이 `.tab.line.full .btn-tab`의
   * `border-bottom`에서만 나오고, KRDS의 대표 예제(`tab.html`)가 이 조합이다.
   *
   * **`full`을 빼는 것은 원본에 있는 조합이다** — `class="tab line"`이
   * `help_panel.html:19`·`tutorial_panel.html:19` 두 곳에 있다. 탭이 많고 화면이
   * 좁으면 끈다. `.tab.full > ul`은 `gap: 0`에 `flex-wrap: wrap`이고 `li`가
   * `equal-width`라 **글자가 서로 겹쳐 읽을 수 없게 된다**(375px·탭 7개 실측:
   * li 47px인데 안의 버튼이 64px). 끄면 `.tab > ul`의 `overflow-x: auto`와
   * `white-space: nowrap`이 살아 가로로 스크롤된다(대신 기준선이 없다).
   */
  full?: boolean;
  /**
   * KRDS `.layer` 클래스를 붙인다. **화면은 달라지지 않는다** —
   * `.krds-tab-area.layer` 규칙이 KRDS 스타일시트 어디에도 없다(2026-12-08 확인).
   * 원래 KRDS 자바스크립트가 탭을 찾던 선택자였고, 이 컴포넌트는 그 의존을 없앴다.
   * 레이어 안에서 직접 여백을 줄 때 걸이로 쓴다.
   */
  layer?: boolean;
  /** tablist의 접근 이름. 한 화면에 탭이 둘 이상이면 꼭 준다 */
  label?: string;
}

const props = withDefaults(defineProps<TabProps>(), {
  modelValue: undefined,
  line: true,
  full: true,
  layer: false,
  label: undefined,
});

const emit = defineEmits<{
  'update:modelValue': [value: string | number];
}>();

const uid = useId();
const tabRefs = ref<HTMLButtonElement[]>([]);

const valueOf = (item: TabItem, i: number) => item.value ?? i;
const tabId = (i: number) => `${uid}-tab-${i}`;
const panelId = (i: number) => `${uid}-panel-${i}`;

// v-model 없이 쓰는 경우를 위한 내부 선택값.
// 이것이 없으면 `modelValue`가 영영 undefined라, 화살표로 옮겨도 선택과
// `tabindex`가 첫 탭에 남고 패널도 안 바뀐다(W3C APG 탭 패턴, 자동 활성화).
// 밖에서 v-model을 주면 그쪽이 이긴다 — emit은 그대로 보낸다.
const localValue = ref<string | number | undefined>(undefined);
const selectedValue = computed(() => props.modelValue ?? localValue.value);

/** 고른 탭의 순번. 값이 없거나 못 찾으면 비활성 아닌 첫 탭 */
const activeIndex = computed(() => {
  const at = props.items.findIndex(
    (item, i) => !item.disabled && valueOf(item, i) === selectedValue.value
  );
  if (at !== -1) return at;
  const first = props.items.findIndex((item) => !item.disabled);
  return first === -1 ? 0 : first;
});

const select = (i: number) => {
  const item = props.items[i];
  if (!item || item.disabled) return;
  const value = valueOf(item, i);
  localValue.value = value;
  emit('update:modelValue', value);
};

/** 비활성 탭은 건너뛰며 다음 후보를 찾는다. 끝에 닿으면 반대쪽으로 돈다 */
const step = (from: number, dir: 1 | -1) => {
  const n = props.items.length;
  for (let k = 1; k <= n; k++) {
    const at = (from + dir * k + n * k) % n;
    if (!props.items[at]?.disabled) return at;
  }
  return from;
};

const edge = (dir: 1 | -1) => {
  const n = props.items.length;
  const order = dir === 1 ? [...props.items.keys()] : [...props.items.keys()].reverse();
  return order.find((i) => !props.items[i]?.disabled) ?? (dir === 1 ? 0 : n - 1);
};

const focusTab = async (i: number) => {
  select(i);
  await nextTick();
  tabRefs.value[i]?.focus();
};

const onKeydown = (event: KeyboardEvent, i: number) => {
  // 원본은 ArrowRight에만 preventDefault가 있고 Home·End·순환이 없다.
  const map: Record<string, () => number> = {
    ArrowRight: () => step(i, 1),
    ArrowLeft: () => step(i, -1),
    Home: () => edge(1),
    End: () => edge(-1),
  };
  const next = map[event.key];
  if (!next) return;
  event.preventDefault();
  void focusTab(next());
};

if (import.meta.env.DEV) {
  if (!props.items.length) {
    console.warn('[hanui] Tab: items가 비어 있습니다.');
  }
  if (props.items.every((item) => item.disabled)) {
    console.warn('[hanui] Tab: 모든 탭이 disabled라 고를 수 있는 탭이 없습니다.');
  }
  // KRDS의 `.active` 규칙은 `.line`과 `.fill` 안에만 있다(_tab.scss:125, :176).
  // 이 컴포넌트는 `.fill`을 내지 않으므로 line을 끄면 선택 표시가 통째로 사라진다.
  if (!props.line) {
    console.warn(
      '[hanui] Tab: line을 끄면 고른 탭을 구별할 CSS가 없습니다 — ' +
        'KRDS는 선택 표시를 .tab.line / .tab.fill 안에만 두고, 이 컴포넌트는 fill을 내지 않습니다. ' +
        '탭이 많아 좁은 화면이 걱정이면 line이 아니라 full을 끄세요.'
    );
  }
}

const areaClass = computed(() => ['krds-tab-area', { layer: props.layer }]);
const listClass = computed(() => ['tab', { line: props.line, full: props.full }]);
</script>

<template>
  <div :class="areaClass">
    <div :class="listClass">
      <ul role="tablist" :aria-label="label">
        <!-- 원본은 li에 role=tab을 두지만 초점은 button이 받는다.
             APG대로 역할을 button으로 옮겨, aria-selected가 그대로 읽히게 한다. -->
        <li
          v-for="(item, i) in items"
          :key="tabId(i)"
          role="presentation"
          :class="{ active: i === activeIndex }"
        >
          <button
            :id="tabId(i)"
            ref="tabRefs"
            type="button"
            class="btn-tab"
            role="tab"
            :aria-selected="i === activeIndex ? 'true' : 'false'"
            :aria-controls="panelId(i)"
            :tabindex="i === activeIndex ? 0 : -1"
            :disabled="item.disabled"
            @click="select(i)"
            @keydown="onKeydown($event, i)"
          >
            {{ item.label }}
          </button>
        </li>
      </ul>
    </div>

    <div class="tab-conts-wrap">
      <section
        v-for="(item, i) in items"
        :id="panelId(i)"
        :key="panelId(i)"
        role="tabpanel"
        :aria-labelledby="tabId(i)"
        :class="['tab-conts', { active: i === activeIndex }]"
        :hidden="i !== activeIndex"
        tabindex="0"
        data-quick-nav="false"
      >
        <h3 v-if="item.panelLabel" class="sr-only">{{ item.panelLabel }}</h3>
        <slot :name="`panel-${i}`" :item="item" :index="i">
          <slot name="panel" :item="item" :index="i" />
        </slot>
      </section>
    </div>
  </div>
</template>
