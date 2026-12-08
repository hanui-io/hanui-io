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
 * `/components/identifier`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function IdentifierVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          누리집을 운영하는 기관이 어디인지 밝히는 줄입니다. 보통{' '}
          <strong>바닥글 맨 위</strong>에 둡니다. 맨 위의 <Code>Masthead</Code>
          가 &ldquo;공식 누리집이다&rdquo;를 말한다면, 이 줄은 &ldquo;누가
          운영한다&rdquo;를 말합니다.
        </Body>
        <VuePreview
          slug="identifier"
          title="Identifier 컴포넌트 미리보기"
          minHeight={80}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Identifier text="이 누리집은 대한민국 공식 전자정부 누리집입니다." />`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="identifier" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          <Code>text</Code>만 있으면 됩니다. 로고는 KRDS CSS가 배경 이미지로
          넣으므로 파일을 따로 두지 않아도 기본 모양이 나옵니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { Identifier } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/identifier.css';
</script>

<template>
  <footer>
    <Identifier text="이 누리집은 대한민국 공식 전자정부 누리집입니다." />
  </footer>
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>Masthead와 헷갈리지 않게 합니다.</strong> 둘 다 &ldquo;이
              누리집은…&rdquo;으로 시작해 문구가 비슷하지만, Masthead는{' '}
              <strong>화면 맨 위 한 줄</strong>이고 Identifier는{' '}
              <strong>바닥글의 기관 표시</strong>입니다. 한 화면에 둘 다 있는
              것이 정상입니다.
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
            title="기관 로고 넣기"
            description="logoSrc를 주면 KRDS 기본 로고 배경이 꺼지고 그 자리에 이미지가 들어갑니다."
          />
          <VuePreview
            slug="identifier-logo"
            title="기관 로고를 넣은 Identifier 미리보기"
            minHeight={80}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<Identifier
  text="이 누리집은 ○○광역시 공식 누리집입니다."
  logo-src="/images/logo-metro.svg"
  logo-text="○○광역시"
/>`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            <Code>logoText</Code>는 그 로고의 대체 텍스트입니다.{' '}
            <strong>기관 이름을 적습니다</strong> — &ldquo;로고&rdquo;라고
            적으면 화면낭독기 사용자는 어느 기관인지 알 수 없습니다.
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
                식별 문구는 <strong>진짜 텍스트</strong>입니다. 확대해도 깨지지
                않고 화면낭독기가 그대로 읽습니다.
              </ListItem>
              <ListItem>
                기본 로고는 CSS 배경 이미지라 읽을 내용이 없습니다 — 기관 이름이
                바로 옆 문구에 이미 있으므로 맞는 처리입니다.
              </ListItem>
              <ListItem>
                <Code>logoSrc</Code>를 주면 <Code>logoText</Code>가{' '}
                <Code>alt</Code>가 됩니다. 비우면 이미지의 이름이 없어집니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed">
                <strong>없습니다 — 마크업이 원본 그대로입니다.</strong> 기관
                로고를 넣는 <Code>logoSrc</Code>만 더했습니다. KRDS 원본은
                로고를 CSS 배경으로만 다뤄, 기관마다 다른 로고를 넣으려면 CSS를
                덮어써야 했습니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
