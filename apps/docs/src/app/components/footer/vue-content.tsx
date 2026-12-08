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
 * `/components/footer`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function FooterVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          기관 정보·연락처·정책 링크·정부 기관 표시를 담는 페이지 바닥입니다. JS
          동작이 없는 순수 마크업이라{' '}
          <strong>넘기는 것은 데이터뿐입니다.</strong>
        </Body>
        <VuePreview
          slug="footer"
          title="Footer 컴포넌트 미리보기"
          minHeight={460}
        />
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="footer" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Card variant="filled" className="mb-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>한 레이아웃에 하나만 두세요.</strong> KRDS CSS가{' '}
              <Code>#krds-footer</Code>라는 <strong>id 선택자</strong>로 걸려
              있어, 둘을 두면 id가 겹쳐 HTML 규칙을 어깁니다.
            </Body>
          </CardBody>
        </Card>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { Footer } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/footer.css';
</script>

<template>
  <Footer
    logo-text="한우이시 청"
    address="(00000) 세종특별자치시 한우이로 1 정부세종청사 00동"
    :contacts="[
      { title: '대표전화 044-000-0000', note: '(유료, 평일 09시~18시)' },
    ]"
    :links="[
      { label: '찾아오시는 길', href: '/visit' },
      { label: '공공데이터 개방', href: 'https://www.data.go.kr', external: true },
    ]"
    :policies="[
      { label: '개인정보처리방침', href: '/privacy', point: true },
      { label: '저작권 정책', href: '/copyright' },
    ]"
    copyright="© Hanui City. All rights reserved."
    identifier="이 누리집은 한우이시 청 누리집입니다."
  />
</template>`}
        />
        <Body className="leading-relaxed mt-3">
          <Code>identifier</Code>를 주면 아래쪽에 정부 기관 표시(
          <Code>.krds-identifier</Code>)가 함께 붙습니다. 그래서 이 컴포넌트의
          CSS에는 identifier와 button이 같이 들어 있습니다 —{' '}
          <Code>footer.css</Code> 하나만 받으면 됩니다.
        </Body>
        <Body className="leading-relaxed mt-3">
          <Code>policies</Code>의 <Code>point: true</Code>는 KRDS{' '}
          <Code>.point</Code>로 강조합니다.{' '}
          <strong>개인정보처리방침에 씁니다</strong> — 공공 누리집에서 가장 자주
          찾는 항목이라 KRDS가 따로 자리를 잡아 두었습니다.
        </Body>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading
            level="h3"
            title="관련 사이트 줄"
            description="quick 슬롯은 바닥 맨 위의 .foot-quick 영역입니다. 소속 기관이나 관련 누리집 목록을 넣습니다."
          />
          <CodeBlock
            language="vue"
            code={`<Footer logo-text="한우이시 청" identifier="이 누리집은 한우이시 청 누리집입니다.">
  <template #quick>
    <!-- DropMenu 등 관련 사이트 목록 -->
  </template>
</Footer>`}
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
                <Code>&lt;footer&gt;</Code> 요소로 나갑니다. 화면낭독기의
                랜드마크 목록에서 &lsquo;바닥글&rsquo;로 바로 갈 수 있습니다.
              </ListItem>
              <ListItem>
                SNS 링크의 이름은 <Code>label</Code>에서 가져옵니다 —
                아이콘만으로는 무슨 서비스인지 전해지지 않습니다.
              </ListItem>
              <ListItem>
                <Code>external: true</Code>인 링크는 새 창으로 열리고{' '}
                <Code>title=&quot;새 창 열기&quot;</Code>와{' '}
                <Code>rel=&quot;noopener noreferrer&quot;</Code>가 붙습니다.
                예고 없이 창이 바뀌면 뒤로 가기가 듣지 않아 길을 잃기
                때문입니다.
                <br />
                <strong>
                  다만 <Code>title</Code>은 링크의 <em>이름</em>이 아니라{' '}
                  <em>설명</em>입니다.
                </strong>{' '}
                화면낭독기에 따라 읽지 않거나 설정에 따라 꺼져 있어,{' '}
                <strong>새 창이라는 것이 전해지지 않을 수 있습니다.</strong> 꼭
                알려야 한다면 <Code>label</Code>에 직접 적으세요 — 예:{' '}
                <Code>&apos;공공데이터 개방(새 창)&apos;</Code>.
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
                  장식 아이콘에 <Code>aria-hidden</Code>, 새 창 링크에{' '}
                  <Code>rel</Code>을 더했습니다.
                </strong>{' '}
                KRDS 원본의 아이콘은 그대로 두면 화면낭독기가{' '}
                <strong>의미 없는 이름을 읽거나 빈 링크로 셉니다.</strong> 새 창
                링크의 <Code>rel=&quot;noopener noreferrer&quot;</Code>는 연 쪽
                페이지가 원래 창을 건드리지 못하게 막습니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
