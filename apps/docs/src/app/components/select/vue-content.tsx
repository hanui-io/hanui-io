'use client';

import {
  PageSection as Section,
  Heading,
  Subsection,
  Installation,
  VuePreview,
  CodeBlock,
} from '@/components/content';
import { Body, Card, CardBody, Code, List, ListItem } from '@hanui/react';

/**
 * `/components/select`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function SelectVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          <strong>
            네이티브 <Code>&lt;select&gt;</Code>를 그대로 씁니다.
          </strong>{' '}
          그래서 키보드·화면낭독기·모바일 선택기는 브라우저가 맡습니다 — 직접
          만든 드롭다운이 늘 놓치는 부분입니다. 이 컴포넌트는 v-model·크기·
          선택완료 표시·FormField 연결만 맡습니다.
        </Body>
        <VuePreview
          slug="select"
          title="Select 컴포넌트 미리보기"
          minHeight={120}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Select
  v-model="sido"
  aria-label="시·도"
  placeholder="시·도를 고르세요"
  :options="options"
  required
/>`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="select" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          선택지는 <Code>options</Code> 배열로 주거나 기본 슬롯에{' '}
          <Code>&lt;option&gt;</Code>을 직접 넣습니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { ref } from 'vue';
import { Select } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/select.css';

const sido = ref('');
const options = [
  { value: 'seoul', label: '서울특별시' },
  { value: 'busan', label: '부산광역시' },
  { value: 'dokdo', label: '울릉군 (접수 마감)', disabled: true },
];
</script>

<template>
  <Select v-model="sido" aria-label="시·도" placeholder="시·도를 고르세요" :options="options" />
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                단독으로 쓸 때는 <Code>aria-label</Code>로 이름을 주세요.
              </strong>{' '}
              <Code>title</Code>만으로는 부족합니다. FormField 안이면 레이블이
              이름이 되므로 적지 않아도 됩니다.
            </Body>
            <Body className="leading-relaxed mt-3">
              <Code>placeholder</Code>를 주면 맨 앞에{' '}
              <Code>&lt;option value=&quot;&quot;&gt;</Code>가 생깁니다.{' '}
              <Code>required</Code>면 그 항목은 고를 수 없게 되어,{' '}
              <strong>안내 문구를 남겨 둔 채로는 제출되지 않습니다.</strong>
            </Body>
          </CardBody>
        </Card>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading
            level="h3"
            title="목록 정렬용"
            description="variant='sort'는 테두리가 없고 기본 크기가 medium입니다. 게시판 머리의 '최신순 / 조회순'처럼 목록을 다시 그리는 선택에 씁니다."
          />
          <VuePreview
            slug="select-sort"
            title="정렬용 Select 미리보기"
            minHeight={90}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<Select
  v-model="sort"
  variant="sort"
  aria-label="목록 정렬 기준"
  :options="[
    { value: 'latest', label: '최신순' },
    { value: 'views', label: '조회순' },
  ]"
/>`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            폼에 담겨 제출되는 값이 아닙니다. 그래서{' '}
            <strong>
              선택완료 색(<Code>completed</Code>)이 붙지 않습니다
            </strong>{' '}
            — 정렬 선택은 늘 무언가가 골라져 있어, 고른 것과 안 고른 것을 색으로
            가를 일이 없습니다.
          </Body>
        </Subsection>
      </Section>

      {/* 5. 접근성 */}
      <Section level="h2">
        <Heading level="h2" id="accessibility" title="접근성" />
        <Card variant="filled">
          <CardBody>
            <List>
              <ListItem>
                네이티브 요소라{' '}
                <strong>
                  키보드 조작과 화면낭독기 읽기를 브라우저가 맡습니다.
                </strong>{' '}
                모바일에서는 그 기기의 선택기가 뜹니다.
              </ListItem>
              <ListItem>
                단독으로 쓸 때는 <Code>aria-label</Code>이 필요합니다. 없으면
                이름 없는 컨트롤이 됩니다.
              </ListItem>
              <ListItem>
                FormField 안에서는 <Code>aria-describedby</Code>·
                <Code>aria-invalid</Code>·<Code>aria-required</Code>가 자동으로
                이어집니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed">
                <strong>
                  <Code>option</Code>마다 <Code>selected</Code>를 붙입니다.
                </strong>{' '}
                <Code>select</Code>의 <Code>value</Code>는 DOM 속성이라 HTML에
                남지 않습니다. 서버 렌더링(SSR)을 쓰면{' '}
                <strong>JS가 실행되기 전까지 첫 항목이 선택돼 보입니다</strong>{' '}
                — 고른 값이 잠깐 다른 값으로 보이는 셈입니다. 속성으로 박아 두면
                그 사이에도 맞는 값이 보입니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
