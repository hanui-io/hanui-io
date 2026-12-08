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
 * `/components/badge`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function BadgeVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          상태나 분류를 한 낱말로 보여주는 꼬리표입니다. 꼴이 셋(
          <Code>outline</Code>·<Code>bg</Code>·<Code>bg-light</Code>)이고 색이
          아홉입니다.
        </Body>
        <VuePreview
          slug="badge"
          title="Badge 컴포넌트 미리보기"
          minHeight={64}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Badge variant="bg">접수중</Badge>
<Badge variant="bg-light" color="success">완료</Badge>
<Badge variant="outline" color="danger">마감</Badge>`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="badge" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          한 목록 안에서는 <strong>꼴을 하나로 고정하고 색만 바꿉니다.</strong>{' '}
          꼴이 섞이면 테두리형과 배경형이 다른 뜻으로 읽힙니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { Badge } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/badge.css';
</script>

<template>
  <Badge color="primary">접수중</Badge>
  <Badge color="gray">마감</Badge>
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                <Code>size</Code>는 <Code>large</Code>만 실제로 커집니다.
              </strong>{' '}
              KRDS CSS가 <Code>small</Code>·<Code>medium</Code>에 크기 규칙을
              주지 않습니다 — 클래스만 붙고 모양은 기본과 같습니다. 원본 예제를
              그대로 옮길 수 있게 받아두었을 뿐입니다.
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
            title="숫자와 점"
            description="count를 주면 숫자형, dot을 주면 점형입니다. 둘 다 label이 필요합니다."
          />
          <VuePreview
            slug="badge-count"
            title="숫자형·점형 Badge 미리보기"
            minHeight={64}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<Badge :count="12" label="읽지 않은 알림" />
<Badge :count="1200" label="읽지 않은 쪽지" />  <!-- 999+ -->
<Badge dot color="danger" label="새 글" />`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            <Code>max</Code>(기본 999)를 넘으면 <Code>999+</Code>로 줄여 씁니다.
            자리 수가 늘어 옆 글자를 밀어내지 않게 하려는 것입니다.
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
                <strong>색만으로 뜻을 전하지 않습니다(WCAG 1.4.1).</strong> 빨간
                배지는 글자가 &ldquo;마감&rdquo;이어야 합니다 — 색이 안 보이는
                사람에게도 같은 내용이 남아야 합니다.
              </ListItem>
              <ListItem>
                <Code>dot</Code>은 글자가 없으므로 <Code>label</Code>이{' '}
                <strong>필수</strong>입니다. 없으면 화면낭독기에 아무것도 읽히지
                않습니다.
              </ListItem>
              <ListItem>
                <Code>count</Code>만 있으면 &ldquo;12&rdquo;라고만 읽힙니다.{' '}
                <Code>label=&quot;읽지 않은 알림&quot;</Code>처럼 무엇의
                숫자인지 적습니다.
              </ListItem>
              <ListItem>
                고대비 모드(
                <Code>data-krds-mode=&quot;high-contrast&quot;</Code>)에서 색이
                바뀝니다. 글자 대비가 유지되므로 그대로 읽힙니다.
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
                  <Code>label</Code>(sr-only)을 더했습니다.
                </strong>{' '}
                KRDS 원본의 숫자형·점형 배지에는 설명이 없어, 화면낭독기로는
                숫자만 들리거나 아무것도 들리지 않았습니다. 마크업 자체는 원본
                그대로입니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
