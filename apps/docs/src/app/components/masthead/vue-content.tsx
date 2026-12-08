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
 * `/components/masthead`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function MastheadVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          공식 누리집임을 알리는 띠입니다. 화면 맨 위, 머리글보다 앞에 옵니다.
          태극기는 이미지가 아니라 <Code>.nuri-txt::before</Code>의 CSS
          아이콘이라 따로 파일을 넣지 않아도 됩니다.
        </Body>
        <VuePreview
          slug="masthead"
          title="Masthead 컴포넌트 미리보기"
          minHeight={48}
        />
        <div className="mt-4">
          <CodeBlock language="vue" code={`<Masthead />`} />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="masthead" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          <strong>레이아웃에 한 번만 둡니다.</strong> KRDS CSS가 id 선택자(
          <Code>#krds-masthead</Code>)입니다. 자리는{' '}
          <strong>SkipLink 다음, Header 앞</strong>입니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<template>
  <SkipLink />
  <Masthead />
  <Header :items="menu" />

  <main id="main-content">
    <slot />
  </main>
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>문구는 웬만하면 그대로 둡니다.</strong> <Code>text</Code>
              로 바꿀 수 있지만, 이 띠는 &ldquo;지금 보고 있는 곳이 공식
              누리집&rdquo;이라는 신호입니다. 기관마다 말이 다르면 신호 구실을
              못 합니다. 다국어 누리집에서 번역할 때 정도에 씁니다.
            </Body>
          </CardBody>
        </Card>
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<!-- 영문 누리집 -->
<Masthead text="This is an official website of the Republic of Korea." />`}
          />
        </div>
      </Section>

      {/* 5. 접근성 */}
      <Section level="h2">
        <Heading level="h2" id="accessibility" title="접근성" />
        <Card variant="filled">
          <CardBody>
            <List>
              <ListItem>
                글자는 <strong>진짜 텍스트</strong>입니다. 이미지로 만든 띠와
                달리 확대해도 깨지지 않고 화면낭독기가 그대로 읽습니다.
              </ListItem>
              <ListItem>
                태극기는 장식이라 배경 아이콘(<Code>::before</Code>)입니다. 읽을
                내용이 없으므로 화면낭독기가 지나갑니다 — 맞는 처리입니다.
              </ListItem>
              <ListItem>
                고대비 모드(
                <Code>data-krds-mode=&quot;high-contrast&quot;</Code>
                )에서 배경색이 바뀝니다. 색만으로 뜻을 전하지 않으므로 그대로
                읽힙니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed">
                <strong>없습니다 — 마크업이 원본 그대로입니다.</strong> 다만
                알아둘 것이 하나 있습니다. 바깥의 <Code>.toggle-wrap</Code>·
                <Code>.toggle-head</Code>는 펼침 영역을 염두에 둔 이름인데{' '}
                <strong>KRDS에 그 펼침 부분이 없습니다.</strong>{' '}
                <Code>.toggle-body</Code> CSS는 있지만 쓰는 마크업이 없고, 원본
                SCSS에 작성자가 <Code>{'// 마크업 삭제여부 결정해야함'}</Code>
                이라고 적어뒀습니다. 지우지 않고 원본대로 둡니다 — KRDS가 나중에
                채우면 그대로 따라갑니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
