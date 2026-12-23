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
 * `/components/switch`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function SwitchVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          <strong>켜는 즉시 적용되는 설정</strong>에 씁니다. 저장 버튼을 눌러야
          반영되는 값이라면 Switch가 아니라 Checkbox가 맞습니다.
        </Body>
        <VuePreview
          slug="switch"
          title="Switch 컴포넌트 미리보기"
          minHeight={240}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Switch v-model="야간알림" label="야간 알림 받기" />`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="switch" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { ref } from 'vue';
import { Switch } from '@hanui/vue';

const 야간알림 = ref(false);
</script>

<template>
  <Switch v-model="야간알림" label="야간 알림 받기" />
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>크기 기본값은 large입니다</strong>(40×24px). KRDS 원본
              SCSS의 기본 블록이 large를 쓰고 예제 HTML도 크기 클래스를 적지
              않기 때문입니다 — Checkbox의 기본값(medium)과 다릅니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />
        <Subsection level="h3">
          <Heading level="h3" title="크기" />
          <VuePreview
            slug="switch-sizes"
            title="Switch 크기 미리보기"
            minHeight={180}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<Switch v-model="값" size="medium" label="medium — 32×20px" />`}
            />
          </div>
        </Subsection>
      </Section>

      {/* 5. 접근성 */}
      <Section level="h2">
        <Heading level="h2" id="accessibility" title="접근성" />
        <Card variant="filled">
          <CardBody>
            <List>
              <ListItem>
                <Code>role=&quot;switch&quot;</Code>를 붙여{' '}
                <strong>&ldquo;스위치, 켬/끔&rdquo;</strong>으로 읽힙니다.
              </ListItem>
              <ListItem>
                레이블이 없으면 개발 중에 경고합니다. 스위치는 모양만으로는
                무엇을 켜는지 알 수 없습니다.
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
                  <strong>체크박스로 읽혔습니다.</strong> 원본 마크업은{' '}
                  <Code>&lt;input type=&quot;checkbox&quot;&gt;</Code>뿐이라
                  화면낭독기가 &ldquo;체크박스, 선택 안 함&rdquo;이라고
                  읽습니다. 눈으로는 켬/끔 스위치인데 귀로는 체크 표시입니다.
                </ListItem>
                <ListItem>
                  <strong>포커스 표시가 JavaScript에 달려 있었습니다.</strong>{' '}
                  원본은 테두리를 <Code>.krds-form-toggle-switch.focus</Code>
                  에만 걸고, 그 클래스는 KRDS <Code>ui-script.js</Code>가
                  붙입니다. <Code>@hanui/vue</Code>는 그 스크립트를 싣지
                  않으므로{' '}
                  <strong>탭으로 들어가도 아무 표시가 나지 않았습니다</strong> —
                  초점 전후 화면 전체 스크린샷이 바이트까지 같았습니다(실측
                  19,051 B). CSS <Code>:focus-visible</Code>로 고쳤습니다.
                </ListItem>
                <ListItem>
                  <strong>움직임을 줄여 달라는 설정을 무시했습니다.</strong>{' '}
                  0.4초 전환을 조건 없이 겁니다.{' '}
                  <Code>prefers-reduced-motion</Code>에서 끕니다.
                </ListItem>
              </List>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
