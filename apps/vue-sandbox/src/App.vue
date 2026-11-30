<script setup lang="ts">
/**
 * 두 CSS 방식이 같은 화면을 내는지 눈으로 보는 앱.
 *
 * `/`(index.html)는 전체 묶음, `/split.html`은 컴포넌트별 CSS를 싣는다.
 * 같은 컴포넌트를 쓰므로 **두 쪽이 달라 보이면 매핑이 빠진 것**이다.
 *
 * 컴포넌트를 더할 때는 `src/main-split.ts`에 그 CSS 한 줄도 같이 더해야 한다.
 */
import { inject, ref } from 'vue';
import {
  Badge,
  Breadcrumb,
  Button,
  CheckArea,
  Checkbox,
  FormField,
  Identifier,
  Input,
  Masthead,
  Pagination,
  Radio,
  Select,
  SkipLink,
  Spinner,
  Tab,
  Table,
  Textarea,
} from '@hanui/vue';
import type { ButtonSize, ButtonVariant } from '@hanui/vue';

const cssMode = inject<string>('cssMode', '(알 수 없음)');

const count = ref(0);
const lastClicked = ref('없음');

const variants: ButtonVariant[] = ['primary', 'secondary', 'tertiary', 'text', 'link'];
const sizes: ButtonSize[] = ['xsmall', 'small', 'medium', 'large', 'xlarge'];

function handleClick(label: string) {
  count.value += 1;
  lastClicked.value = label;
}

const name = ref('');
const memo = ref('');
const sort = ref('new');
const agreed = ref<unknown[]>([]);
const method = ref('parcel');
const page = ref(1);
const tab = ref('edit');
</script>

<template>
  <SkipLink :links="[{ target: 'main', label: '본문 바로가기' }]" />
  <Masthead />

  <main id="main" class="container">
    <header class="page-header">
      <p class="mode">
        지금 불러온 CSS: <strong>{{ cssMode }}</strong>
      </p>
      <Breadcrumb :items="[{ label: '홈', href: '/' }, { label: '컴포넌트 확인' }]" />
      <h1>HANUI Vue 샌드박스</h1>
      <p class="status">
        클릭 횟수: <strong>{{ count }}</strong> / 마지막 클릭:
        <strong>{{ lastClicked }}</strong>
      </p>
    </header>

    <section class="section">
      <h2>Button — Variant</h2>
      <div class="row">
        <Button
          v-for="variant in variants"
          :key="variant"
          :variant="variant"
          @click="handleClick(`variant=${variant}`)"
        >
          {{ variant }}
        </Button>
      </div>
    </section>

    <section class="section">
      <h2>Button — Size</h2>
      <div class="row align-center">
        <Button
          v-for="size in sizes"
          :key="size"
          variant="primary"
          :size="size"
          @click="handleClick(`size=${size}`)"
        >
          {{ size }}
        </Button>
      </div>
    </section>

    <section class="section">
      <h2>Button — 상태 및 링크</h2>
      <div class="row align-center">
        <Button variant="primary" disabled>disabled primary</Button>
        <Button variant="secondary" disabled>disabled secondary</Button>
        <Button
          variant="link"
          href="https://vue.hanui.io/docs/quick-start"
          target="_blank"
          rel="noopener noreferrer"
        >
          공식 문서 링크
        </Button>
      </div>
    </section>

    <section class="section">
      <h2>Badge · Spinner</h2>
      <div class="row align-center">
        <Badge>기본</Badge>
        <Badge variant="bg" color="danger">마감</Badge>
        <Badge variant="bg-light" color="success">진행중</Badge>
        <Badge :count="12" label="읽지 않은 알림" />
        <Spinner label="불러오는 중" />
      </div>
    </section>

    <section class="section">
      <h2>폼</h2>
      <FormField label="이름" required>
        <Input v-model="name" placeholder="이름을 입력하세요" />
      </FormField>

      <FormField label="문의 내용">
        <Textarea v-model="memo" :rows="3" />
      </FormField>

      <FormField label="분류">
        <Select
          :options="[
            { label: '선택하세요', value: '' },
            { label: '민원', value: 'civil' },
            { label: '제안', value: 'idea' },
          ]"
        />
      </FormField>

      <CheckArea legend="정렬 기준" name="sort" column>
        <Radio v-model="sort" value="new" label="최신순" />
        <Radio v-model="sort" value="view" label="조회순" />
      </CheckArea>

      <CheckArea legend="받을 알림" column>
        <Checkbox v-model="agreed" value="notice" label="공지사항" />
        <Checkbox v-model="agreed" value="comment" label="댓글 알림" />
      </CheckArea>

      <CheckArea legend="배송 방법" name="delivery" chip-wrap>
        <Radio v-model="method" value="parcel" label="택배" chip />
        <Radio v-model="method" value="visit" label="방문 수령" chip />
      </CheckArea>
    </section>

    <section class="section">
      <h2>Tab</h2>
      <Tab
        v-model="tab"
        :items="[
          { label: '편집', value: 'edit', panelLabel: '편집 영역' },
          { label: '미리보기', value: 'preview', panelLabel: '미리보기 영역' },
        ]"
        label="편집 방식"
      >
        <template #panel-0>편집 화면이 들어갑니다.</template>
        <template #panel-1>미리보기 화면이 들어갑니다.</template>
      </Tab>
    </section>

    <section class="section">
      <h2>Table · Pagination</h2>
      <Table>
        <thead>
          <tr>
            <th scope="col">제목</th>
            <th scope="col">작성일</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2026년 민원 처리 안내</td>
            <td>2026-12-01</td>
          </tr>
          <tr>
            <td>누리집 점검 공지</td>
            <td>2026-11-28</td>
          </tr>
        </tbody>
      </Table>
      <Pagination v-model="page" :total-pages="5" />
    </section>
  </main>

  <Identifier text="이 사이트는 대한민국 공식 전자정부 누리집입니다." />
</template>

<style scoped>
.container {
  max-width: 96rem;
  margin: 0 auto;
  padding: 4.8rem 2.4rem;
}

.page-header {
  margin-bottom: 4rem;
}

.page-header h1 {
  font-size: 3.2rem;
  margin: 1.2rem 0;
}

.mode {
  margin: 0 0 1.6rem;
  padding: 1.2rem 1.6rem;
  border-radius: var(--krds-radius-medium3);
  background-color: var(--krds-light-color-surface-information-subtler);
}

.status {
  margin: 0;
  color: var(--krds-light-color-text-subtle);
}

.section {
  margin-bottom: 3.6rem;
}

.section h2 {
  font-size: 2rem;
  margin: 0 0 1.6rem;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;
}

.align-center {
  align-items: center;
}
</style>
