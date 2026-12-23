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
 * `/components/step-indicator`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function StepIndicatorVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          여러 쪽에 걸친 흐름에서 <strong>지금 몇 단계인지</strong>를 보여
          줍니다. 민원 신청·회원 가입처럼 단계가 정해져 있는 곳에 씁니다. 동작은
          없고 현재 단계를 <Code>current</Code>로 받습니다.
        </Body>
        <VuePreview
          slug="step-indicator"
          title="StepIndicator 컴포넌트 미리보기"
          minHeight={200}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<StepIndicator :items="items" :current="3" label="전입신고 진행 단계" />`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="step-indicator" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          단계 이름을 <Code>items</Code>로, 현재 단계를 <Code>current</Code>로
          줍니다. <Code>current</Code>는 <strong>1부터</strong> 셉니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { StepIndicator } from '@hanui/vue';

const items = [
  { label: '유의 사항 확인' },
  { label: '신청인 정보' },
  { label: '이사 전 살던 곳' },
  { label: '이사 온 곳' },
  { label: '신청 내용 확인' },
];
</script>

<template>
  <StepIndicator :items="items" :current="3" label="전입신고 진행 단계" />
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                <Code>label</Code>은 한 쪽에 단계 표시기가 여럿일 때 구분되게
                적습니다.
              </strong>{' '}
              화면낭독기가 목록을 읽을 때 이 이름을 함께 알립니다. 기본값은{' '}
              <Code>&apos;진행 단계&apos;</Code>입니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading level="h3" title="단계 번호 글자 바꾸기" />
          <Body className="leading-relaxed mb-3">
            기본은 <Code>1단계</Code>·<Code>2단계</Code>입니다. 다르게 적으려면{' '}
            <Code>step</Code>을 줍니다.
          </Body>
          <CodeBlock
            language="ts"
            code={`const items = [
  { label: '약관 동의', step: '1' },
  { label: '본인 확인', step: '2' },
  { label: '신청서 작성', step: '3' },
];`}
          />
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="긴 단계명" />
          <Body className="leading-relaxed mb-3">
            공공기관 단계명은 깁니다. 원본은 한 줄로 고정돼 있어 좁은 화면에서{' '}
            <strong>페이지 전체가 가로로 스크롤됐습니다</strong>. 1023px
            이하에서는 줄바꿈합니다 — 창을 좁혀 보세요.
          </Body>
          <VuePreview
            slug="step-indicator-long"
            title="StepIndicator 긴 단계명 미리보기"
            minHeight={200}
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
                목록에 <Code>aria-label</Code>이 붙어 무엇의 단계인지 읽힙니다.
              </ListItem>
              <ListItem>
                현재 단계에 <Code>aria-current=&quot;step&quot;</Code>이
                붙습니다. 원본이 쓰던 &lsquo;현재단계&rsquo; 안내 문구도 함께
                남겨, 둘 중 하나만 읽는 보조기술에서도 전달됩니다.
              </ListItem>
              <ListItem>
                완료한 단계에 <strong>&lsquo;완료&rsquo; 안내</strong>가
                들어갑니다.
              </ListItem>
              <ListItem>
                순서가 있는 목록(<Code>ol</Code>)이라 &lsquo;5개 중
                3번째&rsquo;가 함께 읽힙니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>

        <Subsection level="h3">
          <Heading
            level="h3"
            title="767px 이하에서는 단계 이름이 보이지 않습니다"
          />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed">
                KRDS가 그렇게 설계했습니다 — 좁은 화면에서는 점만 남깁니다.{' '}
                <strong>보완하지 않았습니다.</strong> 모양을 바꾸면 KRDS
                검수에서 지적받을 수 있고, 원본 예제가 단계 표시기를 페이지
                제목과 함께 쓰는 것을 보면 제목이 맥락을 맡는 구조입니다.
              </Body>
              <Body className="leading-relaxed mt-3">
                그래서 <strong>쪽 제목에 단계명을 같이 적으세요</strong> — 예를
                들어 <Code>이사 전 살던 곳 (3/5단계)</Code>. 화면낭독기는 점만
                있어도 단계 이름을 읽지만, 모바일에서 눈으로 보는 사용자는 제목
                말고는 알 길이 없습니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <List>
                <ListItem>
                  <strong>완료한 단계가 보조기술에 전달되지 않았습니다.</strong>{' '}
                  체크 아이콘이 CSS 배경이라 접근성 트리에는{' '}
                  <Code>1단계 유의 사항 확인</Code>뿐이었습니다. 끝난 단계인지
                  남은 단계인지 알 수 없었습니다.
                </ListItem>
                <ListItem>
                  <strong>목록에 이름이 없었습니다.</strong> &lsquo;목록, 항목
                  5개&rsquo;로만 읽혔습니다.
                </ListItem>
                <ListItem>
                  <strong>
                    <Code>aria-current</Code>가 없었습니다.
                  </strong>{' '}
                  <Code>&lt;em&gt;</Code> 안의 숨김 텍스트로만 알렸습니다.
                </ListItem>
                <ListItem>
                  <strong>죽은 CSS 변수가 하나 있었습니다.</strong>{' '}
                  <Code>--krds-step--padding-txt-right</Code>를 선언해 놓고 읽지
                  않습니다. <Code>padding-right</Code>가 위쪽 여백 변수를
                  읽습니다. 데스크톱은 두 값이 같아 드러나지 않고,{' '}
                  <strong>모바일에서만</strong> 0px 의도가 20px로 나왔습니다.
                </ListItem>
                <ListItem>
                  <strong>긴 단계명이 가로 스크롤을 만들었습니다.</strong>{' '}
                  768px에서 컨테이너 720px에 내용 849px — 문서 전체가 105px
                  스크롤됐습니다. 1023px 이하에서 줄바꿈을 허용했습니다.
                </ListItem>
              </List>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
