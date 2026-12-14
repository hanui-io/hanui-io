<script setup lang="ts">
/**
 * MainMenu — KRDS `nav.krds-main-menu` PC 주메뉴 (메가메뉴)
 *
 * 마크업·클래스는 KRDS main_menu_pc.html / header.html 그대로다.
 * 동작은 KRDS ui-script.js krds_mainMenuPC를 따른다:
 * 1depth 토글(aria-expanded/controls/haspopup, .active, .gnb-toggle-wrap.is-open) · 배경(.gnb-backdrop.active) ·
 * body.is-gnb-web(스크롤 잠금)·hasScrollY(스크롤바 보정) · 2depth 첫 항목 기본 선택 · 활성 목록 높이로 min-height 조정 ·
 * 바깥 클릭 / Esc / 초점이 메뉴 밖으로 나가면 닫기.
 * 원본과 다른 점: Home/End는 같은 단계 안에서 이동, Esc로 닫으면 1depth 버튼에 초점을 돌려준다,
 * "메인 메뉴" 이름을 ul이 아닌 nav 랜드마크에 붙인다,
 * 방향키가 축을 가른다(원본은 네 방향키가 모두 같은 단계의 이전·다음이다 — onKeydown 주석 참고).
 * - `aria-haspopup`을 쓰지 않는다. 그 값은 ARIA "메뉴"(role=menu/menuitem)를 뜻하는데 여기 열리는 것은
 *   평범한 링크 목록이라, 화면낭독기가 메뉴 조작법을 안내해도 실제로는 그렇게 움직이지 않는다(WCAG 4.1.2).
 *   APG disclosure navigation대로 aria-expanded + aria-controls만 쓴다.
 *   KRDS 원본 main_menu_pc.html·main_menu_mobile.html에는 이 속성이 없다 (실측 0건).
 * 기준: reference/krds-uiux/html/code/main_menu_pc.html, resources/scss/component/_main_menu.scss
 */
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  useId,
} from 'vue';

export interface MainMenuLink {
  label: string;
  href: string;
  /** 새 창 (target="_blank" title="새 창 열림") */
  external?: boolean;
  /** 현재 페이지 (.active + aria-current) */
  active?: boolean;
}

export interface MainMenuDescription {
  title: string;
  href: string;
  text: string;
  external?: boolean;
}

/** 2depth — items/descriptions가 있으면 오른쪽 목록을 여는 버튼, 없으면 바로가기 링크(.is-link) */
export interface MainMenuSub {
  label: string;
  /** 링크형이면 이동 주소, 목록형이면 제목 옆 "바로가기" 주소 */
  href?: string;
  external?: boolean;
  items?: MainMenuLink[];
  /** 설명형 목록 (.type-description) */
  descriptions?: MainMenuDescription[];
  /** between: 배너를 오른쪽에 둔다 */
  layout?: 'default' | 'between';
}

/** 1depth */
export interface MainMenuItem {
  label: string;
  /** 하위 메뉴 없이 바로 이동 (.is-link) */
  href?: string;
  /** 현재 대분류 강조 (.selected) */
  selected?: boolean;
  /** 왼쪽 2depth 목록 + 오른쪽 3depth (data-has-submenu) */
  children?: MainMenuSub[];
  /** 왼쪽 목록 없이 한 목록만 (.single-list) */
  list?: MainMenuSub;
}

export interface MainMenuProps {
  items: MainMenuItem[];
  /** nav 랜드마크 이름 */
  label?: string;
}

const props = withDefaults(defineProps<MainMenuProps>(), {
  label: '메인 메뉴',
});

defineSlots<{
  /** 하위 목록 배너 (.gnb-sub-banner). 주면 모든 목록에 렌더한다 */
  banner?: (scope: { item: MainMenuItem; sub: MainMenuSub }) => unknown;
}>();

const baseId = useId();
const navRef = ref<HTMLElement | null>(null);
const openIndex = ref<number | null>(null);
/** 1depth별 선택된 2depth (KRDS: 첫 항목 기본 선택) */
const activeSub = reactive<Record<number, number>>({});
const mainListRefs = ref<Record<number, HTMLElement | null>>({});
const mainListMinHeight = reactive<Record<number, string>>({});

const toggleId = (i: number) => `gnb-main-menu-${baseId}-${i}`;
const subId = (i: number, j: number) => `gnb-sub-menu-${baseId}-${i}-${j}`;

const hasDropdown = (item: MainMenuItem) =>
  !!(item.children?.length || item.list);
