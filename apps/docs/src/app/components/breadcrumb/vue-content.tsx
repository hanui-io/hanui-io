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
 * `/components/breadcrumb`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function BreadcrumbVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          지금 보고 있는 글이 누리집 어디에 있는지 보여주는 경로입니다. 마지막
          항목이 현재 위치이고, 앞의 것들은 상위로 올라가는 링크입니다.
        </Body>
        <VuePreview
          slug="breadcrumb"
          title="Breadcrumb 컴포넌트 미리보기"
          minHeight={64}
        />
        <div className="mt-4">
          <CodeBlock language="vue" code={`<Breadcrumb :items="items" />`} />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="breadcrumb" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          <strong>
            마지막 항목의 <Code>href</Code>를 비웁니다.
          </strong>{' '}
          지금 보고 있는 페이지로 가는 링크는 쓸모가 없고, 비우면 글자로만
          렌더되면서 <Code>aria-current=&quot;page&quot;</Code>가 붙습니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { Breadcrumb } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/breadcrumb.css';

const items = [
  { label: '홈', href: '/' },
  { label: '민원·서비스', href: '/civil' },
  { label: '증명서 발급', href: '/civil/certificate' },
  { label: '주민등록등본' }, // 현재 위치 — href 없음
];
</script>

<template>
  <Breadcrumb :items="items" />
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>첫 항목의 홈 아이콘은 자동입니다.</strong> 첫 항목에{' '}
              <Code>.home</Code>이 붙어 집 모양이 나옵니다. 경로가 홈에서
              시작하지 않는 화면이라면 <Code>:home=&quot;false&quot;</Code>로
              끕니다.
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
            title="좁은 화면"
            description="767px 이하에서는 가운데 항목이 접히고 홈과 현재 위치만 남습니다. 경로가 깊어도 한 줄로 유지됩니다."
          />
          <VuePreview
            slug="breadcrumb-mobile"
            title="좁은 화면의 Breadcrumb 미리보기"
            width={360}
            minHeight={64}
          />
          <Body className="leading-relaxed mt-3">
            접는 일은 <strong>전부 CSS가 합니다</strong> — 넘기는 값은 넓은
            화면과 똑같습니다. 위 미리보기는 틀을 360px로 좁혀 그 분기를 보여준
            것입니다.
          </Body>
        </Subsection>

        <Subsection level="h3">
          <Heading
            level="h3"
            title="항목을 직접 그리기"
            description="Nuxt의 <NuxtLink>처럼 라우터 링크를 써야 할 때는 item 슬롯으로 바꿉니다."
          />
          <CodeBlock
            language="vue"
            code={`<Breadcrumb :items="items">
  <template #item="{ item, attrs }">
    <NuxtLink v-if="item.href" :to="item.href" v-bind="attrs">
      {{ item.label }}
    </NuxtLink>
    <span v-else v-bind="attrs">{{ item.label }}</span>
  </template>
</Breadcrumb>`}
          />
          <Body className="leading-relaxed mt-3">
            <Code>attrs</Code>를 <strong>반드시 그대로 넘깁니다.</strong> KRDS
            클래스(<Code>.txt</Code>)와 마지막 항목의 <Code>aria-current</Code>
            가 그 안에 들어 있습니다. 직접 적으면 둘 중 하나를 빠뜨리기
            쉽습니다.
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
                <Code>nav</Code> 랜드마크에 이름(<Code>label</Code>, 기본
                &ldquo;현재 경로&rdquo;)이 붙습니다. 한 화면에 <Code>nav</Code>
                가 여럿이면 이 이름으로 구별됩니다.
              </ListItem>
              <ListItem>
                마지막 항목에 <Code>aria-current=&quot;page&quot;</Code>가
                붙습니다. 화면낭독기가 &ldquo;현재 페이지&rdquo;라고 알립니다.
              </ListItem>
              <ListItem>
                순서가 있는 목록(<Code>ol</Code>)이라 &ldquo;4개 중 3번째&rdquo;
                처럼 읽힙니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed mb-3">
                <strong>
                  좁은 화면에서 감춘 항목이 Tab 초점을 받으면 다시 보이게
                  했습니다.
                </strong>{' '}
                KRDS 원본은 767px 이하에서 가운데 항목을 화면 밖으로 밀어내는데(
                <Code>clip</Code>), <strong>초점은 그대로 들어갑니다.</strong>{' '}
                키보드로 Tab을 누르면 보이지 않는 곳에 초점이 가 있어 어디에
                있는지 알 수 없었습니다(WCAG 2.4.11 초점 가림).{' '}
                <Code>_hanui-fixes.scss</Code>에서 <Code>:focus-within</Code>일
                때 원래 자리로 되돌립니다.
              </Body>
              <Body className="leading-relaxed">
                마지막 항목의 <Code>aria-current=&quot;page&quot;</Code>도
                원본에 없어 보탠 것입니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
