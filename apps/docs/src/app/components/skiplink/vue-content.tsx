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
 * `/components/skiplink`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 *
 * React 내용과 한 파일에 두지 않는 이유 — 두 벌의 `id="overview"`가 한 소스에
 * 생긴다. 화면에는 한쪽만 그려지니 DOM은 멀쩡하지만, 읽는 사람과 검사가
 * 어느 쪽 절인지 구분할 수 없다. 규격은 docs/component-doc-page.md.
 */
export function SkipLinkVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          머리글과 주메뉴를 건너뛰고 본문으로 바로 가는 링크입니다. 평소에는
          보이지 않다가 <strong>초점을 받을 때만</strong> 화면 맨 위에
          나타납니다 (<Code>#krds-skip-link a:not(:focus)</Code>가{' '}
          <Code>sr-only</Code>). 키보드만 쓰는 사람이 페이지마다 메뉴 수십 개를
          Tab으로 지나지 않게 합니다 — <strong>WCAG 2.4.1 블록 건너뛰기</strong>
          입니다.
        </Body>
        <VuePreview slug="skiplink" title="SkipLink 컴포넌트 미리보기" />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<!-- 기본값은 id="main-content"로 가는 "본문 바로가기" 하나다 -->
<SkipLink />

<main id="main-content">…</main>`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="skiplink" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          <strong>페이지가 아니라 레이아웃에 한 번만 둡니다.</strong> KRDS CSS가
          id 선택자(<Code>#krds-skip-link</Code>)라서 둘을 두면 두 번째부터
          겹칩니다. 문서의 <strong>가장 처음</strong>에 와야 합니다 — Tab을 처음
          눌렀을 때 나와야 뜻이 있습니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<template>
  <!-- 순서가 중요하다: SkipLink → Masthead → Header → main -->
  <SkipLink />
  <Masthead />
  <Header :items="menu" />

  <main id="main-content">
    <slot />
  </main>
</template>`}
        />
        <Body className="leading-relaxed mt-4 mb-3">
          <Code>links</Code>로 도착지를 바꾸거나 늘립니다. <Code>target</Code>은{' '}
          <strong>
            <Code>#</Code> 없이 id만
          </strong>{' '}
          적습니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<SkipLink
  :links="[
    { target: 'main-content', label: '본문 바로가기' },
    { target: 'gnb', label: '주메뉴 바로가기' },
  ]"
/>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>도착지 id가 실제로 있어야 합니다.</strong> 없으면 개발
              모드에서 콘솔에 경고를 남기고 아무 일도 하지 않습니다. 운영
              빌드에서는 조용합니다 — 링크는 보이는데 눌러도 안 움직이는 상태가
              되므로, 레이아웃을 바꿀 때 <Code>id</Code>를 같이 확인하세요.
            </Body>
          </CardBody>
        </Card>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading level="h3" title="여러 곳으로 보내기" />
          <Body className="leading-relaxed mb-3">
            본문 외에 주메뉴·검색으로도 보낼 수 있습니다.{' '}
            <strong>Tab을 누르는 순서대로 나오므로 자주 쓰는 것을 먼저</strong>{' '}
            둡니다. 너무 많으면 건너뛰려던 것을 또 지나야 하니 셋을 넘기지 않는
            편이 좋습니다.
          </Body>
          <VuePreview
            slug="skiplink-multiple"
            title="건너뛰기 링크를 여러 개 둔 SkipLink"
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<SkipLink
  :links="[
    { target: 'main-content', label: '본문 바로가기' },
    { target: 'gnb', label: '주메뉴 바로가기' },
    { target: 'search', label: '검색 바로가기' },
  ]"
/>`}
            />
          </div>
          <Body className="leading-relaxed mt-3 text-sm text-krds-gray-60">
            미리보기가 처음에 비어 보이는 것이 정상입니다. 틀 안을 누르고 Tab을
            눌러야 나타납니다.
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
                <strong>초점을 받으면 보입니다.</strong> 화면에서 숨긴 채 Tab
                순서에 남겨두면 &ldquo;보이지 않는 곳에 초점이 있는&rdquo;
                상태가 되어 WCAG 2.4.7(초점 표시)에 걸립니다.
              </ListItem>
              <ListItem>
                <strong>초점이 실제로 옮겨집니다.</strong> 아래에 적었듯
                브라우저에 맡기지 않고 직접 옮깁니다.
              </ListItem>
              <ListItem>
                <Code>z-index: 10000</Code>으로 떠 있습니다. 고정 머리글 아래
                가려져 보이지 않는 일을 막습니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed mb-3">
                원본은 <Code>&lt;a href=&quot;#대상&quot;&gt;</Code>만 둡니다.
                그러면 두 가지가 생깁니다.
              </Body>
              <List>
                <ListItem>
                  <strong>초점이 따라가지 않는 브라우저가 있습니다.</strong>{' '}
                  <Code>&lt;main&gt;</Code>처럼 원래 초점을 받지 않는 요소로는
                  화면만 스크롤되고 초점은 링크에 남습니다. 그러면 다음 Tab이
                  건너뛴 메뉴로 되돌아갑니다 — 건너뛴 의미가 사라집니다. Vue
                  SkipLink는 클릭을 가로채 대상에 <Code>focus()</Code>를 주고,
                  필요하면 <Code>tabindex=&quot;-1&quot;</Code>을 붙입니다. 이미
                  초점을 받을 수 있는 요소(링크·버튼·입력)에는 붙이지 않습니다.
                </ListItem>
                <ListItem>
                  <strong>해시 라우터에서는 주소가 바뀝니다.</strong>{' '}
                  <Code>#</Code>로 경로를 가르는 라우터라면{' '}
                  <Code>#main-content</Code>가 라우트 이동으로 해석됩니다. 기본
                  동작을 막아 두었습니다.
                </ListItem>
                <ListItem>
                  원본 예제의 도착지는 <Code>#breadcrumb</Code>입니다 — 글자는
                  &ldquo;본문 바로가기&rdquo;인데 실제로는 이동 경로로 보냅니다.
                  Vue 기본값은 <Code>main-content</Code>입니다.
                </ListItem>
              </List>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
