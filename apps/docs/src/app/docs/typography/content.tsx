'use client';

// KRDS 원본 CSS를 그대로 쓰는 전제로 썼다. Tailwind 프리셋도,
// text-krds-* 유틸리티도 없다 — 값은 모두 KRDS CSS 변수에서 온다.
// 표의 토큰 이름과 값은 vendor/krds-uiux .../token/krds_tokens.css에서 읽었다.
//
// 미리보기 글자 크기를 rem이 아니라 px로 적는 이유: KRDS는 html에
// font-size 62.5%를 걸어 1rem을 10px로 만든다. 이 문서 사이트는 그 설정이
// 없어서 rem을 그대로 쓰면 1.6배로 보인다. 아래 본문에서 설명하는 함정이다.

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

/** KRDS 글자 크기 토큰. rem 값은 krds_tokens.css 그대로, px는 1rem=10px 기준. */
const SCALES = [
  {
    id: 'display',
    title: 'Display',
    use: '메인 페이지의 큰 문구. 한 화면에 하나면 충분하다.',
    rows: [
      ['large', '6rem', '60px', '4.4rem', '44px'],
      ['medium', '4.4rem', '44px', '3.2rem', '32px'],
      ['small', '3.6rem', '36px', '2.8rem', '28px'],
    ],
  },
  {
    id: 'heading',
    title: 'Heading',
    use: '제목. h1~h6에 맞춰 쓴다.',
    rows: [
      ['xlarge', '4rem', '40px', '2.8rem', '28px'],
      ['large', '3.2rem', '32px', '2.4rem', '24px'],
      ['medium', '2.4rem', '24px', '2.2rem', '22px'],
      ['small', '1.9rem', '19px', '1.9rem', '19px'],
      ['xsmall', '1.7rem', '17px', '1.7rem', '17px'],
      ['xxsmall', '1.5rem', '15px', '1.5rem', '15px'],
    ],
  },
  {
    id: 'body',
    title: 'Body',
    use: '본문. medium이 기본값이다.',
    rows: [
      ['large', '1.9rem', '19px', '1.9rem', '19px'],
      ['medium', '1.7rem', '17px', '1.7rem', '17px'],
      ['small', '1.5rem', '15px', '1.5rem', '15px'],
      ['xsmall', '1.3rem', '13px', '1.3rem', '13px'],
    ],
  },
  {
    id: 'label',
    title: 'Label',
    use: '버튼·입력 라벨·뱃지처럼 컴포넌트 안에 들어가는 짧은 글.',
    rows: [
      ['large', '1.9rem', '19px', '1.9rem', '19px'],
      ['medium', '1.7rem', '17px', '1.7rem', '17px'],
      ['small', '1.5rem', '15px', '1.5rem', '15px'],
      ['xsmall', '1.3rem', '13px', '1.3rem', '13px'],
    ],
  },
] as const;

/** 미리보기용 px 크기. 위 표의 PC 값과 같다. */
const SAMPLES = [
  { token: 'display-large', px: 60, text: '디지털 정부' },
  { token: 'heading-large', px: 32, text: '민원 신청 안내' },
  { token: 'heading-medium', px: 24, text: '증명서 발급' },
  { token: 'body-medium', px: 17, text: '본문 기본 크기입니다. 줄간격은 1.5.' },
  { token: 'body-small', px: 15, text: '보조 설명에 씁니다.' },
] as const;

