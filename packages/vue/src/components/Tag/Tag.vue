<script setup lang="ts">
/**
 * Tag — KRDS `div.krds-tag-wrap > span.krds-btn-tag` 래퍼
 *
 * 선택한 조건을 늘어놓고 하나씩 지우는 자리(검색 필터, 관심 분야)와
 * 분류를 링크로 거는 자리(`tag_link.html`) 둘 다 쓴다.
 *
 * KRDS에는 **태그를 지우는 자바스크립트가 없다.** 마크업과 CSS뿐이라 지우는 동작,
 * 지운 뒤 초점, 지웠다는 알림을 전부 쓰는 쪽이 만들어야 했다. 여기서 셋 다 낸다.
 *
 * ## KRDS 원본에서 보완한 것
 *
 * ① **삭제 버튼 이름이 전부 '삭제'다.** 원본 예제에서 태그 일곱 개의 버튼 이름을
 *    읽어 보면 전부 같은 글자였다(실측). 화면낭독기로 버튼 사이를 옮겨 다니면
 *    "삭제 버튼, 삭제 버튼, 삭제 버튼"만 들린다 — **어느 태그를 지우는지 알 수 없다.**
 *    → `<태그 이름> 삭제`로 낸다. `deleteLabel`로 바꿀 수 있다.
 *
 * ② **지운 뒤 초점이 사라진다.** 누른 버튼이 사라지므로 초점이 `<body>`로 떨어지고,
 *    키보드 사용자는 목록 처음부터 다시 Tab을 눌러야 한다. 페이지네이션 끝 페이지에서
 *    겪은 것과 같은 문제다.
 *    → 다음 태그의 삭제 버튼으로, 없으면 이전 것으로, 다 지웠으면 래퍼로 옮긴다.
 *
 * ③ **지웠다는 사실이 보조기술에 전달되지 않는다.** 화면에서는 태그가 사라지지만
 *    화면낭독기는 아무 말도 하지 않는다.
 *    → `role="status"`인 숨김 영역에 '<이름> 태그를 지웠습니다'를 쓴다.
 *
 * ④ **삭제 버튼을 누를 수 있는 영역이 16×16px뿐이다**(세 크기 모두, 실측).
 *    이웃 버튼과 중심 간 거리가 63~81px이라 WCAG 2.5.8의 **간격 예외로 기준 자체는
 *    통과한다.** 다만 16px은 작아서 모바일에서 빗나가기 쉽다.
 *    → `_hanui-fixes.scss` 13번에서 **모양은 그대로 두고 누를 수 있는 영역만**
 *      24×24로 넓힌다(투명한 `::after`). 실측으로 상하좌우 3px 바깥까지 눌린다.
 *
 * 기준: reference/krds-uiux/html/code/tag.html, tag_link.html,
 *       resources/scss/component/_tag.scss
 */
import { computed, nextTick, ref } from 'vue';

export interface TagItem {
  label: string;
  /** 지울 때 구분하는 값. 없으면 순번을 쓴다 */
  value?: string | number;
  /** 주면 링크 태그(`a.krds-btn-tag.link`)로 낸다. 삭제 버튼은 나오지 않는다 */
  href?: string;
}

export interface TagProps {
  items: TagItem[];
  size?: 'small' | 'medium' | 'large';
  /** 삭제 버튼을 붙인다. `href`가 있는 항목에는 붙지 않는다 */
  deletable?: boolean;
  /**
   * 삭제 버튼 이름을 만드는 함수. 기본은 `<이름> 삭제`.
   * 원본은 전부 '삭제'라 어느 태그인지 알 수 없었다.
   */
  deleteLabel?: (item: TagItem) => string;
  /** 지웠을 때 읽어 줄 문구. 기본은 `<이름> 태그를 지웠습니다` */
  deletedMessage?: (item: TagItem) => string;
  /** 묶음 이름. 한 쪽에 태그 묶음이 여럿이면 적는다 */
  label?: string;
  id?: string;
}

const props = withDefaults(defineProps<TagProps>(), {
  size: 'medium',
  deletable: false,
  deleteLabel: (item: TagItem) => `${item.label} 삭제`,
  deletedMessage: (item: TagItem) => `${item.label} 태그를 지웠습니다.`,
  label: undefined,
  id: undefined,
});

const emit = defineEmits<{
  /** 삭제 버튼을 눌렀다. 실제로 목록에서 빼는 것은 쓰는 쪽 몫이다 */
  delete: [item: TagItem, index: number];
}>();

const wrapRef = ref<HTMLElement | null>(null);
const deleted = ref('');

const sizeClass = computed(() => props.size);

/**
 * 지운 뒤 초점을 옮긴다.
 *
 * 다음 태그 → 없으면 이전 태그 → 다 지웠으면 래퍼. 래퍼는 평소 Tab 순서에
 * 들어가면 안 되므로 `tabindex="-1"`이다(초점을 **줄 수는** 있고 **멈추지는** 않는다).
 */
const moveFocus = async (index: number) => {
  await nextTick();
  const wrap = wrapRef.value;
  if (!wrap) return;
  const buttons = [
    ...wrap.querySelectorAll<HTMLButtonElement>('button.btn-delete'),
  ];
  const next = buttons[index] ?? buttons[index - 1] ?? null;
  (next ?? wrap).focus();
};

const onDelete = (item: TagItem, index: number) => {
  deleted.value = props.deletedMessage(item);
  emit('delete', item, index);
  void moveFocus(index);
};

if (import.meta.env?.DEV) {
  if (props.deletable && props.items.some((i) => i.href)) {
    console.warn(
      '[hanui] Tag: href가 있는 항목에는 삭제 버튼을 붙이지 않습니다. ' +
        '링크와 삭제 버튼을 한 태그에 같이 두면 어느 쪽이 눌리는지 알기 어렵습니다.'
    );
  }
}
</script>

<template>
  <div>
    <div
      :id="id"
      ref="wrapRef"
      class="krds-tag-wrap"
      :class="sizeClass"
      :aria-label="label"
      tabindex="-1"
    >
      <template v-for="(item, index) in items" :key="item.value ?? index">
        <a v-if="item.href" :href="item.href" class="krds-btn-tag link">
          {{ item.label }}
        </a>
        <span v-else class="krds-btn-tag">
          {{ item.label }}
          <button
            v-if="deletable"
            type="button"
            class="btn-delete"
            @click="onDelete(item, index)"
          >
            <!-- 원본은 전부 '삭제'라 어느 태그인지 알 수 없다 -->
            <span class="sr-only">{{ deleteLabel(item) }}</span>
          </button>
        </span>
      </template>
    </div>
    <!-- 지웠다는 사실을 알린다. 화면에서는 사라지지만 원본은 아무 말도 하지 않는다 -->
    <span role="status" class="sr-only">{{ deleted }}</span>
  </div>
</template>
