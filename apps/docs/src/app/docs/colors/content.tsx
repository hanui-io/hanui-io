'use client';

// KRDS 원본 CSS를 그대로 쓰는 전제로 썼다. Tailwind의 bg-krds-* 유틸리티도,
// krds- 접두사 네임스페이스도 없다 — 값은 모두 KRDS CSS 변수다.
//
// 토큰 이름과 값은 vendor/krds-uiux .../token/krds_tokens.css에서 읽었다.
// 중요: KRDS에는 **다크 모드가 없다.** 모드는 light와 high-contrast 둘이고,
// data-krds-mode="theme"일 때만 OS의 다크 선호를 고대비로 받는다.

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

/** 원시 색상 계열. 11단계(5·10·20·30·40·50·60·70·80·90·95)로 같다. */
const FAMILIES = [
  {
    name: 'primary',
    label: 'Primary',
    use: '주 행동. 버튼, 링크, 선택 상태.',
    swatches: ['#ecf2fe', '#d8e5fd', '#256ef4', '#0b50d0', '#083891'],
  },
  {
    name: 'secondary',
    label: 'Secondary',
    use: '보조 행동. 탭, 보조 버튼.',
    swatches: ['#eef2f7', '#d6e0eb', '#346fb2', '#1c589c', '#063a74'],
  },
  {
    name: 'gray',
    label: 'Gray',
    use: '글자, 배경, 테두리. 0과 100이 더 있어 13단계다.',
    swatches: ['#f4f5f6', '#e6e8ea', '#8a949e', '#464c53', '#1e2124'],
  },
  {
    name: 'danger',
    label: 'Danger',
    use: '오류, 삭제. 되돌릴 수 없는 일.',
    swatches: ['#fdefec', '#fcdfd9', '#de3412', '#bd2c0f', '#8a240f'],
  },
  {
    name: 'warning',
    label: 'Warning',
    use: '주의. 진행은 되지만 확인이 필요한 일.',
    swatches: ['#fff3db', '#ffe0a3', '#9e6a00', '#8a5c00', '#614100'],
  },
  {
    name: 'success',
    label: 'Success',
    use: '완료, 정상.',
    swatches: ['#eaf6ec', '#d8eedd', '#228738', '#267337', '#285d33'],
  },
  {
    name: 'information',
    label: 'Information',
    use: '안내. 중립적인 알림.',
    swatches: ['#e7f4fe', '#d3ebfd', '#0b78cb', '#096ab3', '#085691'],
  },
  {
    name: 'point',
    label: 'Point',
    use: '강조. 기관 색을 따로 쓸 자리.',
    swatches: ['#fbeff0', '#f5d6d9', '#d63d4a', '#ab2b36', '#7a1f26'],
  },
] as const;

const STEPS = ['5', '10', '50', '60', '70'] as const;

/** 시맨틱 그룹 13개. */
const SEMANTIC_GROUPS = [
  ['text', '글자색', 17, 'basic, bolder, subtle, disabled, primary, danger…'],
  [
    'background',
    '페이지 배경',
    5,
    'white, inverse, gray-subtler, gray-subtle, dim',
  ],
  [
    'surface',
    '요소 배경',
    16,
    'white, gray-subtler, primary-subtler, disabled…',
  ],
  ['border', '테두리', 21, 'primary, danger, gray-dark, gray-darker…'],
  ['divider', '구분선', 11, 'primary, error, gray-dark, gray-darker…'],
  [
    'element',
    '아이콘·표식 등 요소',
    25,
    'primary, point, danger, disabled-dark…',
  ],
  ['icon', '아이콘', 22, 'primary, point, danger, 그리고 -static 변형'],
  ['button', '버튼', 17, 'primary-fill, secondary-fill, secondary-border…'],
  [
    'action',
    '마우스·키보드 반응',
    16,
    'primary-hover, primary-pressed, primary-selected…',
  ],
  ['link', '링크', 4, 'default, hover, pressed, visited'],
  ['input', '입력창', 6, 'border-active, border-error…'],
  ['graphic', '그래프·일러스트', 11, 'brand, red-subtler, red-subtle…'],
  ['alpha', '반투명', 15, 'black75, black50, white50…'],
] as const;

