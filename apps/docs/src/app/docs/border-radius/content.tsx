'use client';

// KRDS 원본 CSS를 그대로 쓰는 전제로 썼다. Tailwind rounded-* 유틸리티는 없다.
// 토큰 이름과 값은 vendor/krds-uiux .../token/krds_tokens.css에서 읽었다.
// 미리보기 둥글기를 px로 적는 이유: KRDS는 1rem=10px인데 이 문서 사이트는
// 16px이라 rem을 그대로 쓰면 1.6배로 보인다.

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

/** KRDS 모서리 토큰. rem은 krds_tokens.css 그대로, px는 1rem=10px 기준. */
const RADII = [
  ['xsmall1', '0.2rem', 2],
  ['xsmall2', '0.2rem', 2],
  ['xsmall3', '0.2rem', 2],
  ['small1', '0.4rem', 4],
  ['small2', '0.4rem', 4],
  ['small3', '0.4rem', 4],
  ['medium1', '0.6rem', 6],
  ['medium2', '0.6rem', 6],
  ['medium3', '0.8rem', 8],
  ['medium4', '0.8rem', 8],
  ['large1', '1rem', 10],
  ['large2', '1rem', 10],
  ['xlarge1', '1.2rem', 12],
  ['xlarge2', '1.2rem', 12],
  ['max', '100rem', 9999],
] as const;

