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
 * `/components/main-menu`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 *
 * 미리보기에 `scroll={1280}`을 준다 — KRDS가 `.krds-main-menu`를
 * `@media (max-width: 1023px)`에서 감추는데 문서 본문 칸은 896px이다(실측).
 * 그냥 싣으면 빈 칸이 나온다. 규격은 docs/component-doc-page.md.
 */
export function MainMenuVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          PC 주메뉴(GNB)입니다. 대분류를 누르면 하위 메뉴가 화면 폭만큼 펼쳐지는
          메가메뉴 형태입니다. 좁은 화면에서는{' '}
          <strong>
            KRDS가 이 메뉴를 감추고 <Code>MobileMenu</Code>가 대신합니다
          </strong>{' '}
          — 둘을 함께 두고 CSS가 고르게 합니다.
        </Body>
        <VuePreview
          slug="main-menu"
          title="MainMenu 컴포넌트 미리보기"
          minHeight={620}
          scroll={1280}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<MainMenu :items="items" label="주메뉴" />`}
          />
        </div>
        <Body className="leading-relaxed mt-3 text-sm text-krds-gray-60">
          미리보기가 1280px 폭이라 <strong>가로로 스크롤됩니다.</strong> KRDS가
          이 메뉴를 1024px 미만에서 <Code>display: none</Code>으로 감추기
          때문입니다 — 문서 본문 칸(896px)에 그대로 실으면 빈 칸이 됩니다.
        </Body>
        <Body className="leading-relaxed mt-2 text-sm text-krds-gray-60">
          이 예제는 <Code>기관 소개</Code>에 <Code>selected</Code>를 주었습니다.
          그래서 <strong>메뉴를 닫아도 밑줄이 남습니다</strong> — 고장이 아니라
          &ldquo;지금 이 대분류 안에 있다&rdquo;는 표시입니다. 펼쳐진 상태를
          함께 보여주려고 뜨자마자 첫 메뉴를 열어 둡니다.
        </Body>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="main-menu" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          메뉴 구조는 <Code>items</Code> 하나로 넘깁니다. 1depth 항목은{' '}
          <strong>무엇을 주느냐에 따라 모양이 갈립니다.</strong>
        </Body>
        <List className="mb-4">
          <ListItem>
            <Code>href</Code>만 → 바로 이동하는 링크
          </ListItem>
          <ListItem>
            <Code>children</Code> → 왼쪽 2depth 목록 + 오른쪽 3depth
          </ListItem>
          <ListItem>
            <Code>list</Code> → 왼쪽 칸 없이 목록 하나만(
            <Code>.single-list</Code>)
          </ListItem>
        </List>
        <CodeBlock
          language="ts"
          code={`const items = [
  {
    label: '기관 소개',
    selected: true, // 지금 보고 있는 대분류를 강조한다
    children: [
      {
        label: '인사말',
        href: '/about/greeting', // 제목 옆 "바로가기"
        items: [
          { label: '기관장 인사말', href: '/about/greeting' },
          { label: '비전과 목표', href: '/about/vision', active: true },
        ],
      },
      // items도 descriptions도 없으면 바로 이동하는 링크가 된다
      { label: '찾아오시는 길', href: '/about/directions' },
    ],
  },
  // 하위가 없으면 1depth가 그대로 링크다
  { label: '정보공개', href: '/open-info' },
];`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                <Code>selected</Code>와 <Code>active</Code>는 다릅니다.
              </strong>{' '}
              <Code>selected</Code>는 1depth에 붙여 &ldquo;지금 이 대분류 안에
              있다&rdquo;를, <Code>active</Code>는 마지막 단계 링크에 붙여
              &ldquo;지금 이 페이지다&rdquo;를 뜻합니다. 뒤쪽에만{' '}
              <Code>aria-current=&quot;page&quot;</Code>가 붙습니다.
            </Body>
          </CardBody>
        </Card>
        <Body className="leading-relaxed mt-4">
          열면 <Code>body</Code>에 <Code>is-gnb-web</Code>이 붙어 배경 스크롤이
          잠기고, 스크롤바가 있던 경우 <Code>hasScrollY</Code>로 폭을 보정합니다
          (KRDS 동작 그대로). 바깥을 누르거나 <Code>Esc</Code>, 또는 초점이 메뉴
          밖으로 나가면 닫힙니다.
        </Body>

        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                <Code>Header</Code> 안에 두세요.
              </strong>{' '}
              메뉴를 열면 뒤를 덮는 배경막이 함께 뜨는데(
              <Code>.gnb-backdrop</Code>, <Code>z-index: 60</Code>) 이 메뉴를 그
              위로 띄우는 것은 <Code>#krds-header</Code>의{' '}
              <Code>z-index: 70</Code>입니다. 머리글 밖에 홀로 두면{' '}
              <strong>메뉴가 자기 배경막에 덮여 까맣게 가려집니다</strong> —
              펼쳐지기는 하는데 보이지 않습니다. 이 페이지의 미리보기도 그래서
              보정을 하나 넣고 있습니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading level="h3" title="설명이 붙는 목록" />
          <Body className="leading-relaxed mb-3">
            <Code>descriptions</Code>를 주면 각 항목에 한 줄 설명이 붙습니다 (
            <Code>.type-description</Code>). 이름만으로 무엇인지 알기 어려운
            지원 사업·서비스에 씁니다. <Code>items</Code>와 함께 줄 수는
            없습니다 — <Code>descriptions</Code>가 있으면 그쪽만 그립니다.
          </Body>
          <VuePreview
            slug="main-menu-description"
            title="설명이 붙는 목록을 쓴 MainMenu"
            minHeight={620}
            scroll={1280}
          />
          <div className="mt-4">
            <CodeBlock
              language="ts"
              code={`{
  label: '지원 사업',
  href: '/business/support',
  descriptions: [
    {
      title: '청년 창업 지원',
      href: '/business/youth',
      text: '만 39세 이하 창업 3년 이내 기업에 사업화 자금과 공간을 지원합니다.',
    },
    {
      title: '기업마당',
      href: 'https://www.bizinfo.go.kr',
      text: '중소벤처기업부의 전체 지원 사업을 한곳에서 찾아봅니다.',
      external: true, // 새 창 + "새 창 열림"
    },
  ],
}`}
            />
          </div>
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="목록 하나만 · 배너 넣기" />
          <Body className="leading-relaxed mb-3">
            메뉴가 얕은 기관이라면 <Code>children</Code> 대신 <Code>list</Code>
            를 줍니다. 왼쪽 2depth 칸 없이 목록 하나만 그립니다.
          </Body>
          <Body className="leading-relaxed mb-3">
            <Code>banner</Code> 슬롯으로 목록 옆에 안내를 붙일 수 있습니다.{' '}
            <strong>슬롯을 주면 모든 목록에 그려지므로</strong>, 목록마다 다른
            내용을 넣으려면 슬롯이 넘겨주는 <Code>item</Code>·<Code>sub</Code>로
            갈라 쓰세요. <Code>layout: &apos;between&apos;</Code>은 배너를
            오른쪽 끝으로 밉니다.
          </Body>
          <VuePreview
            slug="main-menu-single"
            title="목록 하나와 배너를 쓴 MainMenu"
            minHeight={620}
            scroll={1280}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<MainMenu :items="items" label="주메뉴">
  <template #banner="{ sub }">
    <span class="krds-badge bg-secondary">신규</span>
    <p>{{ sub.label }} 2026년 자료가 올라왔습니다.</p>
  </template>
</MainMenu>`}
            />
          </div>
          <Body className="leading-relaxed mt-3 text-sm text-krds-gray-60">
            배너 안에 <Code>krds-badge</Code>를 쓴다면 <Code>badge.css</Code>도
            실어야 합니다. 배너 내용은 이 컴포넌트가 아니라 쓰는 쪽이 넣는
            것이라서입니다.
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
                펼침 버튼에 <Code>aria-expanded</Code>·
                <Code>aria-controls</Code>·<Code>aria-haspopup</Code>이
                붙습니다.
              </ListItem>
              <ListItem>
                <strong>방향키가 축을 가릅니다.</strong> 1depth는 가로로 놓여
                있으니 <Code>←</Code> <Code>→</Code>가 형제 이동이고,{' '}
                <Code>↓</Code>는{' '}
                <strong>하위 메뉴를 열면서 그 안으로 들어갑니다</strong> (
                <Code>↑</Code>는 열고 마지막 항목으로). 패널 안은 세로로 놓여
                있으니 <Code>↑</Code> <Code>↓</Code>가 형제 이동, <Code>→</Code>
                가 3depth 진입, <Code>←</Code>가 한 단계 위입니다.{' '}
                <Code>Home</Code>·<Code>End</Code>는 그 단계의 처음·끝, 끝에서
                더 가면 처음으로 돌아옵니다.
              </ListItem>
              <ListItem>
                <Code>←</Code>는{' '}
                <strong>닫지 않고 초점만 위로 올립니다.</strong> 닫는 것은{' '}
                <Code>Esc</Code>가 맡습니다 — 둘을 겹치면 한 단계 뒤로 가려다
                메뉴 전체가 사라집니다.
              </ListItem>
              <ListItem>
                <Code>Esc</Code>로 닫으면{' '}
                <strong>눌렀던 1depth 버튼으로</strong> 초점이 돌아옵니다.
                초점이 문서 맨 위로 튕기지 않습니다.
              </ListItem>
              <ListItem>
                <Code>label</Code>이 <Code>nav</Code> 랜드마크의 이름이 됩니다.
                한 페이지에 내비게이션이 여럿일 때(주메뉴·LNB·푸터) 구분됩니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed mb-3">
                원본 마크업(<Code>main_menu_pc.html</Code>)에는{' '}
                <strong>
                  ARIA 속성이 한 개도 없습니다 — <Code>aria-expanded</Code>도{' '}
                  <Code>aria-controls</Code>도 없습니다
                </strong>
                (실측 0건). 펼침 상태가 화면낭독기에 전해지지 않습니다. Vue
                MainMenu는 동작(<Code>krds_mainMenuPC</Code>)은 따르되 ARIA를
                채워 넣었고, 그 밖에 셋을 더 바꿨습니다.
              </Body>
              <List>
                <ListItem>
                  원본은{' '}
                  <strong>
                    네 방향키를 모두 &ldquo;같은 단계의 이전·다음&rdquo;으로
                  </strong>{' '}
                  다룹니다. 가로로 놓인 1depth에서 <Code>↓</Code>를 눌러도
                  하위가 열리지 않고 옆 메뉴로 가, 키보드로는 메가메뉴 안을
                  방향키로 훑을 수 없었습니다. APG menubar 권고대로{' '}
                  <strong>축을 가르도록 고쳤습니다.</strong>
                </ListItem>
                <ListItem>
                  원본은 <Code>Home</Code>·<Code>End</Code>가 2depth에서도
                  1depth의 처음·끝으로 튑니다. <strong>같은 단계 안에서</strong>{' '}
                  움직이도록 고쳤습니다.
                </ListItem>
                <ListItem>
                  원본은 <Code>Esc</Code>로 닫아도 초점을 1depth 버튼에 돌려주지
                  않습니다. 돌려줍니다.
                </ListItem>
                <ListItem>
                  원본은 &ldquo;메인 메뉴&rdquo;라는 이름을 <Code>ul</Code>에
                  붙여 랜드마크로 찾을 수 없습니다. <Code>nav</Code>에
                  붙였습니다.
                </ListItem>
                <ListItem>
                  제목 옆 &ldquo;바로가기&rdquo; 링크가 원본에는 모두 같은
                  글자입니다. 화면낭독기로 링크 목록을 보면
                  &ldquo;바로가기&rdquo;만 여섯 줄이라 어디로 가는지 알 수
                  없습니다(WCAG 2.4.4). 뒤에 메뉴 이름을 sr-only로 덧붙였습니다.
                </ListItem>
              </List>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
