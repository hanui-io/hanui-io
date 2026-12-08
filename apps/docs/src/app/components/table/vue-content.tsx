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
 * `/components/table`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function TableVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          KRDS 표는 <strong>JS 동작이 없는 순수 마크업</strong>입니다. 이
          컴포넌트는 <Code>columns</Code>·<Code>rows</Code>로 caption·colgroup·
          thead·tbody를 만들고, 가로 스크롤 영역의 키보드 접근만 보탭니다.
        </Body>
        <VuePreview
          slug="table"
          title="Table 컴포넌트 미리보기"
          minHeight={220}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Table
  caption="공지사항 목록 — 번호, 제목, 담당부서, 등록일"
  :columns="columns"
  :rows="rows"
  row-key="no"
/>`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="table" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Card variant="filled" className="mb-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                <Code>caption</Code>은 반드시 넣으세요.
              </strong>{' '}
              KRDS reset이 화면에서 감추지만(<Code>legend</Code>와 같은 규칙)
              표의 <strong>이름</strong>입니다. 없으면 화면낭독기 사용자는 표를
              만났을 때 <strong>무슨 표인지 알 수 없습니다.</strong>
            </Body>
          </CardBody>
        </Card>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { Table } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/table.css';

const columns = [
  { key: 'no', label: '번호', width: '10%' },
  { key: 'title', label: '제목', rowHeader: true },  // <th scope="row">
  { key: 'date', label: '등록일', width: '18%' },
];

const rows = [
  { no: 128, title: '2027년 주거급여 신청 안내', date: '2026-12-01' },
];
</script>

<template>
  <Table caption="공지사항 목록" :columns="columns" :rows="rows" row-key="no" />
</template>`}
        />
        <Body className="leading-relaxed mt-3">
          <Code>rowHeader: true</Code>를 준 열은{' '}
          <Code>&lt;th scope=&quot;row&quot;&gt;</Code>로 나갑니다. 그래야 셀을
          읽을 때 열 제목과 <strong>행 제목이 함께</strong> 읽힙니다 — 표를 한
          칸씩 더듬는 사람에게는 그것이 위치를 아는 단서입니다.
        </Body>
        <Body className="leading-relaxed mt-3">
          <Code>columns</Code> 없이 기본 슬롯에 colgroup·thead·tbody를 직접
          넣어도 됩니다. 셀 하나하나를 손으로 꾸며야 할 때 씁니다.
        </Body>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading
            level="h3"
            title="가로로 넓은 표"
            description="열이 많아 한 화면에 안 들어갈 때 scroll을 줍니다. mobScroll은 좁은 화면에서만 같은 일을 합니다."
          />
          <VuePreview
            slug="table-scroll"
            title="가로 스크롤 Table 미리보기"
            minHeight={240}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<Table caption="사업 현황" :columns="columns" :rows="rows" row-key="no" scroll />`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            위 미리보기는 <strong>좌우로 밀 수 있습니다.</strong> 틀에{' '}
            <Code>role=&quot;region&quot;</Code>과{' '}
            <Code>tabindex=&quot;0&quot;</Code>이 붙어{' '}
            <strong>키보드만으로도 밀립니다</strong> — 이것이 없으면 마우스·
            터치를 쓰지 않는 사람은 오른쪽 열을 영영 보지 못합니다.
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
                <Code>caption</Code>이 표의 이름입니다. 화면에서는 감춰지지만
                화면낭독기가 읽습니다.
              </ListItem>
              <ListItem>
                열 제목은 <Code>&lt;th scope=&quot;col&quot;&gt;</Code>, 행
                제목은 <Code>&lt;th scope=&quot;row&quot;&gt;</Code>로 나갑니다.
                셀을 읽을 때 어느 행·열인지 함께 읽힙니다.
              </ListItem>
              <ListItem>
                스크롤 영역은 <Code>role=&quot;region&quot;</Code>이고 이름은{' '}
                <Code>caption</Code>에서 가져옵니다.
              </ListItem>
              <ListItem>
                행이 없으면 <Code>emptyText</Code>를 보여줍니다. 빈 표를 그대로
                두면 <strong>읽히지 않은 것인지 없는 것인지</strong> 알 수
                없습니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed">
                <strong>가로 스크롤을 키보드로 밀 수 있게 했습니다.</strong>{' '}
                KRDS <Code>table.html</Code>의 스크롤 틀은 단순한{' '}
                <Code>&lt;div&gt;</Code>라, 초점이 들어가지 않아{' '}
                <strong>키보드만으로는 가려진 열에 닿을 수 없었습니다</strong>
                (WCAG 2.1.1). <Code>role=&quot;region&quot;</Code>과{' '}
                <Code>tabindex=&quot;0&quot;</Code>을 더했습니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
