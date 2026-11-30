'use client';

// KRDS 원본 CSS를 그대로 쓰는 전제로 썼다. Tailwind p-4·gap-2 유틸리티도,
// React 컴포넌트의 gap/padding props도 없다 — 값은 모두 KRDS CSS 변수다.
// 토큰 이름과 값은 vendor/krds-uiux .../token/krds_tokens.css에서 읽었다.
// px 환산은 KRDS의 1rem = 10px 기준(html { font-size: 62.5% }).

import {
  PageSection as Section,
  Heading,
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

/** --krds-number-* 원시 스케일. [이름, rem, px] */
const NUMBERS = [
  ['0', '0rem', '0'],
  ['1', '0.1rem', '1px'],
  ['2', '0.2rem', '2px'],
  ['3', '0.4rem', '4px'],
  ['4', '0.6rem', '6px'],
  ['5', '0.8rem', '8px'],
  ['6', '1rem', '10px'],
  ['7', '1.2rem', '12px'],
  ['8', '1.6rem', '16px'],
  ['9', '2rem', '20px'],
  ['10', '2.4rem', '24px'],
  ['11', '2.8rem', '28px'],
  ['12', '3.2rem', '32px'],
  ['13', '3.6rem', '36px'],
  ['14', '4rem', '40px'],
  ['15', '4.4rem', '44px'],
  ['16', '4.8rem', '48px'],
  ['17', '5.6rem', '56px'],
  ['18', '6.4rem', '64px'],
  ['19', '7.2rem', '72px'],
  ['20', '8rem', '80px'],
  ['21', '9.6rem', '96px'],
  ['max', '100rem', '1000px'],
] as const;

/** --krds-gap-* 간격 스케일. [이름, 참조 number, px] */
const GAPS = [
  ['1', 'number-2', 2],
  ['2', 'number-3', 4],
  ['3', 'number-5', 8],
  ['4', 'number-7', 12],
  ['5', 'number-8', 16],
  ['6', 'number-9', 20],
  ['7', 'number-10', 24],
  ['8', 'number-12', 32],
  ['9', 'number-14', 40],
  ['10', 'number-16', 48],
  ['11', 'number-18', 64],
  ['12', 'number-20', 80],
] as const;

/** --krds-{pc|mobile}-gap-layout-*. [이름, PC px, 모바일 px, 쓰는 자리] */
const LAYOUT_GAPS = [
  ['h1-h2', '48px', '32px', 'h1 다음 첫 h2까지'],
  ['h2-h2', '80px', '40px', 'h2 절과 절 사이'],
  ['h2-h3', '40px', '24px', 'h2 다음 첫 h3까지'],
  ['h3-h3', '64px', '32px', 'h3 절과 절 사이'],
  ['h3-h4', '24px', '16px', 'h3 다음 첫 h4까지'],
  ['h4-h4', '40px', '24px', 'h4 절과 절 사이'],
  ['h4-h5', '16px', '12px', 'h4 다음 첫 h5까지'],
  ['h5-h5', '32px', '16px', 'h5 절과 절 사이'],
  ['title-body-small', '16px', '8px', '제목과 본문 사이 (좁게)'],
  ['title-body-medium', '20px', '12px', '제목과 본문 사이 (기본)'],
  ['title-body-large', '24px', '20px', '제목과 본문 사이 (넓게)'],
  ['text-text-small', '12px', '10px', '문단과 문단 사이 (좁게)'],
  ['text-text-medium', '16px', '12px', '문단과 문단 사이 (기본)'],
  ['text-text-large', '20px', '16px', '문단과 문단 사이 (넓게)'],
  ['image-text-small', '20px', '16px', '이미지와 글 사이 (좁게)'],
  ['image-text-medium', '24px', '20px', '이미지와 글 사이 (기본)'],
  ['image-text-large', '32px', '24px', '이미지와 글 사이 (넓게)'],
  ['header-breadcrumb', '24px', '16px', '헤더와 breadcrumb 사이'],
  ['breadcrumb-h1', '40px', '32px', 'breadcrumb와 h1 사이'],
  ['contents-footer', '64px', '40px', '본문 끝과 푸터 사이'],
] as const;

export default function SpacingPage() {
  return (
    <>
      <Heading
        level="h1"
        title="Spacing"
        description="KRDS 간격 체계입니다. 토큰이 네 겹으로 쌓여 있어서, 어느 겹을 쓸지만 고르면 됩니다."
      />

      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Card variant="filled">
          <CardBody>
            <Body>
              간격은 <Code>--krds-*</Code> 변수로만 제공됩니다. 유틸리티
              클래스는 없고, 내 CSS에서 <Code>gap: var(--krds-gap-5)</Code>처럼
              씁니다. KRDS 컴포넌트 내부 간격은 이미 맞춰져 있으니 직접 쓰는 건{' '}
              <strong>내가 짠 레이아웃</strong>뿐입니다.
            </Body>
          </CardBody>
        </Card>

        <Body className="leading-relaxed mt-4">
          네 겹은 이렇게 쌓입니다. 아래로 갈수록 결정이 줄어듭니다.
        </Body>

        <Table small className="mt-4">
          <TableHeader>
            <TableRow>
              <TableHead>겹</TableHead>
              <TableHead>토큰</TableHead>
              <TableHead>언제 쓰나</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>원시</TableCell>
              <TableCell>
                <Code className="text-xs">--krds-number-*</Code>
              </TableCell>
              <TableCell>
                아래 세 겹에 맞는 것이 없을 때만. 거의 안 씁니다.
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>간격</TableCell>
              <TableCell>
                <Code className="text-xs">--krds-gap-1 ~ 12</Code>
              </TableCell>
              <TableCell>
                요소와 요소 사이. <Code>gap</Code>·<Code>margin</Code>의 기본
                선택지.
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>레이아웃</TableCell>
              <TableCell>
                <Code className="text-xs">
                  --krds-{'{'}pc|mobile{'}'}-gap-layout-*
                </Code>
              </TableCell>
              <TableCell>
                제목·문단·절 사이.{' '}
                <strong>쓰임새가 이름에 적혀 있습니다.</strong>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>컴포넌트</TableCell>
              <TableCell>
                <Code className="text-xs">
                  --krds-{'{'}pc|mobile{'}'}-padding-card-*
                </Code>
              </TableCell>
              <TableCell>카드 안쪽 여백.</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="layout-gap"
          title="레이아웃 간격"
          description="글의 구조를 만드는 간격입니다. 여기서 시작하세요."
        />
        <Body className="leading-relaxed mb-4">
          이름이 <Code>h2-h3</Code>처럼 <strong>무엇과 무엇 사이인지</strong>로
          되어 있습니다. 그래서 값을 고민할 필요가 없습니다 — 지금 쓰는 자리의
          이름을 찾으면 됩니다. PC와 모바일이 별도 토큰입니다.
        </Body>

        <Table small>
          <TableHeader>
            <TableRow>
              <TableHead>토큰</TableHead>
              <TableHead>PC</TableHead>
              <TableHead>모바일</TableHead>
              <TableHead>자리</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {LAYOUT_GAPS.map(([name, pc, mb, use]) => (
              <TableRow key={name}>
                <TableCell>
                  <Code className="text-xs">{name}</Code>
                </TableCell>
                <TableCell>{pc}</TableCell>
                <TableCell>{mb}</TableCell>
                <TableCell>{use}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <CodeBlock
          language="css"
          code={`/* 토큰 이름 앞에 pc- 또는 mobile-을 붙여 쓴다 */
.section + .section {
  margin-top: var(--krds-pc-gap-layout-h2-h2);   /* 80px */
}

.section > h2 + p {
  margin-top: var(--krds-pc-gap-layout-title-body-medium); /* 20px */
}

@media (max-width: 1023px) {
  .section + .section {
    margin-top: var(--krds-mobile-gap-layout-h2-h2); /* 40px */
  }
  .section > h2 + p {
    margin-top: var(--krds-mobile-gap-layout-title-body-medium); /* 12px */
  }
}`}
        />

        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body>
              <strong>
                모바일에는 <Code>left-contents</Code>·
                <Code>contents-right</Code>가 없습니다.
              </strong>{' '}
              PC에만 있는 토큰입니다(각각 64px, 40px) — 좌측 메뉴·우측 영역과
              본문 사이 간격이라, 한 칼럼으로 쌓이는 모바일에는 해당하는 자리가
              없습니다. 모바일 대응을 쓸 때 이 둘을 찾지 마세요.
            </Body>
          </CardBody>
        </Card>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="gap"
          title="간격 스케일"
          description="구조가 아닌 그냥 요소 사이 간격입니다."
        />
        <Body className="leading-relaxed mb-4">
          버튼 두 개 사이, 배지 목록 사이처럼 레이아웃 토큰에 해당하는 이름이
          없을 때 씁니다. 12단계입니다.
        </Body>

        <Table small>
          <TableHeader>
            <TableRow>
              <TableHead>토큰</TableHead>
              <TableHead>값</TableHead>
              <TableHead>참조</TableHead>
              <TableHead>미리보기</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {GAPS.map(([name, ref, px]) => (
              <TableRow key={name}>
                <TableCell>
                  <Code className="text-xs">{`--krds-gap-${name}`}</Code>
                </TableCell>
                <TableCell>{px}px</TableCell>
                <TableCell>
                  <Code className="text-xs">{ref}</Code>
                </TableCell>
                <TableCell>
                  <span
                    className="inline-block h-4 bg-krds-primary-30"
                    style={{ width: `${px}px` }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <CodeBlock
          language="css"
          code={`.button-row {
  display: flex;
  gap: var(--krds-gap-4); /* 12px */
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--krds-gap-2); /* 4px */
}`}
        />
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="card-padding"
          title="카드 안쪽 여백"
          description="네 단계뿐이고, 모바일에서 좁아집니다."
        />
        <Table small>
          <TableHeader>
            <TableRow>
              <TableHead>토큰</TableHead>
              <TableHead>PC</TableHead>
              <TableHead>모바일</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              ['large', '40px', '24px'],
              ['medium', '32px', '24px'],
              ['small', '24px', '20px'],
              ['xsmall', '16px', '12px'],
            ].map(([name, pc, mb]) => (
              <TableRow key={name}>
                <TableCell>
                  <Code className="text-xs">{`--krds-{pc|mobile}-padding-card-${name}`}</Code>
                </TableCell>
                <TableCell>{pc}</TableCell>
                <TableCell>{mb}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Body className="leading-relaxed mt-4">
          모바일에서 <Code>large</Code>와 <Code>medium</Code>이 둘 다 24px로
          같아집니다. 좁은 화면에서는 단계를 더 벌릴 여유가 없다는 뜻입니다 —
          PC에서 둘을 구분해 썼다면 모바일에서는 같아 보이는 게 정상입니다.
        </Body>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="numbers"
          title="원시 스케일"
          description="위 세 겹이 참조하는 값입니다. 직접 쓰는 건 마지막 수단입니다."
        />
        <Body className="leading-relaxed mb-4">
          4px까지는 촘촘하고(0·1·2·4·6·8) 그 위로는 넓게 뜁니다. KRDS가 작은
          값에서만 세밀한 조정을 허용한다는 뜻입니다.
        </Body>
        <Table small>
          <TableHeader>
            <TableRow>
              <TableHead>토큰</TableHead>
              <TableHead>rem</TableHead>
              <TableHead>px</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {NUMBERS.map(([name, rem, px]) => (
              <TableRow key={name}>
                <TableCell>
                  <Code className="text-xs">{`--krds-number-${name}`}</Code>
                </TableCell>
                <TableCell>{rem}</TableCell>
                <TableCell>{px}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body>
              <strong>
                <Code>--krds-number-*</Code>를 직접 쓰면 쓰임새 정보가
                사라집니다.
              </strong>{' '}
              <Code>margin-top: var(--krds-number-20)</Code>은 80px이라는 사실만
              남고, 왜 80px인지는 아무도 모릅니다.{' '}
              <Code>var(--krds-pc-gap-layout-h2-h2)</Code>는 같은 80px이면서{' '}
              <em>절과 절 사이</em>라고 말합니다. KRDS가 값을 조정하면 뒤쪽만
              따라갑니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="height"
          title="높이 토큰"
          description="간격은 아니지만 같은 스케일에서 나옵니다."
        />
        <Body className="leading-relaxed mb-3">
          버튼·입력창 높이를 맞출 때 씁니다. <Code>--krds-size-height-1</Code>
          부터 <Code>11</Code>까지 8·16·20·24· 32·40·48·56·64·72·80px입니다.
          아이콘 크기(
          <Code>--krds-icon--size-*</Code>)도 이 값을 참조합니다.
        </Body>
        <CodeBlock
          language="css"
          code={`.my-toolbar-button {
  height: var(--krds-size-height-6); /* 40px — KRDS 중간 버튼과 같은 높이 */
}`}
        />
      </Section>

      <Section level="h2">
        <Heading level="h2" id="pitfalls" title="주의할 것" />
        <Card variant="filled">
          <CardBody>
            <List>
              <ListItem>
                <strong>1rem은 10px입니다.</strong> KRDS가 <Code>html</Code>에{' '}
                <Code>font-size: 62.5%</Code>를 걸기 때문입니다. 다른 기준으로
                rem을 쓰던 CSS를 가져오면 여백이 한 번에 좁아집니다.
              </ListItem>
              <ListItem>
                <strong>반응형 기준점이 두 개입니다.</strong> KRDS는 콘텐츠 좌우
                여백을 <Code>1023px</Code> 이하에서 바꾸고, 본문 글자 크기는{' '}
                <Code>767px</Code> 이하에서 바꿉니다. 간격을 어디에 맞출지 먼저
                정하세요 — 레이아웃 간격은 1023px이 자연스럽습니다.
              </ListItem>
              <ListItem>
                <strong>margin을 양쪽에 주고 겹치길 기대하지 않습니다.</strong>{' '}
                KRDS는 아래쪽(<Code>margin-top</Code>) 한 방향으로 간격을
                줍니다. 위아래 둘 다 주면 flex·grid 안에서 margin collapse가
                일어나지 않아 간격이 두 배가 됩니다.
              </ListItem>
              <ListItem>
                <strong>간격으로 의미를 만들지 않습니다.</strong> 넓은 간격이
                &quot;다른 묶음&quot;을 뜻한다고 스크린리더는 모릅니다. 묶음은{' '}
                <Code>&lt;section&gt;</Code>·<Code>&lt;fieldset&gt;</Code>과
                제목으로 표시하고, 간격은 그걸 눈에 보이게만 합니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
      </Section>

      <PageNavigation
        prev={{ title: 'Typography', href: '/docs/typography' }}
        next={{ title: 'Border Radius', href: '/docs/border-radius' }}
      />
    </>
  );
}