export default function TypographyPage() {
  return (
    <>
      <Heading
        level="h1"
        title="Typography"
        description="KRDS 글자 체계입니다. Pretendard GOV 한 벌, 굵기 두 개, 줄간격 두 개로 끝납니다."
      />

      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Card variant="filled">
          <CardBody>
            <Body>
              <strong>KRDS에는 타이포그래피 유틸리티 클래스가 없습니다.</strong>{' '}
              글자 크기는 CSS 변수로만 제공되고, 내 CSS에서{' '}
              <Code>font-size: var(--krds-pc-font-size-body-medium)</Code>처럼
              씁니다. 컴포넌트 안쪽 글자는 KRDS가 이미 맞춰 놓았으니 손댈 일이
              없습니다.
            </Body>
          </CardBody>
        </Card>

        <div className="mt-6 flex flex-col gap-4">
          {SAMPLES.map((s) => (
            <div key={s.token}>
              <Code className="text-xs">{s.token}</Code>
              <p
                className="mt-1 text-krds-gray-90"
                style={{
                  fontSize: `${s.px}px`,
                  fontWeight: s.px >= 24 ? 700 : 400,
                  lineHeight: 1.5,
                }}
              >
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="rem"
          title="1rem은 10px입니다"
          description="KRDS를 쓰는 프로젝트에서 가장 먼저 걸리는 함정입니다."
        />
        <Body className="leading-relaxed mb-4">
          KRDS는 <Code>html</Code>에 <Code>font-size: 62.5%</Code>를 걸어
          브라우저 기본 16px을 10px로 낮춥니다. 그래서 <Code>1.6rem</Code>이
          16px이고, 토큰 값도 전부 이 기준입니다. 다른 기준으로 rem을 쓰던 CSS를
          그대로 가져오면 글자가 한 번에 작아집니다.
        </Body>
        <CodeBlock
          language="css"
          code={`/* @hanui/vue/styles.css 안에서 KRDS가 거는 설정 */
html {
  font-size: 62.5%; /* 1rem = 10px */
}

/* 그래서 이렇게 읽는다 */
.my-text {
  font-size: 1.7rem; /* 17px */
  padding: 1.6rem;   /* 16px */
}`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body>
              <strong>px로 적어도 됩니다.</strong> rem을 쓰는 이유는 사용자가
              브라우저 글자 크기를 키웠을 때 같이 커지게 하려는 것입니다. 본문·
              라벨처럼 읽는 글에는 rem을, 테두리 두께처럼 커지면 안 되는 값에는
              px를 씁니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="scales"
          title="크기 토큰"
          description="PC와 모바일이 별도 토큰입니다. 같은 이름 하나로 반응형이 되지 않습니다."
        />

        {SCALES.map((scale) => (
          <Subsection key={scale.id} level="h3">
            <Heading level="h3" title={scale.title} />
            <Body className="leading-relaxed mb-3">{scale.use}</Body>
            <Table small>
              <TableHeader>
                <TableRow>
                  <TableHead>토큰</TableHead>
                  <TableHead>PC</TableHead>
                  <TableHead>모바일</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scale.rows.map(([name, pcRem, pcPx, mbRem, mbPx]) => (
                  <TableRow key={name}>
                    <TableCell>
                      <Code className="text-xs">{`--krds-{pc|mobile}-font-size-${scale.id}-${name}`}</Code>
                    </TableCell>
                    <TableCell>
                      {pcRem}{' '}
                      <span className="text-krds-gray-60">({pcPx})</span>
                    </TableCell>
                    <TableCell>
                      {mbRem}{' '}
                      <span className="text-krds-gray-60">({mbPx})</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Subsection>
        ))}

        <Subsection level="h3">
          <Heading level="h3" title="Navigation" />
          <Body className="leading-relaxed mb-3">
            메뉴 전용입니다. Header·MainMenu·SideNavigation이 안에서 쓰므로 직접
            쓸 일은 거의 없습니다 —{' '}
            <Code className="text-xs">navigation-title-medium</Code>,{' '}
            <Code className="text-xs">navigation-title-small</Code>,{' '}
            <Code className="text-xs">navigation-depth-medium</Code>,{' '}
            <Code className="text-xs">navigation-depth-small</Code>, 그리고 각{' '}
            <Code className="text-xs">-bold</Code> 변형.
          </Body>
        </Subsection>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="responsive"
          title="반응형"
          description="PC/모바일 토큰을 미디어쿼리로 직접 갈아야 합니다."
        />
        <CodeBlock
          language="css"
          code={`.page-title {
  font-size: var(--krds-pc-font-size-heading-large);   /* 32px */
}

/* KRDS가 본문 크기를 바꾸는 지점과 같게 맞춘다 */
@media (max-width: 767px) {
  .page-title {
    font-size: var(--krds-mobile-font-size-heading-large); /* 24px */
  }
}`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body>
              <strong>기준점이 두 개입니다.</strong> KRDS는 본문 글자 크기를{' '}
              <Code>767px</Code> 이하에서 모바일 토큰으로 바꾸고, 콘텐츠 좌우
              여백은 <Code>1023px</Code> 이하에서 바꿉니다. 글자를 여백에 맞춰
              1023px에서 바꾸면 KRDS 본문과 어긋납니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="font"
          title="폰트와 굵기"
          description="고를 것이 많지 않습니다. 그게 의도입니다."
        />
        <Table small>
          <TableHeader>
            <TableRow>
              <TableHead>항목</TableHead>
              <TableHead>변수</TableHead>
              <TableHead>값</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>글꼴</TableCell>
              <TableCell>
                <Code className="text-xs">--krds-font-family-base</Code>
              </TableCell>
              <TableCell>Pretendard GOV, sans-serif</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>굵기 (보통)</TableCell>
              <TableCell>
                <Code className="text-xs">--krds-font-weight-regular</Code>
              </TableCell>
              <TableCell>400</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>굵기 (굵게)</TableCell>
              <TableCell>
                <Code className="text-xs">--krds-font-weight-bold</Code>
              </TableCell>
              <TableCell>700</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>줄간격 (본문)</TableCell>
              <TableCell>
                <Code className="text-xs">--krds-line-height-base</Code>
              </TableCell>
              <TableCell>1.5</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>줄간격 (한 줄)</TableCell>
              <TableCell>
                <Code className="text-xs">--krds-line-height-none</Code>
              </TableCell>
              <TableCell>1</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>자간</TableCell>
              <TableCell>
                <Code className="text-xs">--krds-letter-spacing-none</Code> /{' '}
                <Code className="text-xs">-wide</Code>
              </TableCell>
              <TableCell>0 / 0.1rem</TableCell>
            </TableRow>
          </TableBody>
        </Table>

        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body>
              <strong>굵기는 400과 700 둘뿐입니다.</strong> KRDS 토큰에 300·500·
              600이 없고, Pretendard GOV도 이 두 굵기로 싣습니다.{' '}
              <Code>font-weight: 500</Code>을 쓰면 브라우저가 400이나 700으로
              끌어당기거나 가짜 굵게를 그립니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      <Section level="h2">
        <Heading level="h2" id="accessibility" title="접근성" />
        <Card variant="filled">
          <CardBody>
            <List>
              <ListItem>
                <strong>제목 단계를 건너뛰지 않습니다.</strong> 크기가 아쉬워서
                h2를 h4로 바꾸면 스크린리더의 목차가 끊깁니다. 태그는 구조대로
                쓰고 크기는 토큰으로 맞춥니다.
              </ListItem>
              <ListItem>
                <strong>본문은 body-small(15px) 아래로 내리지 않습니다.</strong>{' '}
                xsmall(13px)은 표 안 보조 정보처럼 좁은 자리에만 씁니다.
              </ListItem>
              <ListItem>
                <strong>읽는 글의 크기는 rem으로 둡니다.</strong> px로 고정하면
                브라우저 글자 크기 확대가 일부 브라우저에서 먹지 않습니다 (KWCAG
                2.2 — 텍스트 크기 조정).
              </ListItem>
              <ListItem>
                <strong>
                  <Code>word-break: keep-all</Code>은 이미 걸려 있습니다.
                </strong>{' '}
                KRDS reset이 한국어 단어가 잘리지 않게 설정합니다. 덮어쓰지
                마세요.
              </ListItem>
            </List>
          </CardBody>
        </Card>
      </Section>

      <PageNavigation
        prev={{ title: 'Colors', href: '/docs/colors' }}
        next={{ title: 'Spacing', href: '/docs/spacing' }}
      />
    </>
  );
}
