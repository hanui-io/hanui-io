<script setup lang="ts">
/**
 * 한 목록만 — `children` 대신 `list`를 주면 왼쪽 2depth 칸 없이 그린다
 * (`.single-list`).
 *
 * 메뉴가 얕은 기관에 쓴다. `children`과 `list`를 같이 주면 `children`이
 * 이긴다(`v-if` → `v-else-if`).
 *
 * `banner` 슬롯도 함께 보인다. 슬롯을 주면 **모든 목록에** 그려지므로,
 * 목록마다 다른 내용을 넣으려면 슬롯이 받는 `item`·`sub`로 갈라 쓴다.
 * 배너 안에 `krds-badge`를 쓰면 `badge.css`가 필요하다 — 이 컴포넌트가
 * 주는 것이 아니라 쓰는 쪽이 넣는 것이라서다.
 *
 * **미리보기 높이를 넉넉히 잡아야 한다.** 펼침 영역은
 * `max-height: calc(70vh - 17rem)`이고(`_main_menu.scss`), `vh`는 iframe의
 * 높이다. 틀이 243px보다 낮으면 그 값이 음수가 되어 **메뉴가 열려도 높이가
 * 0이다** — 2026-12-03에 실제로 그렇게 보였다(aria-expanded는 true인데 화면은
 * 그대로). 실제 페이지에서는 마스트헤드·머리글이 위에 있고 창이 훨씬 높아
 * 생기지 않는 일이라 KRDS 결함으로 보지 않는다.
 *
 * 그래서 **뜨자마자 첫 메뉴를 열어 둔다.** 닫힌 채로 두면 높은 틀에 빈 칸만
 * 남고, 정작 보여줘야 할 펼친 모습은 눌러야 나온다.
 */
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/main-menu.css';
import '@hanui/vue/styles/button.css';
import '@hanui/vue/styles/badge.css';

import { onMounted, ref } from 'vue';
import { MainMenu } from '@hanui/vue';
import type { MainMenuItem } from '@hanui/vue';

const items: MainMenuItem[] = [
  {
    label: '정보공개',
    list: {
      label: '정보공개',
      items: [
        { label: '사전정보공표', href: '/open/advance' },
        { label: '공공데이터 개방', href: '/open/data' },
        { label: '예산·결산', href: '/open/budget', active: true },
        { label: '계약 정보', href: '/open/contract' },
      ],
      // between: 배너를 오른쪽 끝으로 민다
      layout: 'between',
    },
  },
  { label: '참여·신고', href: '/participate' },
];

const menu = ref<InstanceType<typeof MainMenu> | null>(null);
onMounted(() => menu.value?.open(0));
</script>

<template>
  <div class="preview-root">
    <MainMenu ref="menu" :items="items" label="주메뉴">
      <template #banner="{ sub }">
        <span class="krds-badge bg-secondary">신규</span>
        <p class="banner-txt">{{ sub.label }} 2026년 자료가 올라왔습니다.</p>
      </template>
    </MainMenu>
  </div>
</template>

<style scoped>
.preview-root {
  padding: 24px 0 0;
}
.banner-txt {
  margin: 8px 0 0;
  font-size: 1.4rem;
}

/*
  **미리보기 전용 보정.** MainMenu를 Header 밖에 홀로 두면 **자기 배경막에
  덮인다** — `.gnb-backdrop`이 `z-index: 60`인데 `.krds-main-menu` 자체에는
  z-index가 없고, 실제 페이지에서는 이 메뉴를 품는 `#krds-header`의
  `z-index: 70`이 띄워주기 때문이다(2026-12-03 실측).
  쓰는 쪽은 Header 안에 두면 되므로 컴포넌트는 손대지 않았다.
  기록: docs/project-notes/krds-source-audit.md
*/
.preview-root :deep(.krds-main-menu) {
  z-index: 70;
}
</style>