const isGroup = (sub: MainMenuSub) =>
  !!(sub.items?.length || sub.descriptions?.length);

props.items.forEach((item, i) => {
  const first = item.children?.findIndex(isGroup) ?? -1;
  if (first === 0) activeSub[i] = 0;
});

const setBodyState = (open: boolean) => {
  document.body.classList.toggle('is-gnb-web', open);
  const needsScroll = document.body.scrollHeight > window.innerHeight;
  document.body.classList.toggle('hasScrollY', open && needsScroll);
};

// 활성 하위 목록 높이에 맞춰 min-height 조정 (KRDS adjustSubMenuHeight)
const adjustHeight = async (i: number) => {
  await nextTick();
  const list = mainListRefs.value[i];
  const active = list?.querySelector<HTMLElement>('.gnb-sub-list.active');
  mainListMinHeight[i] = `${active?.scrollHeight ?? 0}px`;
};

const openMenu = (i: number) => {
  openIndex.value = i;
  setBodyState(true);
  adjustHeight(i);
};

const closeMenu = () => {
  if (openIndex.value === null) return;
  openIndex.value = null;
  setBodyState(false);
};

const toggleMain = (i: number) => {
  if (openIndex.value === i) closeMenu();
  else openMenu(i);
};

const selectSub = (i: number, j: number) => {
  activeSub[i] = j;
  adjustHeight(i);
};

const onDocumentClick = (event: MouseEvent) => {
  if (!navRef.value?.contains(event.target as Node)) closeMenu();
};

// Esc로 닫거나, Tab 등으로 초점이 메뉴 밖으로 나가면 닫는다 (KRDS keyup)
const onDocumentKeyup = (event: KeyboardEvent) => {
  if (openIndex.value === null) return;
  const insideMenu = navRef.value?.contains(event.target as Node);
  if (event.key === 'Escape' || event.key === 'Esc') {
    const index = openIndex.value;
    closeMenu();
    if (insideMenu) {
      navRef.value
        ?.querySelectorAll<HTMLElement>('.gnb-menu > li > .gnb-main-trigger')
        [index]?.focus();
    }
  } else if (!insideMenu) {
    closeMenu();
  }
};

const ARROW_KEYS = [
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'Home',
  'End',
];

const query = (root: ParentNode | null | undefined, selector: string) =>
  Array.from(root?.querySelectorAll<HTMLElement>(selector) ?? []);

/** 가로로 놓인 1depth 트리거 */
const mainTriggers = () =>
  query(navRef.value, '.gnb-menu > li > .gnb-main-trigger');
/** 패널 왼쪽 세로 목록의 2depth 트리거 */
const subTriggers = (panel: HTMLElement | null) =>
  query(panel, '.gnb-main-list > ul > li > .gnb-sub-trigger');
/** 3depth 목록에서 초점을 받는 것 — 제목 옆 "바로가기"도 포함한다 */
const leafLinks = (list: HTMLElement | null) => query(list, 'a[href]');

/** 끝에서 다음을 누르면 처음으로 돌아온다 (APG menubar 권고) */
const step = (row: HTMLElement[], from: HTMLElement, delta: number) => {
  const i = row.indexOf(from);
  return i === -1 ? undefined : row[(i + delta + row.length) % row.length];
};

/**
 * 방향키 · Home · End.
 *
 * **축을 가른다.** 1depth는 가로로 놓여 있으므로 `←→`가 형제 이동이고,
 * `↓`(`↑`)는 하위 메뉴를 **열면서 그 안으로 들어간다**. 패널 안은 세로로
 * 놓여 있으므로 `↑↓`가 형제 이동, `→`가 3depth 진입, `←`가 한 단계 위다.
 *
 * 왜 바꿨나 — KRDS 원본(`krds_mainMenuPC`)은 **네 방향키를 모두 "같은 단계의
 * 이전·다음"으로** 다룬다. 그래서 가로 메뉴에서 `↓`를 눌러도 하위가 열리지
 * 않고 옆으로 가, 키보드로는 메가메뉴 안을 방향키로 훑을 수 없었다
 * (2026-12-03 실측). APG menubar는 축을 가르도록 권고한다.
 *
 * `←`는 **닫지 않고 초점만 위로 올린다.** 닫는 것은 `Esc`가 맡는다 —
 * 둘을 겹치면 한 단계 뒤로 가려다 메뉴 전체가 사라진다.
 */
