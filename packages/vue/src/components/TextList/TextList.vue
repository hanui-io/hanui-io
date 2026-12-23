<script setup lang="ts">
/**
 * TextList — KRDS `ul/ol.krds-info-list` 래퍼
 *
 * 공공기관 안내문의 "유의 사항", "구비 서류" 같은 목록. 3단계까지 중첩한다.
 *
 * ## KRDS 원본에서 보완한 것
 *
 * ① **`<ol>`인데 번호를 글자로 박는다.** 원본 예제는 `<span class="num">1. </span>`,
 *    `2. `, `a. `, `①`을 손으로 적는다. KRDS 전역 reset이 `list-style: none`이라
 *    브라우저가 번호를 매기지 않으므로(실측), **글자를 빠뜨리면 번호가 아예 안 보인다.**
 *    항목을 중간에 끼우거나 지우면 뒤 번호를 전부 손으로 고쳐야 한다.
 *    → 번호를 데이터에서 자동으로 매긴다. 단계별로 `1.` → `a.` → `①`,
 *      원본 예제가 쓰는 순서 그대로다.
 *
 * ② **`.decimal`이라는 이름이 숫자가 아니라 점을 낸다.** 실측하면 6×6px 원이다
 *    (`_text_list.scss:77-88`, `border-radius: max`). 이름만 보고 번호 목록이라
 *    생각하면 틀린다.
 *    → API에서는 `marker="dot"`으로 부른다. 내보내는 클래스는 KRDS 그대로 `decimal`이다
 *      — 모양을 바꾸지 않으려면 클래스는 원본을 따라야 한다.
 *
 * ③ **4단계부터는 더 들어가지 않는다.** SCSS가 3단계까지만 있다. 실측으로 4단계는
 *    3단계와 글자 크기·여백이 같다(20px / 15px). 깨지지는 않지만 단계가 구분되지
 *    않으므로 개발 중에 경고한다.
 *
 * ## 번호를 보조기술에서 숨기지 않은 이유
 *
 * `<ol>`이 이미 순서를 전달하므로 눈에 보이는 번호는 중복이다. 그래도 `aria-hidden`을
 * 걸지 않았다 — 공공문서에서 번호는 **부르는 이름**이기 때문이다("①번 항목을 보세요").
 * 숨기면 화면낭독기 사용자만 그 이름을 못 듣는다.
 *
 * 기준: reference/krds-uiux/html/code/text_list.html, text_list_ordered.html,
 *       resources/scss/component/_text_list.scss
 */
import { computed } from 'vue';

export type TextListMarker = 'dot' | 'dash' | 'hollow' | 'ordered';

export interface TextListItem {
  text: string;
  /** 하위 목록 */
  items?: TextListItem[];
  /** 하위 목록의 모양. 없으면 단계별 기본값을 따른다 */
  marker?: TextListMarker;
  /** 항목 아래에 붙는 보조 설명 (KRDS `.info-txt`) */
  note?: string;
}

export interface TextListProps {
  items: TextListItem[];
  /** 이 목록의 모양. 기본은 단계에 따라 점 → 하이픈 → 빈 원 */
  marker?: TextListMarker;
  /** 1부터. 중첩할 때 안쪽에서 올려 준다 */
  depth?: number;
  id?: string;
}

const props = withDefaults(defineProps<TextListProps>(), {
  marker: undefined,
  depth: 1,
  id: undefined,
});

/** KRDS 예제가 쓰는 단계별 기본 모양 */
const DEFAULT_BY_DEPTH: TextListMarker[] = ['dot', 'dash', 'hollow'];

const marker = computed<TextListMarker>(
  () => props.marker ?? DEFAULT_BY_DEPTH[props.depth - 1] ?? 'hollow'
);

/** KRDS 클래스 이름. 점은 `decimal`이다 — 이름과 모양이 다르지만 원본을 따른다 */
const MARKER_CLASS: Record<TextListMarker, string> = {
  dot: 'decimal',
  dash: 'dash',
  hollow: 'hollow',
  ordered: 'ordered',
};

const isOrdered = computed(() => marker.value === 'ordered');
const tag = computed(() => (isOrdered.value ? 'ol' : 'ul'));

/** 원 안의 숫자 ①~⑮. 그 뒤로는 그냥 숫자로 돌아간다 */
const CIRCLED = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮';

/**
 * 단계별 번호 글자. 원본 예제의 순서를 그대로 쓴다 — 1단계 `1.`, 2단계 `a.`,
 * 3단계 `①`. 손으로 적던 것을 여기서 만든다.
 */
const numberOf = (index: number): string => {
  if (props.depth === 1) return `${index + 1}. `;
  if (props.depth === 2) return `${String.fromCharCode(97 + (index % 26))}. `;
  return index < CIRCLED.length ? CIRCLED[index] : `${index + 1}. `;
};

/** 하위 목록의 모양 — 번호 목록 안은 번호 목록이 이어진다(원본 예제가 그렇다) */
const childMarker = (item: TextListItem): TextListMarker | undefined =>
  item.marker ?? (isOrdered.value ? 'ordered' : undefined);

if (import.meta.env?.DEV) {
  if (props.depth === 1 && props.items.length === 0) {
    console.warn('[hanui] TextList: items가 비어 있습니다.');
  }
  if (props.depth > 3) {
    console.warn(
      `[hanui] TextList: ${props.depth}단계입니다. KRDS 스타일은 3단계까지라 ` +
        '4단계부터는 3단계와 모양이 같습니다 — 단계가 구분되지 않습니다.'
    );
  }
}
</script>

<template>
  <component
    :is="tag"
    :id="id"
    class="krds-info-list"
    :class="MARKER_CLASS[marker]"
  >
    <li v-for="(item, index) in items" :key="index">
      <!-- 원본은 이 번호를 손으로 적는다 -->
      <span v-if="isOrdered" class="num">{{ numberOf(index) }}</span>
      {{ item.text }}
      <p v-if="item.note" class="info-txt">{{ item.note }}</p>
      <TextList
        v-if="item.items?.length"
        :items="item.items"
        :marker="childMarker(item)"
        :depth="depth + 1"
      />
    </li>
  </component>
</template>
