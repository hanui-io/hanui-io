'use client';

// KRDS 원본 CSS를 그대로 쓰는 전제로 썼다. Tailwind 브레이크포인트 접두사도,
// Container·SimpleGrid 같은 레이아웃 컴포넌트도 없다 — KRDS가 주는 것은
// .inner 하나와 브레이크포인트 다섯 개다.
//
// 근거: 브레이크포인트·콘텐츠 폭은 vendor .../scss/common/_variables_for_code.scss,
// 미디어쿼리 범위는 .../scss/common/mixins/_breakpoints.scss,
// .inner 규칙은 .../scss/common/_reset.scss에서 읽었다.
// 그리드 클래스가 없다는 것은 KRDS HTML 킷 전체에 grid/col-/row 클래스가
// 0건인 것으로 확인했다(2026-11-30, v1.1.0).

import {
  PageSection as Section,
  Heading,
  Subsection,
  PageNavigation,
} from '@/components/content';
import { CodeBlock } from '@/components/content/CodeBlock';
import {
  Body,
  Card,
  CardBody,
  Code,
  List,
  ListItem,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@hanui/react';

/** KRDS 브레이크포인트. SCSS 변수는 vendor에서 그대로. */
const BREAKPOINTS = [
  ['small', '360px', '가장 작은 화면. 이 아래는 보장하지 않습니다.'],
  ['medium', '768px', '태블릿 세로. 본문 글자 크기가 바뀌는 지점.'],
  ['large', '1024px', '태블릿 가로·작은 노트북. 좌우 여백이 바뀌는 지점.'],
  ['xlarge', '1280px', '데스크톱.'],
  ['xxlarge', '1440px', '큰 데스크톱.'],
] as const;

/** 미디어쿼리 믹스인과 실제 범위. */
const MIXINS = [
  ['size-medium', '~ 767px', '모바일만'],
  ['size-medium-more', '768px ~', '태블릿 이상'],
  ['size-medium-to-large', '768px ~ 1023px', '태블릿 세로만'],
  ['size-large-less', '~ 1023px', '태블릿 이하'],
  ['size-large-more', '1024px ~', '태블릿 가로 이상'],
  ['size-large-to-xlarge', '1024px ~ 1279px', '작은 데스크톱만'],
  ['size-xlarge', '1280px ~', '데스크톱 이상'],
] as const;

export default function LayoutPage() {
  return (
    <>
      <Heading
        level="h1"
        title="Layout"
        description="KRDS는 그리드 시스템을 주지 않습니다. 콘텐츠 폭 하나와 브레이크포인트 다섯 개가 전부입니다."
      />

      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Card variant="filled">
          <CardBody>
            <Body>
              <strong>
                KRDS v1.1.0에는 그리드 클래스도 페이지 템플릿도 없습니다.
              </strong>{' '}
              HTML 킷 전체에 <Code>grid</Code>·<Code>col-</Code>·
              <Code>row</Code> 클래스가 한 건도 없습니다. 레이아웃은 직접 짜고,
              KRDS가 정한 것은 <strong>콘텐츠가 들어갈 폭</strong>과{' '}
              <strong>화면이 꺾이는 지점</strong>뿐입니다.
            </Body>
          </CardBody>
        </Card>
        <Body className="leading-relaxed mt-4">
          그래서 Flexbox·CSS Grid를 그대로 쓰면 됩니다. 맞춰야 하는 것은 아래 두
          가지입니다.
        </Body>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="contents-width"
          title="콘텐츠 폭"
          description="본문이 들어가는 가운데 영역의 폭입니다."
        />
        <Table small>
          <TableHeader>
            <TableRow>
              <TableHead>변수</TableHead>
              <TableHead>값</TableHead>
              <TableHead>무엇</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>
                <Code className="text-xs">--krds-contents-size</Code>
              </TableCell>
              <TableCell>1200px</TableCell>
              <TableCell>본문 자체의 최대 폭</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <Code className="text-xs">--krds-contents-padding-x</Code>
              </TableCell>
              <TableCell>24px → 16px</TableCell>
              <TableCell>
                좌우 여백. <Code>1023px</Code> 이하에서 16px로 좁아집니다.
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <Code className="text-xs">--krds-contents-wrap-size</Code>
              </TableCell>
              <TableCell>1248px</TableCell>
              <TableCell>
                본문 1200px + 좌우 24px. 바깥 상자에 주는 값입니다.
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>

        <Subsection level="h3">
          <Heading
            level="h3"
            title=".inner — KRDS가 주는 유일한 레이아웃 클래스"
          />
          <Body className="leading-relaxed mb-3">
            위 세 변수를 묶어 놓은 클래스입니다. Header·Footer가 안에서 이걸
            쓰고, 본문에도 같은 클래스를 쓰면 좌우가 정확히 맞습니다.
          </Body>
          <CodeBlock
            language="css"
            code={`/* KRDS가 정의하는 전부 */
.inner {
  max-width: var(--krds-contents-wrap-size); /* 1248px */
  padding-left: var(--krds-contents-padding-x);
  padding-right: var(--krds-contents-padding-x);
  margin: 0 auto;
}`}
          />
          <Body className="leading-relaxed mt-4">
            가운데 정렬까지 들어 있으니 본문 바깥에 한 번 두면 됩니다.
          </Body>
          <CodeBlock
            language="html"
            code={`<main id="main">
  <div class="inner">
    <!-- 본문 -->
  </div>
</main>`}
          />
          <Card variant="filled" className="mt-4">
            <CardBody>
              <Body>
                <strong>
                  <Code>.inner</Code>를 겹쳐 쓰지 마세요.
                </strong>{' '}
                안쪽에 또 두면 좌우 여백이 두 번 들어가 본문이 48px 좁아집니다.
                Header·Footer·Masthead는 <em>자기 안에서</em> 이미 쓰고 있으니,
                그 바깥을 다시 감쌀 필요도 없습니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="breakpoints"
          title="브레이크포인트"
          description="다섯 개입니다. 360·768·1024·1280·1440px."
        />
        <Table small>
          <TableHeader>
            <TableRow>
              <TableHead>이름</TableHead>
              <TableHead>값</TableHead>
              <TableHead>무엇이 바뀌나</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {BREAKPOINTS.map(([name, value, what]) => (
              <TableRow key={name}>
                <TableCell>
                  <Code className="text-xs">{`$breakpoint-${name}`}</Code>
                </TableCell>
                <TableCell>{value}</TableCell>
                <TableCell>{what}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body>
              <strong>
                브레이크포인트는 CSS 변수가 아니라 SCSS 변수입니다.
              </strong>{' '}
              미디어쿼리 조건에는 <Code>var()</Code>를 쓸 수 없기 때문입니다 —
              CSS 명세의 제약입니다. 그래서 내 CSS에서는 값을 직접 적거나, 아래
              믹스인을 씁니다.
            </Body>
          </CardBody>
        </Card>

        <Subsection level="h3">
          <Heading level="h3" title="경계값 — 1023인가 1024인가" />
          <Body className="leading-relaxed mb-3">
            KRDS SCSS는 아래 일곱 가지 범위를 믹스인으로 씁니다. 이름을 알아둘
            값어치가 있습니다 — <strong>이하 조건은 1px을 뺀 값</strong>이라,
            손으로 적을 때 <Code>1024px</Code>로 쓰면 1024px 화면에서 두 규칙이
            겹칩니다.
          </Body>
          <Table small>
            <TableHeader>
              <TableRow>
                <TableHead>믹스인</TableHead>
                <TableHead>범위</TableHead>
                <TableHead>대상</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MIXINS.map(([name, range, target]) => (
                <TableRow key={name}>
                  <TableCell>
                    <Code className="text-xs">{name}</Code>
                  </TableCell>
                  <TableCell>{range}</TableCell>
                  <TableCell>{target}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Card variant="filled" className="mt-4">
            <CardBody>
              <Body>
                <strong>
                  믹스인은 <Code>@hanui/vue</Code>에 들어 있지 않습니다.
                </strong>{' '}
                패키지가 싣는 것은 컴파일된 <Code>dist/vue.css</Code>와 타입
                뿐이라, SCSS 원본은 받을 수 없습니다. 그래서 미디어쿼리는 직접
                적습니다 — 아래 값이 위 표의 범위와 같습니다.
              </Body>
            </CardBody>
          </Card>
          <CodeBlock
            language="css"
            code={`.card-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--krds-gap-7);
}

@media (max-width: 1023px) {
  .card-list { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 767px) {
  .card-list { grid-template-columns: 1fr; }
}`}
          />
        </Subsection>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="page-structure"
          title="페이지 골격"
          description="KRDS가 템플릿을 주지 않으니, 컴포넌트가 들어가는 순서만 맞춥니다."
        />
        <Body className="leading-relaxed mb-4">
          hanui Vue 컴포넌트로 공공 사이트 한 페이지를 짜면 이 순서가 됩니다.
          순서 자체가 접근성 요구사항입니다 — 건너뛰기 링크가 맨 처음, 기관 식별
          표시가 맨 끝입니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<template>
  <!-- 1. 본문 바로가기 — 키보드 사용자가 처음 만나는 요소 -->
  <SkipLink :links="[{ href: '#main', label: '본문 바로가기' }]" />

  <!-- 2. 정부 기관 식별 띠 -->
  <Masthead />

  <!-- 3. 헤더 + 주 메뉴 -->
  <Header>
    <template #menu>
      <MainMenu :items="menuItems" />
    </template>
  </Header>

  <!-- 4. 현재 위치 -->
  <div class="inner">
    <Breadcrumb :items="breadcrumbItems" />
  </div>

  <!-- 5. 본문 — id가 SkipLink의 href와 맞아야 한다 -->
  <main id="main">
    <div class="inner">
      <h1>민원 신청</h1>
      <!-- 내용 -->
    </div>
  </main>

  <!-- 6. 푸터 -->
  <Footer />

  <!-- 7. 기관 정보 -->
  <Identifier />
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body>
              좌측 메뉴가 있는 페이지라면 <Code>SideNavigation</Code>을 본문과
              나란히 두고, 사이 간격은{' '}
              <Code>--krds-pc-gap-layout-left-contents</Code>(64px)를 씁니다.
              우측 영역은 <Code>--krds-pc-gap-layout-contents-right</Code>
              (40px)입니다. <strong>두 토큰 모두 모바일 짝이 없습니다</strong> —
              한 칼럼으로 쌓이는 화면에는 해당하는 자리가 없기 때문입니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="zoom"
          title="화면 크기 조절"
          description="KRDS에는 페이지 전체를 확대하는 기능이 따로 있습니다."
        />
        <Body className="leading-relaxed mb-4">
          KRDS는 &quot;화면크기&quot; 메뉴(원본 <Code>resize.html</Code>)로 다섯
          단계 확대를 제공합니다. 값은 <Code>--krds-zoom-small</Code>(0.9) ·{' '}
          <Code>medium</Code>(1) · <Code>large</Code>(1.1) · <Code>xlarge</Code>
          (1.3) · <Code>xxlarge</Code>(1.5)이고, 원본 스크립트는 이 값을{' '}
          <Code>body</Code>의 <Code>zoom</Code>에 넣습니다.
        </Body>
        <Card variant="filled">
          <CardBody>
            <List>
              <ListItem>
                <strong>미디어쿼리는 따라오지 않습니다.</strong>{' '}
                <Code>zoom</Code>은 요소를 키우지만 미디어쿼리는 실제 뷰포트
                폭을 그대로 봅니다. 1.5배에서 3칼럼 그리드는 3칼럼으로 남아
                좁아지므로, 가로 스크롤이 생기지 않게 최소 폭을 두지 마세요.
              </ListItem>
              <ListItem>
                <strong>hanui Vue에는 아직 이 컴포넌트가 없습니다.</strong> 27개
                중에 없습니다(2026-11-30). 필요하면 KRDS 원본 마크업과
                스크립트를 그대로 쓰면 됩니다.
              </ListItem>
              <ListItem>
                <strong>브라우저 확대와 별개입니다.</strong> 사용자가 Ctrl+＋로
                키우는 것은 뷰포트가 좁아지므로 미디어쿼리가 반응합니다. 이쪽이
                본래 보장해야 하는 경로입니다 — KWCAG 2.2는 200% 확대에서 내용
                손실이 없어야 한다고 봅니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
      </Section>

      <Section level="h2">
        <Heading level="h2" id="accessibility" title="접근성" />
        <Card variant="filled">
          <CardBody>
            <List>
              <ListItem>
                <strong>
                  시각적 순서와 DOM 순서를 어긋나게 하지 않습니다.
                </strong>{' '}
                <Code>order</Code>·<Code>row-reverse</Code>로 위치만 바꾸면
                키보드 초점이 화면과 다른 순서로 움직입니다. 모바일에서 순서를
                바꿔야 하면 마크업을 바꾸세요.
              </ListItem>
              <ListItem>
                <strong>가로 스크롤을 만들지 않습니다.</strong> 320px 폭에서
                가로 스크롤이 생기면 KWCAG 2.2 리플로우 항목에 걸립니다. 고정
                <Code>width</Code> 대신 <Code>max-width</Code>를 씁니다.
              </ListItem>
              <ListItem>
                <strong>
                  <Code>&lt;main&gt;</Code>은 한 페이지에 하나입니다.
                </strong>{' '}
                그리고 그 <Code>id</Code>가 <Code>SkipLink</Code>의 목적지와
                같아야 건너뛰기가 동작합니다.
              </ListItem>
              <ListItem>
                <strong>
                  KRDS가 <Code>overflow-x: hidden</Code>을 body에 걸어둡니다.
                </strong>{' '}
                넘치는 요소가 잘려서 <em>보이지 않을</em> 뿐 사라진 게 아닙니다
                — 레이아웃이 깨졌는지 확인할 때 이 규칙을 잠시 끄고 보세요.
              </ListItem>
            </List>
          </CardBody>
        </Card>
      </Section>

      <PageNavigation
        prev={{ title: 'Border Radius', href: '/docs/border-radius' }}
      />
    </>
  );
}
