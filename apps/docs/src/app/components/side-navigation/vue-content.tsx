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
 * `/components/side-navigation`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function SideNavigationVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          하위 페이지의 왼쪽 메뉴(LNB)입니다. 지금 있는 대분류 안에서 어디로 갈
          수 있고 <strong>지금 어디에 있는지</strong>를 보여줍니다. 2depth는
          펼쳐지고 3depth는 팝업으로 겹쳐 뜹니다.
        </Body>
        <VuePreview
          slug="side-navigation"
          title="SideNavigation 컴포넌트 미리보기"
          minHeight={420}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<SideNavigation title="기관 소개" :items="items" />`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="side-navigation" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          <Code>title</Code>은 보통 지금 보고 있는 1depth 메뉴 이름입니다.{' '}
          <strong>
            화면의 제목이면서 동시에 이 <Code>nav</Code>의 이름
          </strong>
          이 됩니다(<Code>aria-labelledby</Code>). 한 페이지에 내비게이션이
          여럿일 때 화면낭독기가 둘을 구분하는 근거라 빠뜨리면 안 됩니다.
        </Body>
        <CodeBlock
          language="ts"
          code={`const items = [
  // 하위가 없으면 그대로 링크다
  { label: '기관장 인사말', href: '/about/greeting' },
  {
    label: '조직 안내',
    children: [
      { label: '조직도', href: '/about/org' },
      // selected: 지금 보고 있는 페이지
      { label: '부서 안내', href: '/about/departments', selected: true },
    ],
  },
];`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                <Code>selected</Code>를 품은 2depth는 펼친 채로 시작합니다.
              </strong>{' '}
              지금 보고 있는 페이지가 접힌 메뉴 안에 숨어 있으면 어디에 있는지
              알 수 없습니다. <Code>selected</Code>가 3depth에 있어도 그것을
              품은 2depth가 열립니다.
            </Body>
            <Body className="leading-relaxed mt-3">
              다만 <strong>3depth 팝업은 저절로 열리지 않습니다.</strong> 팝업은
              열면 초점을 가져가므로, 페이지에 들어서자마자 열리면 읽던 자리를
              빼앗습니다. 지금 보고 있는 페이지가 팝업 안에 있다면 그 사실은
              2depth 항목이 펼쳐진 것으로만 드러납니다 — 메뉴를 그렇게 깊게 짤지
              먼저 생각해 보세요.
            </Body>
          </CardBody>
        </Card>
        <Body className="leading-relaxed mt-4">
          2depth는 <strong>여러 개를 동시에 펼칠 수 있습니다</strong> — 하나를
          열 때 다른 것이 닫히지 않습니다. KRDS가 그렇게 정했고, 메뉴를 견주어
          보는 중에 보던 것이 접히지 않게 하는 쪽이 낫습니다.
        </Body>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading level="h3" title="3depth — 팝업으로 열기" />
          <Body className="leading-relaxed mb-3">
            2depth 항목에 <Code>children</Code>을 또 주면 펼쳐지는 대신{' '}
            <strong>팝업으로 겹쳐 뜹니다</strong>(<Code>.lnb-submenu-lv2</Code>
            ). 좁은 왼쪽 칸에서 4단계까지 들여쓰면 글자 폭이 남지 않아 KRDS가
            택한 방식입니다.
          </Body>
          <Body className="leading-relaxed mb-3">
            열면 팝업 제목 버튼이 초점을 받습니다. 그 버튼을 다시 누르거나{' '}
            <Code>Esc</Code>를 누르면 닫히고 <strong>열었던 버튼으로</strong>{' '}
            초점이 돌아옵니다. Tab으로 팝업 밖에 나가면 조용히 닫히고, 초점은
            옮겨간 곳에 그대로 둡니다.
          </Body>
          <VuePreview
            slug="side-navigation-popup"
            title="3depth 팝업이 있는 SideNavigation"
            minHeight={360}
          />
          <div className="mt-4">
            <CodeBlock
              language="ts"
              code={`const items = [
  {
    label: '민원 신청',
    children: [
      { label: '신청 안내', href: '/service/guide' },
      {
        // children이 있으면 3depth 팝업을 여는 버튼이 된다
        label: '증명서 발급',
        children: [
          { label: '주민등록등본', href: '/service/resident' },
          { label: '건축물대장', href: '/service/building', selected: true },
        ],
      },
    ],
  },
];`}
            />
          </div>
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="새 창으로 여는 항목" />
          <Body className="leading-relaxed mb-3">
            <Code>external</Code>을 주면 <Code>target=&quot;_blank&quot;</Code>
            와 함께 <Code>rel=&quot;noopener noreferrer&quot;</Code>,{' '}
            <Code>title=&quot;새 창 열림&quot;</Code>이 붙습니다. 새 창이
            열린다는 것을 <strong>누르기 전에</strong> 알리는 것은 WCAG 3.2.5의
            권고입니다.
          </Body>
          <CodeBlock
            language="ts"
            code={`{ label: '정부24', href: 'https://www.gov.kr', external: true }`}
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
                펼침 버튼에 <Code>aria-expanded</Code>와{' '}
                <Code>aria-controls</Code>가 붙습니다. 접힌 채로도 &ldquo;펼칠
                수 있다&rdquo;는 것이 읽힙니다.
              </ListItem>
              <ListItem>
                현재 페이지에 <Code>aria-current=&quot;page&quot;</Code>가
                붙습니다. 색이나 굵기만으로 알리지 않습니다.
              </ListItem>
              <ListItem>
                <Code>nav</Code>의 이름을 제목(<Code>h2.lnb-tit</Code>)으로
                연결합니다. 화면낭독기의 랜드마크 목록에서 &ldquo;기관 소개
                내비게이션&rdquo;으로 찾을 수 있습니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed mb-3">
                원본(<Code>krds_sideNavigation</Code>, v1.1.0)에서 세 가지를
                바꿨습니다.
              </Body>
              <List>
                <ListItem>
                  <strong>
                    <Code>menubar</Code>·<Code>menu</Code>·<Code>menuitem</Code>{' '}
                    역할을 쓰지 않습니다.
                  </strong>{' '}
                  원본은 이 역할들을 붙여 두는데(실측: <Code>menuitem</Code>{' '}
                  21곳)
                  <strong> 방향키 동작이 없습니다.</strong> 그 역할은 화면낭독기
                  사용자에게 &ldquo;방향키로 움직이는 메뉴&rdquo;라고 약속하는
                  것이라, 약속해 놓고 안 되면 안 붙인 것만 못합니다. 사이트
                  내비게이션 권고(APG disclosure navigation)대로{' '}
                  <strong>
                    목록 + <Code>aria-expanded</Code> 버튼
                  </strong>
                  으로 두었습니다.
                </ListItem>
                <ListItem>
                  <strong>
                    팝업 밖으로 나갈 때 초점을 끌고 오지 않습니다.
                  </strong>{' '}
                  원본은 Tab으로 팝업을 벗어나면 초점을 열었던 버튼으로
                  되돌립니다 — 사용자가 가려던 곳으로 못 갑니다. Vue는 조용히
                  닫기만 하고, <Code>Esc</Code>나 제목 버튼으로{' '}
                  <strong>닫기를 택했을 때만</strong> 되돌립니다.
                </ListItem>
                <ListItem>
                  원본 <Code>&lt;nav&gt;</Code>에는 이름이 없습니다. 제목과
                  연결했습니다.
                </ListItem>
              </List>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
