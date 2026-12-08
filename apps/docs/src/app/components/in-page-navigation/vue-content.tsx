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
 * `/components/in-page-navigation`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function InPageNavigationVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          긴 안내 페이지의 구역 목차입니다. 누르면 그 구역으로 부드럽게
          내려가고, 스크롤하면 지금 보고 있는 구역이 저절로 강조됩니다.
        </Body>
        <VuePreview
          slug="in-page-navigation"
          title="InPageNavigation 컴포넌트 미리보기"
          minHeight={280}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<div class="krds-in-page-navigation-type">
  <InPageNavigation title="청년 월세 특별지원" :items="items" />
</div>`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="in-page-navigation" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Card variant="filled" className="mb-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                바깥을 <Code>.krds-in-page-navigation-type</Code>으로 감싸야
                합니다.
              </strong>{' '}
              컴포넌트는 안쪽 <Code>.krds-in-page-navigation-area</Code>만
              그리고, KRDS CSS 규칙이 전부 그 바깥 클래스 아래에 들어 있습니다.
              감싸지 않으면 <strong>아무 꾸밈 없는 맨 목록</strong>이 나옵니다 —
              빌드도 타입도 통과하므로 화면을 보기 전에는 모릅니다.
            </Body>
          </CardBody>
        </Card>
        <Body className="leading-relaxed mb-3">
          감싸는 일을 컴포넌트가 하지 않는 이유는 그 바깥 클래스가{' '}
          <strong>배치</strong>를 정하기 때문입니다. KRDS 원본에서 이 영역은{' '}
          <Code>position: fixed</Code>로 본문 오른쪽 여백에 붙습니다. 어디에
          띄울지는 쓰는 쪽 레이아웃의 몫입니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { InPageNavigation, type InPageNavItem } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/in-page-navigation.css';

const items: InPageNavItem[] = [
  { label: '지원 대상', href: '#section_01' },
  { label: '지원 내용', href: '#section_02' },
  { label: '신청 방법', href: '#section_03' },
];
</script>

<template>
  <div class="krds-in-page-navigation-type">
    <InPageNavigation title="청년 월세 특별지원" :items="items" />
  </div>

  <section id="section_01">…</section>
  <section id="section_02">…</section>
  <section id="section_03">…</section>
</template>`}
        />
        <Body className="leading-relaxed mt-4">
          <Code>href</Code>는 본문 구역의 <Code>id</Code>와 맞춥니다.{' '}
          <strong>맞는 구역이 없으면 그 항목은 그냥 링크로 동작합니다</strong> —
          부드러운 이동도, 강조도 걸리지 않습니다.
        </Body>
        <Body className="leading-relaxed mt-3">
          <Code>title</Code>에는 보통 <strong>그 페이지의 제목을 그대로</strong>{' '}
          적습니다. 목차만 떼어 봤을 때 무슨 페이지의 목차인지 알 수 있어야
          합니다.
        </Body>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading
            level="h3"
            title="신청 버튼 붙이기"
            description="action 슬롯은 내용이 있을 때만 그려집니다."
          />
          <VuePreview
            slug="in-page-navigation-action"
            title="신청 버튼이 붙은 InPageNavigation 미리보기"
            minHeight={300}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<InPageNavigation title="청년 월세 특별지원" :items="items">
  <template #action>
    <Button href="/apply" size="medium">온라인 신청하기</Button>
    <p class="quick-info">청년 월세 특별지원 외 <strong>1건</strong></p>
  </template>
</InPageNavigation>`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            버튼을 쓰면 <Code>button.css</Code>도 받아야 합니다 —{' '}
            <Code>in-page-navigation.css</Code>에 버튼 모양은 들어 있지
            않습니다. 너비는 KRDS CSS가 <Code>100%</Code>로 늘리므로 따로 맞추지
            않습니다.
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
                <Code>nav</Code>에 이름이 붙습니다 — <Code>caption</Code>(기본
                &ldquo;이 페이지의 구성&rdquo;)이 그 이름입니다. 한 화면에{' '}
                <Code>nav</Code>가 여럿이면 이것으로 구별되므로 비우지 않습니다.
              </ListItem>
              <ListItem>
                <strong>
                  <Code>prefers-reduced-motion</Code>을 지킵니다.
                </strong>{' '}
                움직임을 줄이도록 설정한 기기에서는 부드럽게 미끄러지지 않고
                바로 이동합니다.
              </ListItem>
              <ListItem>
                목록이 진짜 링크(<Code>&lt;a href&gt;</Code>)라 Tab으로 넘나들고
                Enter로 이동합니다. 새 탭으로 열기 같은 브라우저 기능도 그대로
                됩니다.
              </ListItem>
              <ListItem>
                이동할 때 머리글 높이(마스트헤드 + 헤더)를 빼고 멈춥니다 — 고정
                머리글이 구역 제목을 덮지 않게 하려는 것입니다.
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
                  <Code>prefers-reduced-motion</Code> 처리를 더했습니다.
                </strong>{' '}
                KRDS 원본은 언제나 부드럽게 미끄러집니다. 마크업과 CSS는 원본
                그대로이고, 배치를 바깥에 맡긴 것도 원본 구조를 따른 것입니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