const onKeydown = (event: KeyboardEvent) => {
  if (!ARROW_KEYS.includes(event.key)) return;
  const target = event.target as HTMLElement;
  if (!navRef.value?.contains(target)) return;

  const li1 = target.closest<HTMLElement>('.gnb-menu > li');
  if (!li1?.parentElement) return;
  const index = Array.from(li1.parentElement.children).indexOf(li1);
  const trigger1 = li1.querySelector<HTMLElement>(':scope > .gnb-main-trigger');
  const panel = li1.querySelector<HTMLElement>(':scope > .gnb-toggle-wrap');

  const go = (el: HTMLElement | null | undefined) => {
    if (!el) return;
    event.preventDefault();
    el.focus();
  };

  // 1depth — 가로축
  if (target === trigger1) {
    const row = mainTriggers();
    switch (event.key) {
      case 'ArrowLeft':
        return go(step(row, target, -1));
      case 'ArrowRight':
        return go(step(row, target, 1));
      case 'Home':
        return go(row[0]);
      case 'End':
        return go(row[row.length - 1]);
      case 'ArrowUp':
      case 'ArrowDown': {
        if (!panel) return; // 바로 이동 링크에는 펼칠 것이 없다
        event.preventDefault();
        const last = event.key === 'ArrowUp';
        openMenu(index);
        nextTick(() => {
          const subs = subTriggers(panel);
          // 왼쪽 목록이 없는 단일 목록(.single-list)이면 링크로 바로 들어간다
          const row2 = subs.length ? subs : leafLinks(panel);
          (last ? row2[row2.length - 1] : row2[0])?.focus();
        });
        return;
      }
    }
    return;
  }

  // 2depth — 세로축
  if (target.classList.contains('gnb-sub-trigger')) {
    const row = subTriggers(panel);
    switch (event.key) {
      case 'ArrowUp':
        return go(step(row, target, -1));
      case 'ArrowDown':
        return go(step(row, target, 1));
      case 'Home':
        return go(row[0]);
      case 'End':
        return go(row[row.length - 1]);
      case 'ArrowLeft':
        return go(trigger1);
      case 'ArrowRight': {
        const j = row.indexOf(target);
        const list = target
          .closest('li')
          ?.querySelector<HTMLElement>(':scope > .gnb-sub-list');
        if (j === -1 || !list) return; // .is-link 2depth에는 3depth가 없다
        event.preventDefault();
        selectSub(index, j);
        nextTick(() => leafLinks(list)[0]?.focus());
        return;
      }
    }
    return;
  }

  // 3depth — 세로축
  const list = target.closest<HTMLElement>('.gnb-sub-list');
  if (!list) return;
  const row = leafLinks(list);
  switch (event.key) {
    case 'ArrowUp':
      return go(step(row, target, -1));
    case 'ArrowDown':
      return go(step(row, target, 1));
    case 'Home':
      return go(row[0]);
    case 'End':
      return go(row[row.length - 1]);
    case 'ArrowLeft':
      // single-list에는 2depth 트리거가 없다 — 그때는 1depth로 올라간다
      return go(
        list.parentElement?.querySelector<HTMLElement>(
          ':scope > .gnb-sub-trigger'
        ) ?? trigger1
      );
  }
};

onMounted(() => {
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('keyup', onDocumentKeyup);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick);
  document.removeEventListener('keyup', onDocumentKeyup);
  if (openIndex.value !== null) setBodyState(false);
});

const backdropActive = computed(() => openIndex.value !== null);

const linkAttrs = (link: { href?: string; external?: boolean }) => ({
  href: link.href,
  target: link.external ? '_blank' : undefined,
  title: link.external ? '새 창 열림' : undefined,
  rel: link.external ? 'noopener noreferrer' : undefined,
});

defineExpose({ close: closeMenu, open: openMenu });
</script>

