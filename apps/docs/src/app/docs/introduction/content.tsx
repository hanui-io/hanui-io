'use client';

// Vue 기준으로 썼다. Tailwind·Radix·Reka UI 언급을 모두 뺐다 —
// @hanui/vue의 peerDependencies는 `vue` 하나이고, 스타일은 KRDS 원본 CSS다.
// 숫자(27개, CSS 용량)는 2026-11-30에 실제로 측정한 값이다.

import {
  PageSection as Section,
  Heading,
  Subsection,
  PageNavigation,
} from '@/components/content';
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

export default function IntroductionPage() {
  return (
    <>
      <Heading
        level="h1"
        title="Introduction"
        description="공공기관 웹사이트를 만들 때마다 KRDS 가이드를 뒤지고, 접근성을 점검하고, 같은 컴포넌트를 다시 만드셨죠. HANUI는 그걸 한 번만 하자고 만든 것입니다."
      />

      <Section>
        <Heading level="h2" id="what-is-hanui" title="HANUI가 무엇인가요" />
        <Body className="leading-relaxed mb-4">
          <strong>KRDS 마크업과 CSS를 그대로 쓰는 Vue 3 컴포넌트</strong>
          입니다. 디자인을 새로 그리지 않았습니다 — 정부 디자인 시스템(KRDS)
          v1.1.0이 배포한 HTML과 스타일시트를 받아, 그 구조를 유지한 채 Vue
          컴포넌트로 감쌌습니다.
        </Body>
        <Card variant="filled">
          <CardBody>
            <List variant="check">
              <ListItem>
                <strong>화면이 KRDS 원본과 같습니다.</strong> 클래스 이름도{' '}
                <Code>.krds-btn</Code>, <Code>.krds-tab-area</Code>처럼 원본
                그대로입니다.
              </ListItem>
              <ListItem>
                <strong>접근성은 고쳐서 넣었습니다.</strong> 원본의 동작·ARIA
                결함을 찾아 바로잡았습니다 — 뒤에서 설명합니다.
              </ListItem>
              <ListItem>
                <strong>의존성이 Vue 하나입니다.</strong> UI 라이브러리를 더
                끌어오지 않습니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
      </Section>

      <Section>
        <Heading
          level="h2"
          id="why-krds-original"
          title="왜 KRDS 원본을 그대로 쓰나요"
          description="검수를 통과하는 것이 목적이기 때문입니다."
        />
        <Body className="leading-relaxed mb-4">
          공공기관 납품에는 웹 접근성 심사와 KRDS 준수 점검이 따라옵니다. 디자인
          시스템을 새로 만들면 &quot;KRDS를 따랐다&quot;를 매번 증명해야 합니다.
          원본 마크업과 CSS를 그대로 쓰면{' '}
          <strong>증명할 것이 줄어듭니다</strong> — 다른 점만 설명하면 됩니다.
        </Body>
        <Body className="leading-relaxed">
          대신 원본의 결함도 같이 들어옵니다. 그래서 고친 곳은 컴포넌트마다
          문서에 적어둡니다. 점검에서 &quot;왜 원본과 다른가&quot;를 물으면 그
          문서가 답입니다.
        </Body>
      </Section>

      <Section>
        <Heading
          level="h2"
          id="krds-fixes"
          title="원본에서 고친 것"
          description="예를 들면 이런 것들입니다."
        />
        <Card variant="filled">
          <CardBody>
            <List variant="dash">
              <ListItem>
                <strong>Tab</strong> — 원본은 <Code>role=&quot;tab&quot;</Code>
                을 <Code>&lt;li&gt;</Code>에 두는데 초점은 안쪽{' '}
                <Code>&lt;button&gt;</Code>이 받습니다. 그래서 스크린리더가
                &quot;탭 1/2&quot;이 아니라 &quot;버튼&quot;으로 읽습니다.
                역할을 초점 받는 요소로 옮겼습니다.
              </ListItem>
              <ListItem>
                <strong>CheckArea</strong> — 원본에는 진짜{' '}
                <Code>&lt;fieldset&gt;</Code>도 <Code>&lt;legend&gt;</Code>도
                없습니다(<Code>div.fieldset</Code>만 있습니다). 라디오 그룹에
                접근 가능한 이름이 없어서, 스크린리더가 선택지만 읽고 무엇을
                고르는 중인지는 알려주지 못합니다.
              </ListItem>
              <ListItem>
                <strong>MobileMenu</strong> — 원본 스크립트가 바깥 요소를{' '}
                <Code>inert</Code>로 만들 때 <Code>#footer</Code>를 찾는데, KRDS
                푸터 id는 <Code>krds-footer</Code>입니다. 그래서 적용되지
                않았습니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Body className="leading-relaxed mt-4">
          고친 내용은 각 컴포넌트 문서의 <strong>접근성</strong> 절에 있습니다.
        </Body>
      </Section>

      <Section>
        <Heading level="h2" id="status" title="지금 어디까지 왔나" />
        <Table small>
          <TableHeader>
            <TableRow>
              <TableHead>항목</TableHead>
              <TableHead>현재</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>컴포넌트</TableCell>
              <TableCell>
                <strong>27개</strong> / KRDS 공식 55종
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>기준 KRDS 버전</TableCell>
              <TableCell>v1.1.0 (HTML Component Kit)</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Vue</TableCell>
              <TableCell>
                <Code>^3.5.0</Code> — 유일한 peer dependency
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>스타일시트</TableCell>
              <TableCell>
                컴포넌트별로 나뉘어 있습니다 — 쓰는 것만 받습니다
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>

        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body>
              <strong>전체를 한 번에 받지 않습니다.</strong> 기반 CSS 하나와
              컴포넌트별 CSS를 따로 내놓습니다. 11개 컴포넌트를 쓰는 페이지로
              재보니 전체 묶음 <strong>gzip 99.5 kB</strong> → 쪼갠 쪽{' '}
              <strong>gzip 54.7 kB</strong>였습니다. 쓰는 컴포넌트가 적으면 더
              줄어듭니다.
            </Body>
            <Body className="mt-3">
              남은 몫은 <strong>아이콘</strong>입니다. KRDS 아이콘이 CSS 안에
              data URI로 박혀 있고 같은 아이콘이 상태별로 여러 번 복제됩니다 —
              서로 다른 아이콘 70개가 350번 들어갑니다. 외부 파일로 빼면 더
              줄지만, 받는 쪽 번들러가 작은 SVG를 다시 끼워 넣을 수 있어 아직
              하지 않았습니다. 숨기지 않고 적어둡니다.
            </Body>
          </CardBody>
        </Card>

        <Body className="leading-relaxed mt-4">
          <strong>아직 베타입니다.</strong> KRDS 55종 중 28종이 남았고, 그중
          12종은 KRDS가 HTML 원본을 주지 않아 직접 만들어야 합니다. 있는 것들은
          접근성까지 점검해서 넣었습니다.
        </Body>
      </Section>

      <Section>
        <Heading level="h2" id="how-to-use" title="쓰는 방법" />
        <Subsection level="h3">
          <Heading level="h3" title="패키지로 설치" />
          <Body className="leading-relaxed">
            <Code>@hanui/vue</Code>를 설치하고 스타일시트를 한 번 불러옵니다.
            KRDS가 갱신되면 버전만 올리면 됩니다.{' '}
            <strong>권장하는 길입니다.</strong>
          </Body>
        </Subsection>
        <Subsection level="h3">
          <Heading level="h3" title="소스를 복사해서" />
          <Body className="leading-relaxed">
            CLI로 컴포넌트 파일을 내 프로젝트에 복사해 직접 고쳐 쓸 수도
            있습니다. 다만 <strong>스타일시트는 복사되지 않습니다</strong> — 1MB
            단일 파일이라 쪼갤 수 없어서, 복사해 쓸 때도 <Code>@hanui/vue</Code>
            를 함께 설치해 CSS를 받습니다.
          </Body>
        </Subsection>
        <Body className="leading-relaxed mt-4">
          두 방법의 명령과 설정은{' '}
          <a href="/docs/installation" className="underline">
            Installation
          </a>
          에 있습니다.
        </Body>
      </Section>

      <Section>
        <Heading level="h2" id="styling" title="스타일을 바꾸려면" />
        <Body className="leading-relaxed mb-4">
          <strong>CSS 변수를 덮어씁니다.</strong> KRDS는 모든 색·간격·글자
          크기를 <Code>--krds-*</Code> 변수로 내놓습니다. 기관 색을 바꾸려면{' '}
          <Code>--krds-color-light-primary-50</Code>을 바꾸면, 그걸 참조하는
          버튼·링크·테두리가 함께 따라옵니다.
        </Body>
        <Card variant="filled">
          <CardBody>
            <Body>
              <strong>유틸리티 클래스는 없습니다.</strong> KRDS는{' '}
              <Code>p-4</Code>·<Code>bg-primary</Code> 같은 클래스를 주지
              않습니다. 내가 만든 요소의 스타일은 내 CSS에서 KRDS 변수를 써서
              적습니다 — <Code>gap: var(--krds-gap-5)</Code>처럼. 자세한 토큰
              목록은{' '}
              <a href="/docs/colors" className="underline">
                Colors
              </a>
              ·
              <a href="/docs/spacing" className="underline">
                Spacing
              </a>
              ·
              <a href="/docs/typography" className="underline">
                Typography
              </a>
              에 있습니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      <Section>
        <Heading level="h2" id="who-should-use" title="이런 분들에게" />
        <List variant="check">
          <ListItem>
            <strong>공공기관 SI 프로젝트</strong>를 하는 개발팀
          </ListItem>
          <ListItem>
            <strong>KRDS 준수</strong>가 계약 조건인 정부·지자체 사이트
          </ListItem>
          <ListItem>
            <strong>웹 접근성 심사</strong>를 통과해야 하는 프로젝트
          </ListItem>
          <ListItem>
            KRDS 원본을 받아 쓰다가 <strong>접근성 결함을 발견한</strong> 개발자
          </ListItem>
        </List>
      </Section>

      <Section>
        <Heading level="h2" id="browser-support" title="브라우저" />
        <Body className="mb-4">
          최신 브라우저를 지원합니다. IE는 지원하지 않습니다.
        </Body>
        <List variant="dash">
          <ListItem>Chrome, Edge, Safari, Firefox — 최신 2개 버전</ListItem>
        </List>
        <Body className="leading-relaxed mt-4">
          KRDS 원본 CSS가 요구하는 범위와 같습니다. 공공기관 환경에서 구형
          브라우저 지원이 필요하면 KRDS 쪽 기준을 먼저 확인하세요 — hanui가 따로
          넓히지 않습니다.
        </Body>
      </Section>

      <PageNavigation
        next={{ title: 'Installation', href: '/docs/installation' }}
      />
    </>
  );
}