export default function ColorsPage() {
  return (
    <>
      <Heading
        level="h1"
        title="Colors"
        description="KRDS 색상 체계입니다. 원시 색상 578개 위에 쓰임새별 이름이 얹혀 있고, 모드에 따라 값만 갈립니다."
      />

      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Card variant="filled">
          <CardBody>
            <Body>
              색상은 <Code>--krds-*</Code> 변수로만 제공됩니다. 유틸리티
              클래스도 접두사 네임스페이스도 없고, 내 CSS에서{' '}
              <Code>color: var(--krds-light-color-text-basic)</Code>처럼 씁니다.
              KRDS 컴포넌트의 색은 이미 맞춰져 있으니 직접 쓰는 건 내가 만든
              요소뿐입니다.
            </Body>
          </CardBody>
        </Card>

        <Body className="leading-relaxed mt-4">
          이름이 두 겹입니다. <strong>어느 쪽을 쓰는지가 중요합니다.</strong>
        </Body>

        <Table small className="mt-4">
          <TableHeader>
            <TableRow>
              <TableHead>겹</TableHead>
              <TableHead>이름 꼴</TableHead>
              <TableHead>쓰는 때</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>원시</TableCell>
              <TableCell>
                <Code className="text-xs">
                  --krds-color-{'{'}모드{'}'}-primary-50
                </Code>
              </TableCell>
              <TableCell>
                값 자체가 필요할 때. <strong>모드가 이름에 박혀 있어</strong>{' '}
                고대비 모드에서 따라 바뀌지 않습니다.
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>시맨틱</TableCell>
              <TableCell>
                <Code className="text-xs">
                  --krds-{'{'}모드{'}'}-color-text-basic
                </Code>
              </TableCell>
              <TableCell>
                거의 항상 이쪽. 쓰임새로 고르면 모드별 값은 KRDS가 바꿉니다.
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>

        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body>
              <strong>
                <Code>color</Code>의 위치가 다릅니다.
              </strong>{' '}
              원시는 <Code>--krds-color-light-…</Code>, 시맨틱은{' '}
              <Code>--krds-light-color-…</Code>입니다. 한 글자 차이로 다른
              토큰이고, 틀리면 조용히 아무 색도 적용되지 않습니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="semantic"
          title="시맨틱 색상"
          description="쓰임새로 고르는 이름입니다. 13개 그룹, 186개."
        />
        <Table small>
          <TableHeader>
            <TableRow>
              <TableHead>그룹</TableHead>
              <TableHead>무엇</TableHead>
              <TableHead>개수</TableHead>
              <TableHead>예</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {SEMANTIC_GROUPS.map(([group, what, count, examples]) => (
              <TableRow key={group}>
                <TableCell>
                  <Code className="text-xs">{group}</Code>
                </TableCell>
                <TableCell>{what}</TableCell>
                <TableCell>{count}</TableCell>
                <TableCell className="text-krds-gray-70">{examples}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <CodeBlock
          language="css"
          code={`.notice {
  background-color: var(--krds-light-color-surface-information-subtler);
  border: 1px solid var(--krds-light-color-border-primary-light);
  color: var(--krds-light-color-text-basic);
}

.notice a {
  color: var(--krds-light-color-link-default);
}

.notice a:hover {
  color: var(--krds-light-color-link-hover);
}`}
        />

        <Subsection level="h3">
          <Heading level="h3" title="글자색 고르기" />
          <Table small>
            <TableHeader>
              <TableRow>
                <TableHead>토큰</TableHead>
                <TableHead>참조</TableHead>
                <TableHead>자리</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                ['text-basic', 'gray-90', '본문. 기본값.'],
                ['text-bolder', 'gray-95', '제목처럼 더 진해야 할 때.'],
                ['text-subtle', 'gray-70', '보조 설명, 날짜.'],
                ['text-disabled', 'gray-40', '비활성 요소.'],
                [
                  'text-primary',
                  'primary-60',
                  '강조한 글. 링크는 link를 쓰세요.',
                ],
                ['text-danger', 'danger-60', '오류 메시지.'],
                ['text-basic-inverse', 'gray-0', '어두운 배경 위 글.'],
                [
                  'text-static',
                  'gray-90',
                  '모드가 바뀌어도 고정. 이미지 위 글처럼.',
                ],
              ].map(([token, ref, use]) => (
                <TableRow key={token}>
                  <TableCell>
                    <Code className="text-xs">{token}</Code>
                  </TableCell>
                  <TableCell>
                    <Code className="text-xs">{ref}</Code>
                  </TableCell>
                  <TableCell>{use}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Body className="leading-relaxed mt-4">
            <Code>-static</Code>이 붙은 토큰은{' '}
            <strong>모드를 따라가지 않습니다.</strong> 사진 위에 올린 글처럼
            배경이 모드와 무관하게 고정일 때만 씁니다. 일반 화면에 쓰면 고대비
            모드에서 배경만 바뀌고 글자는 그대로라 대비가 깨집니다.
          </Body>
        </Subsection>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="primitive"
          title="원시 색상"
          description="계열 8개 × 11단계. 숫자가 클수록 어둡습니다."
        />
        <Body className="leading-relaxed mb-4">
          아래는 각 계열의 5·10·50·60·70단계입니다. 실제로는 5·10·20·30·40·50·
          60·70·80·90·95 열한 단계가 모두 있고, <Code>gray</Code>는{' '}
          <Code>0</Code>(흰색)과 <Code>100</Code>(검정)이 더 있어 열세
          단계입니다.
        </Body>

        {FAMILIES.map((family) => (
          <Subsection key={family.name} level="h3">
            <Heading level="h3" title={family.label} />
            <Body className="leading-relaxed mb-3">{family.use}</Body>
            <div className="flex flex-wrap gap-3">
              {family.swatches.map((hex, i) => (
                <div key={hex} className="text-center">
                  <div
                    className="h-16 w-20 rounded border border-krds-gray-20"
                    style={{ backgroundColor: hex }}
                  />
                  <Code className="text-xs mt-1 inline-block">{STEPS[i]}</Code>
                  <div className="text-xs text-krds-gray-60">{hex}</div>
                </div>
              ))}
            </div>
          </Subsection>
        ))}

        <Subsection level="h3">
          <Heading level="h3" title="Alpha" />
          <Body className="leading-relaxed">
            반투명 검정·흰색입니다 — <Code className="text-xs">black100</Code>,{' '}
            <Code className="text-xs">black75</Code>,{' '}
            <Code className="text-xs">black50</Code>,{' '}
            <Code className="text-xs">black25</Code>,{' '}
            <Code className="text-xs">black10</Code>,{' '}
            <Code className="text-xs">black0</Code>과 같은 흰색 여섯. 모달
            뒷배경(<Code>background-dim</Code>)이 <Code>black75</Code>를 씁니다.
          </Body>
        </Subsection>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="modes"
          title="모드"
          description="KRDS에는 다크 모드가 없습니다. 밝은 모드와 고대비 모드입니다."
        />
        <Card variant="filled">
          <CardBody>
            <Body>
              <strong>
                <Code>&lt;html class=&quot;dark&quot;&gt;</Code> 같은 다크 모드
                전환은 KRDS에 없습니다.
              </strong>{' '}
              KRDS v1.1.0이 정의한 모드는 <Code>light</Code>와{' '}
              <Code>high-contrast</Code> 둘이고, 전환은{' '}
              <Code>&lt;html&gt;</Code>의 <Code>data-krds-mode</Code> 속성으로
              합니다. 고대비 모드는 어두운 배경을 쓰지만 목적이 다릅니다 —{' '}
              <em>취향</em>이 아니라 <em>저시력 사용자의 대비 확보</em>입니다.
            </Body>
          </CardBody>
        </Card>

        <Table small className="mt-4">
          <TableHeader>
            <TableRow>
              <TableHead>속성 값</TableHead>
              <TableHead>동작</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>
                <Code className="text-xs">
                  data-krds-mode=&quot;light&quot;
                </Code>
              </TableCell>
              <TableCell>
                밝은 모드. 속성이 없을 때의 기본값과 같습니다.
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <Code className="text-xs">
                  data-krds-mode=&quot;high-contrast&quot;
                </Code>
              </TableCell>
              <TableCell>고대비 모드를 강제합니다.</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <Code className="text-xs">
                  data-krds-mode=&quot;theme&quot;
                </Code>
              </TableCell>
              <TableCell>
                OS 설정을 따릅니다. <Code>prefers-color-scheme: dark</Code>일 때{' '}
                <strong>고대비 모드</strong>가 적용됩니다.
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>

        <CodeBlock
          language="html"
          code={`<!-- OS 설정을 따르게 하려면 -->
<html lang="ko" data-krds-mode="theme">`}
        />

        <CodeBlock
          language="ts"
          code={`// 사용자가 직접 고르게 할 때
type KrdsMode = 'light' | 'high-contrast' | 'theme';

function setMode(mode: KrdsMode) {
  document.documentElement.dataset.krdsMode = mode;
  localStorage.setItem('krds-mode', mode);
}`}
        />

        <Subsection level="h3">
          <Heading level="h3" title="내 CSS를 모드에 맞추기" />
          <Body className="leading-relaxed mb-3">
            시맨틱 토큰은 모드가 이름에 들어갑니다(
            <Code>--krds-light-color-…</Code> /{' '}
            <Code>--krds-high-contrast-color-…</Code>). 그래서 모드마다 규칙을
            한 번 더 씁니다 — KRDS 자신도 이렇게 합니다.
          </Body>
          <CodeBlock
            language="css"
            code={`.my-panel {
  background-color: var(--krds-light-color-surface-gray-subtler);
  color: var(--krds-light-color-text-basic);
}

[data-krds-mode='high-contrast'] .my-panel {
  background-color: var(--krds-high-contrast-color-surface-gray-subtler);
  color: var(--krds-high-contrast-color-text-basic);
}`}
          />
          <Body className="leading-relaxed mt-4">
            <Code>data-krds-mode=&quot;theme&quot;</Code>까지 받으려면{' '}
            <Code>prefers-color-scheme</Code> 분기를 하나 더 둡니다.
          </Body>
          <CodeBlock
            language="css"
            code={`@media (prefers-color-scheme: dark) {
  [data-krds-mode='theme'] .my-panel {
    background-color: var(--krds-high-contrast-color-surface-gray-subtler);
    color: var(--krds-high-contrast-color-text-basic);
  }
}`}
          />
        </Subsection>
      </Section>

      <Section level="h2">
        <Heading
          level="h2"
          id="brand"
          title="기관 색 바꾸기"
          description="원시 토큰을 덮어쓰면 시맨틱 토큰이 전부 따라옵니다."
        />
        <Body className="leading-relaxed mb-4">
          시맨틱 토큰은 원시 토큰을 <Code>var()</Code>로 참조합니다. 그래서{' '}
          <Code>--krds-color-light-primary-50</Code> 하나를 바꾸면 그걸 참조하는
          버튼·링크·테두리·아이콘이 함께 바뀝니다.
        </Body>
        <CodeBlock
          language="css"
          code={`/* KRDS 스타일 다음에 불러야 한다 */
@import '@hanui/vue/styles.css';

:root {
  --krds-color-light-primary-5: #eef5ee;
  --krds-color-light-primary-10: #d7e7d8;
  --krds-color-light-primary-50: #2d7a35;
  --krds-color-light-primary-60: #246129;
  --krds-color-light-primary-70: #1a4a1f;
}`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <List>
              <ListItem>
                <strong>import 순서가 먼저입니다.</strong> 내 재정의가 KRDS
                스타일보다 앞에 오면 그대로 덮여 아무 일도 일어나지 않습니다.
              </ListItem>
              <ListItem>
                <strong>단계를 함께 바꿉니다.</strong> 50만 바꾸면 hover(60)·
                pressed(70)가 원래 파란색으로 남아 누를 때 색이 튑니다.
              </ListItem>
              <ListItem>
                <strong>고대비 모드도 같이 바꿉니다.</strong>{' '}
                <Code>--krds-color-high-contrast-primary-*</Code>는 별도
                토큰입니다.
              </ListItem>
              <ListItem>
                <strong>대비를 다시 재세요.</strong> 바꾼 색 위에 흰 글자가
                올라가는 자리(기본 버튼)는 4.5:1을 넘겨야 합니다. KRDS 기본값은
                맞춰져 있지만 내가 바꾼 값은 보장되지 않습니다.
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
                <strong>색만으로 뜻을 전하지 않습니다.</strong> 오류를 빨간
                테두리로만 표시하면 색을 구분하지 못하는 사용자에게 전달되지
                않습니다. 글(&quot;필수 항목입니다&quot;)과 아이콘을 함께 둡니다
                (KWCAG 2.2 — 색에 무관한 인식).
              </ListItem>
              <ListItem>
                <strong>본문 대비 4.5:1, 큰 글씨 3:1.</strong> 시맨틱 토큰을
                정해진 자리에 쓰면 충족됩니다 — <Code>text-subtle</Code>
                (gray-70)을 회색 배경(gray-10) 위에 올리는 식으로 조합을 바꾸면
                깨집니다.
              </ListItem>
              <ListItem>
                <strong>
                  초점 테두리는 <Code>--krds-box-shadow-outline</Code>입니다.
                </strong>{' '}
                <Code>outline: none</Code>으로 지우지 마세요. 두께 0.4rem의
                그림자로 들어가므로 요소 주변에 그만큼 공간이 필요합니다.
              </ListItem>
              <ListItem>
                <strong>
                  방문한 링크 색(<Code>link-visited</Code>, #5917b8)을 없애지
                  않습니다.
                </strong>{' '}
                목록이 긴 공공 사이트에서 어디까지 봤는지 알려주는 유일한
                단서입니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
      </Section>

      <PageNavigation
        prev={{ title: 'Quick Start', href: '/docs/quick-start' }}
        next={{ title: 'Typography', href: '/docs/typography' }}
      />
    </>
  );
}