<template>
  <nav
    ref="navRef"
    class="krds-main-menu"
    :aria-label="label"
    @keydown="onKeydown"
  >
    <div class="inner">
      <ul class="gnb-menu">
        <li v-for="(item, i) in items" :key="`${i}-${item.label}`">
          <!-- 1depth: 바로 이동 -->
          <a
            v-if="!hasDropdown(item)"
            :href="item.href"
            :class="[
              'gnb-main-trigger',
              'is-link',
              { selected: item.selected },
            ]"
            :aria-current="item.selected ? 'page' : undefined"
            data-trigger="gnb"
          >
            {{ item.label }}
          </a>
          <template v-else>
            <button
              type="button"
              :class="[
                'gnb-main-trigger',
                { active: openIndex === i, selected: item.selected },
              ]"
              :aria-controls="toggleId(i)"
              :aria-expanded="openIndex === i ? 'true' : 'false'"
              data-trigger="gnb"
              @click="toggleMain(i)"
            >
              {{ item.label }}
            </button>
            <div
              :id="toggleId(i)"
              :class="['gnb-toggle-wrap', { 'is-open': openIndex === i }]"
            >
              <!-- 왼쪽 2depth 목록 + 오른쪽 3depth -->
              <div
                v-if="item.children?.length"
                :ref="(el) => (mainListRefs[i] = el as HTMLElement | null)"
                class="gnb-main-list"
                data-has-submenu="true"
                :style="
                  mainListMinHeight[i]
                    ? { minHeight: mainListMinHeight[i] }
                    : undefined
                "
              >
                <ul>
                  <li
                    v-for="(sub, j) in item.children"
                    :key="`${j}-${sub.label}`"
                  >
                    <template v-if="isGroup(sub)">
                      <button
                        type="button"
                        :class="[
                          'gnb-sub-trigger',
                          { active: activeSub[i] === j },
                        ]"
                        :aria-controls="subId(i, j)"
                        :aria-expanded="activeSub[i] === j ? 'true' : 'false'"
                        data-trigger="gnb"
                        @click="selectSub(i, j)"
                      >
                        {{ sub.label }}
                      </button>
                      <div
                        :id="subId(i, j)"
                        :class="[
                          'gnb-sub-list',
                          {
                            between: sub.layout === 'between',
                            active: activeSub[i] === j,
                          },
                        ]"
                      >
                        <div class="gnb-sub-content">
                          <h2 class="sub-title">
                            <template v-if="sub.href">
                              {{ sub.label }}
                              <a
                                v-bind="linkAttrs(sub)"
                                class="krds-btn link basic small"
                              >
                                <span class="underline">바로가기</span>
                                <span class="sr-only"> {{ sub.label }}</span>
                                <i
                                  class="svg-icon ico-angle right"
                                  aria-hidden="true"
                                ></i>
                              </a>
                            </template>
                            <span v-else>{{ sub.label }}</span>
                          </h2>
                          <ul
                            v-if="sub.descriptions?.length"
                            class="type-description"
                          >
                            <li
                              v-for="desc in sub.descriptions"
                              :key="desc.title"
                            >
                              <h3 class="tit">
                                <a v-bind="linkAttrs(desc)">
                                  {{ desc.title }}
                                  <i
                                    v-if="desc.external"
                                    class="svg-icon ico-go"
                                    aria-hidden="true"
                                  ></i>
                                </a>
                              </h3>
                              <p class="txt">{{ desc.text }}</p>
                            </li>
                          </ul>
                          <ul v-else>
                            <li v-for="link in sub.items" :key="link.label">
                              <a
                                v-bind="linkAttrs(link)"
                                :class="{ active: link.active }"
                                :aria-current="link.active ? 'page' : undefined"
                              >
                                {{ link.label }}
                              </a>
                            </li>
                          </ul>
                        </div>
                        <div v-if="$slots.banner" class="gnb-sub-banner">
                          <slot name="banner" :item="item" :sub="sub" />
                        </div>
                      </div>
                    </template>
                    <a
                      v-else
                      v-bind="linkAttrs(sub)"
                      :class="[
                        'gnb-sub-trigger',
                        'is-link',
                        { 'external-link': sub.external },
                      ]"
                      data-trigger="gnb"
                    >
                      {{ sub.label }}
                    </a>
                  </li>
                </ul>
              </div>
              <!-- 왼쪽 목록 없는 단일 목록 -->
              <div v-else-if="item.list" class="gnb-main-list">
                <div
                  :class="[
                    'gnb-sub-list',
                    'single-list',
                    { between: item.list.layout === 'between' },
                  ]"
                >
                  <div class="gnb-sub-content">
                    <h2 class="sub-title">
                      <span>{{ item.list.label }}</span>
                    </h2>
                    <ul>
                      <li v-for="link in item.list.items" :key="link.label">
                        <a
                          v-bind="linkAttrs(link)"
                          :class="{ active: link.active }"
                          :aria-current="link.active ? 'page' : undefined"
                        >
                          {{ link.label }}
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div v-if="$slots.banner" class="gnb-sub-banner">
                    <slot name="banner" :item="item" :sub="item.list" />
                  </div>
                </div>
              </div>
            </div>
          </template>
        </li>
      </ul>
    </div>
    <Teleport to="body">
      <div :class="['gnb-backdrop', { active: backdropActive }]"></div>
    </Teleport>
  </nav>
</template>
