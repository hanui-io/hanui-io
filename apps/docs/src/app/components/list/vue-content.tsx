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
 * `/components/list`의 **Vue 개요**(컴포넌트 이름은 TextList).
 * `WhenVueApi` 안에서만 그려진다. 규격은 docs/component-doc-page.md.
 */
export function TextListVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          공공기관 안내문의 <strong>유의 사항</strong>·
          <strong>구비 서류</strong>
          처럼 항목을 늘어놓는 목록입니다. 3단계까지 중첩하고, 단계마다 모양이
          달라집니다.
        </Body>
        <VuePreview
          slug="text-list"
          title="TextList 컴포넌트 미리보기"
          minHeight={260}
        />
        <div className="mt-4">
          <CodeBlock language="vue" code={`<TextList :items="items" />`} />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="text-list" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          항목은 <Code>items</Code>로 줍니다. 하위 목록은{' '}
          <Code>items[].items</Code>, 보조 설명은 <Code>note</Code>입니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { TextList, type TextListItem } from '@hanui/vue';

const items: TextListItem[] = [
  {
    text: '신청 자격을 확인합니다',
    note: '만 19세 이상 세대주만 신청할 수 있습니다.',
    items: [{ text: '주민등록상 세대주' }],
  },
  { text: '구비 서류를 준비합니다' },
];
</script>

<template>
  <TextList :items="items" />
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>모양은 네 가지입니다</strong> — <Code>dot</Code>(점,
              기본)·<Code>dash</Code>(하이픈)·<Code>hollow</Code>(빈 원)·
              <Code>ordered</Code>(번호). 중첩할 때 따로 주지 않으면{' '}
              <strong>점 → 하이픈 → 빈 원</strong> 순서로 내려갑니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading level="h3" title="번호 목록" />
          <Body className="leading-relaxed mb-3">
            단계마다 <Code>1.</Code> → <Code>a.</Code> → <Code>①</Code>로
            매깁니다(KRDS 예제가 쓰는 순서).{' '}
            <strong>번호는 데이터에서 자동으로 나옵니다</strong> — 아래 버튼으로
            항목을 중간에 끼워 보세요.
          </Body>
          <VuePreview
            slug="text-list-ordered"
            title="TextList 번호 목록 미리보기"
            minHeight={300}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<TextList :items="items" marker="ordered" />`}
            />
          </div>
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="항목마다 다른 모양" />
          <Body className="leading-relaxed mb-3">
            항목에 <Code>marker</Code>를 주면 그 항목의 하위 목록만 모양이
            바뀝니다.
          </Body>
          <CodeBlock
            language="ts"
            code={`const items = [
  {
    text: '제출 서류',
    marker: 'ordered',
    items: [{ text: '신분증' }, { text: '주민등록등본' }],
  },
  { text: '문의: 1533-3713' },
];`}
          />
        </Subsection>
      </Section>

      {/* 5. 접근성 */}
      <Section level="h2">
        <Heading level="h2" id="accessibility" title="접근성" />
        <Card variant="filled">
          <CardBody>
            <List>
              <ListItem>
                번호 목록만 <Code>&lt;ol&gt;</Code>로 냅니다. 나머지는{' '}
                <Code>&lt;ul&gt;</Code>입니다 —{' '}
                <strong>
                  순서가 없는 내용을 순서가 있는 것처럼 읽히게 하지 않습니다
                </strong>
                .
              </ListItem>
              <ListItem>
                눈에 보이는 번호(<Code>1.</Code>, <Code>①</Code>)를{' '}
                <strong>보조기술에서 숨기지 않았습니다.</strong> 공공문서에서
                번호는 부르는 이름이기 때문입니다 — &ldquo;①번 항목을
                보세요&rdquo;. 숨기면 화면낭독기 사용자만 그 이름을 못 듣습니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>

        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <List>
                <ListItem>
                  <strong>
                    <Code>&lt;ol&gt;</Code>인데 번호를 글자로 박았습니다.
                  </strong>{' '}
                  KRDS 전역 설정이 <Code>list-style: none</Code>이라 브라우저가
                  번호를 매기지 않습니다. 글자를 빠뜨리면{' '}
                  <strong>번호가 아예 안 보이고</strong>, 항목을 중간에 끼우면
                  뒤 번호를 전부 손으로 고쳐야 했습니다.
                </ListItem>
                <ListItem>
                  <strong>
                    <Code>.decimal</Code>이라는 이름이 숫자가 아니라 점을
                    냅니다.
                  </strong>{' '}
                  재 보면 6×6px 원입니다. 이름만 보고 번호 목록이라 생각하면
                  틀립니다. 그래서 이 컴포넌트는 <Code>dot</Code>으로 부릅니다
                  (내보내는 클래스는 모양이 바뀌지 않도록 원본 그대로입니다).
                </ListItem>
                <ListItem>
                  <strong>4단계부터는 더 들어가지 않습니다.</strong> KRDS
                  스타일이 3단계까지입니다. 재 보면 4단계가 3단계와 글자
                  크기·여백이 같습니다. 개발 중에 경고합니다.
                </ListItem>
              </List>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
