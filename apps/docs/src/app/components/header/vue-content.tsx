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
 * `/components/header`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function HeaderVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          누리집 머리글의 <strong>뼈대</strong>입니다. 로고 자리만 직접 갖고
          있고, 나머지는 슬롯 넷(<Code>utility</Code>·<Code>actions</Code>·
          <Code>menu</Code>·<Code>mobile</Code>)으로 채웁니다.
        </Body>
        <VuePreview
          slug="header"
          title="Header 컴포넌트 미리보기"
          minHeight={120}
        />
        <Body className="text-sm text-krds-gray-60 mt-2">
          본문 칸은 896px라 <strong>상단 기타 메뉴가 안 보입니다</strong> —
          KRDS가 1023px 이하에서 <Code>.header-utility</Code>를 감춥니다. 고칠
          것이 아니라 좀은 화면의 제 모습입니다. 넓은 화면은 아래 「주메뉴를
          품은 머리글」에서 볼 수 있습니다.
        </Body>
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Header logo-text="하누이구청" logo-href="/">
  <template #utility>
    <li><a href="/guide" class="krds-btn small text">누리집 안내</a></li>
    <li><a href="/about" class="krds-btn small text">기관 소개</a></li>
  </template>

  <template #actions>
    <button type="button" class="btn-navi sch" title="통합검색 레이어">통합검색</button>
    <a href="/login" class="btn-navi login">로그인</a>
  </template>
</Header>`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="header" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          <strong>레이아웃에 한 번만 둡니다.</strong> KRDS CSS가 id 선택자(
          <Code>#krds-header</Code>)입니다. 자리는{' '}
          <strong>Masthead 다음</strong>입니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { Header, MainMenu, MobileMenu } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/header.css';
// utility 링크에 krds-btn을 쓰므로 함께 필요하다
import '@hanui/vue/styles/button.css';
</script>

<template>
  <SkipLink />
  <Masthead />

  <Header logo-text="하누이구청">
    <template #menu><MainMenu :items="menu" /></template>
    <template #mobile><MobileMenu :items="menu" /></template>
  </Header>

  <main id="main-content">
    <slot />
  </main>
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                <Code>actions</Code> 안의 클래스는 KRDS 것을 그대로 씁니다.
              </strong>{' '}
              <Code>btn-navi</Code> 뒤의 낱말(<Code>sch</Code>·
              <Code>login</Code>·<Code>join</Code>·<Code>all</Code>)이 아이콘을
              고릅니다. 글자를 숨기는 것도 CSS가 하므로 <Code>sr-only</Code>로
              감싸지 않습니다 — 감싸면 이름이 두 번 생깁니다.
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
            title="주메뉴를 품은 머리글"
            description="menu 슬롯에 MainMenu를 넣는 것이 실제 쓰는 꼴입니다."
          />
          <VuePreview
            slug="header-main-menu"
            title="주메뉴를 품은 Header 미리보기"
            scroll={1280}
            minHeight={560}
          />
          <Body className="text-sm text-krds-gray-60 mt-2">
            틀을 1280px로 넓혀 <strong>가로로 스크롤됩니다</strong> — KRDS가{' '}
            1024px 미만에서 PC 주메뉴를 감추고 모바일 전체메뉴로 넘기기
            때문입니다. <strong>오른쪽으로 밀면</strong> 상단 기타 메뉴와
            통합검색· 로그인이 나옵니다. 보여주려고 첫 메뉴를 열어둔 상태이고,
            아래 어두운 부분은 메뉴가 열려 있을 때 깔리는 배경막입니다.
          </Body>
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<Header logo-text="하누이구청">
  <template #menu>
    <MainMenu :items="menu" label="주메뉴" />
  </template>
</Header>`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            <strong>MainMenu는 Header 안에 둡니다.</strong> 혼자 두면 자기
            배경막(<Code>z-index: 60</Code>)에 덮여 메뉴가 가려집니다 —{' '}
            <Code>#krds-header</Code>의 <Code>z-index: 70</Code>이 띄워주기
            때문에 안에 두는 것만으로 해결됩니다.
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
                로고의 제목 태그는 <Code>logoTag</Code>로 고릅니다. KRDS 원본은{' '}
                <Code>h2</Code>입니다 —{' '}
                <strong>
                  누리집 이름이 그 페이지의 <Code>h1</Code>이 되어야 하는 첫
                  화면에서만
                </strong>{' '}
                <Code>h1</Code>으로 바꿉니다. 모든 페이지에서 <Code>h1</Code>
                으로 두면 본문 제목과 겹칩니다.
              </ListItem>
              <ListItem>
                <Code>logoText</Code>는 <strong>기관 이름</strong>을 적습니다.
                화면낭독기가 로고 자리에서 읽는 내용입니다.
              </ListItem>
              <ListItem>
                상단 기타 메뉴가 1023px 이하에서 감춰집니다 —{' '}
                <strong>그 안의 링크를 다른 데서도 닿게 해둡니다.</strong>{' '}
                바닥글이 보통 그 자리입니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed mb-3">
                <strong>없습니다 — 마크업이 원본 그대로입니다.</strong> 스크롤
                동작(내리면 숨고 올리면 나타남)도 KRDS{' '}
                <Code>scrollManager</Code>와 같은 방식으로 <Code>#wrap</Code>에
                클래스를 붙입니다.
              </Body>
              <Body className="leading-relaxed">
                <strong>
                  그 뼈대(<Code>#wrap</Code>)가 없으면 아무 일도 하지 않습니다
                </strong>{' '}
                — sticky 머리글로만 남습니다. 끄려고 <Code>scrollBehavior</Code>
                를 <Code>false</Code>로 줄 필요는 없습니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