export default function BorderRadiusPage() {
  return (
    <>
      <Heading
        level="h1"
        title="Border Radius"
        description="KRDS 모서리 둥글기 토큰입니다. 이름은 15개지만 실제 값은 6가지입니다."
      />

      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Card variant="filled">
          <CardBody>
            <Body>
              모서리는 <Code>--krds-radius-*</Code> 변수로만 제공됩니다.
              유틸리티 클래스는 없고, 내 CSS에서{' '}
              <Code>border-radius: var(--krds-radius-large1)</Code>처럼 씁니다.
              KRDS 컴포넌트의 모서리는 이미 맞춰져 있으니 직접 쓰는 건 내가 만든
              요소뿐입니다.
            </Body>
          </CardBody>
        </Card>

        <div className="mt-6 flex flex-wrap gap-4">
          {[
            ['small1', 4],
            ['medium3', 8],
            ['large1', 10],
            ['xlarge2', 12],
            ['max', 9999],
          ].map(([name, px]) => (
            <div key={name as string} className="text-center">
              <div
                className="h-20 w-20 bg-krds-primary-10 border border-krds-primary-30"
                style={{ borderRadius: `${px}px` }}
              />
              <Code className="text-xs mt-2 inline-block">
                {name as string}
              </Code>
            </div>
          ))}
        </div>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="scale"
          title="토큰 표"
          description="이름이 다르고 값이 같은 쌍이 많습니다."
        />
        <Table small>
          <TableHeader>
            <TableRow>
              <TableHead>토큰</TableHead>
              <TableHead>값</TableHead>
              <TableHead>미리보기</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {RADII.map(([name, rem, px]) => (
              <TableRow key={name}>
                <TableCell>
                  <Code className="text-xs">{`--krds-radius-${name}`}</Code>
                </TableCell>
                <TableCell>
                  {rem}{' '}
                  <span className="text-krds-gray-60">
                    ({px === 9999 ? '완전한 원' : `${px}px`})
                  </span>
                </TableCell>
                <TableCell>
                  <span
                    className="inline-block h-8 w-12 bg-krds-gray-10 border border-krds-gray-30"
                    style={{ borderRadius: `${px}px` }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body>
              <strong>
                왜 <Code>xsmall1</Code>·<Code>xsmall2</Code>·
                <Code>xsmall3</Code>가 다 0.2rem인가요?
              </strong>{' '}
              KRDS가 <em>쓰임새</em>마다 이름을 따로 두고 값은 겹치게 두었기
              때문입니다. 지금은 같아도 나중에 한쪽만 바뀔 수 있습니다. 그래서{' '}
              <strong>값이 같다고 이름을 바꿔 쓰지 않습니다</strong> — 쓰임새에
              맞는 이름을 고르면 KRDS가 값을 조정할 때 따라갑니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="usage"
          title="쓰는 곳"
          description="KRDS 컴포넌트가 실제로 어느 토큰을 쓰는지 보고 맞춥니다."
        />
        <Table small>
          <TableHeader>
            <TableRow>
              <TableHead>요소</TableHead>
              <TableHead>토큰</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>체크박스·배지처럼 작은 표식</TableCell>
              <TableCell>
                <Code className="text-xs">--krds-radius-xsmall1</Code>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>입력창·버튼</TableCell>
              <TableCell>
                <Code className="text-xs">--krds-radius-small1</Code> ~{' '}
                <Code className="text-xs">medium2</Code>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>카드·패널</TableCell>
              <TableCell>
                <Code className="text-xs">--krds-radius-xlarge2</Code>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>칩·태그처럼 알약 모양</TableCell>
              <TableCell>
                <Code className="text-xs">--krds-radius-max</Code>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>

        <CodeBlock
          language="css"
          code={`/* 내가 만든 카드 안에 썸네일을 넣을 때 */
.my-card {
  border-radius: var(--krds-radius-xlarge2); /* 12px */
}

.my-card .thumb {
  /* 바깥보다 한 단계 작게 둬서 안쪽 요소로 보이게 한다 */
  border-radius: var(--krds-radius-large1); /* 10px */
}`}
        />
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="nesting"
          title="겹칠 때"
          description="둥근 상자 안에 둥근 상자를 넣으면 테두리가 어긋나 보입니다."
        />
        <Body className="leading-relaxed mb-4">
          안쪽 모서리를 바깥과 같게 두면 두 곡선 사이가 벌어져 보입니다. 안쪽은{' '}
          <strong>바깥 값에서 여백만큼 뺀 값</strong>이 맞지만, KRDS 토큰은
          단계가 정해져 있으니 계산한 값에 가장 가까운 아래 단계를 고릅니다.
        </Body>
        <CodeBlock
          language="css"
          code={`/* 바깥 12px, 안쪽 여백 4px → 계산값 8px → medium3 */
.outer {
  border-radius: var(--krds-radius-xlarge2); /* 12px */
  padding: 0.4rem;                           /* 4px */
}

.outer > .inner {
  border-radius: var(--krds-radius-medium3); /* 8px */
}`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body>
              <strong>여백이 없으면 같은 값을 씁니다.</strong> 안쪽 요소가
              바깥에 딱 붙으면(여백 0) 두 모서리가 같아야 겹칩니다. 이때{' '}
              <Code>overflow: hidden</Code>으로 바깥이 안쪽을 자르게 하는 쪽이
              더 안전합니다 — 안쪽 값을 따로 관리하지 않아도 됩니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      <Section level="h2">
        <Heading level="h2" id="pitfalls" title="주의할 것" />
        <Card variant="filled">
          <CardBody>
            <List>
              <ListItem>
                <strong>
                  <Code>max</Code>는 100rem(1000px)입니다.
                </strong>{' '}
                <Code>9999px</Code>처럼 큰 값을 넣는 흔한 방법과 같은 효과지만,
                세로로 아주 긴 요소에 쓰면 완전한 알약이 되지 않습니다. 알약
                모양은 높이가 1000px보다 작을 때만 보장됩니다.
              </ListItem>
              <ListItem>
                <strong>퍼센트로 적지 않습니다.</strong>{' '}
                <Code>border-radius: 50%</Code>는 요소 너비·높이에 따라 타원이
                됩니다. 정원이 필요하면 너비와 높이를 같게 두고{' '}
                <Code>--krds-radius-max</Code>를 씁니다.
              </ListItem>
              <ListItem>
                <strong>고대비 모드에서도 그대로입니다.</strong> 모서리 토큰은
                색상과 달리 모드별로 갈라지지 않습니다 — 한 번 정하면 끝입니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
      </Section>

      <PageNavigation
        prev={{ title: 'Spacing', href: '/docs/spacing' }}
        next={{ title: 'Layout', href: '/docs/layout' }}
      />
    </>
  );
}
