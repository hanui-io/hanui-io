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
 * `/components/spinner`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function SpinnerVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          무언가를 기다리는 중임을 알립니다.{' '}
          <Code>role=&quot;status&quot;</Code>가 붙어 있어, 화면이 바뀌면
          화면낭독기가 <strong>읽던 것을 끊지 않고</strong> 알려줍니다. 회전하는
          원은 CSS 애니메이션(<Code>::before</Code>)이라 이미지가 없습니다.
        </Body>
        <VuePreview
          slug="spinner"
          title="Spinner 컴포넌트 미리보기"
          minHeight={100}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<!-- 화면에는 원만, 화면낭독기에는 "로딩 중" -->
<Spinner />`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="spinner" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          기다리는 동안 <strong>조건부로 그립니다.</strong> 숨기지 말고 빼세요 —{' '}
          <Code>display: none</Code>으로 두면{' '}
          <Code>role=&quot;status&quot;</Code>가 알림을 보내지 못합니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<template>
  <Spinner v-if="loading" label="검색 결과 불러오는 중" />
  <ul v-else>
    <li v-for="item in results" :key="item.id">{{ item.title }}</li>
  </ul>
</template>`}
        />
        <Body className="leading-relaxed mt-4 mb-3">
          <Code>label</Code>은 <strong>화면낭독기만 읽는 문구</strong>입니다.
          기본값 &ldquo;로딩 중&rdquo;은 한 화면에 기다리는 것이 하나일 때만
          충분합니다. 여럿이면 무엇을 기다리는지 적으세요.
        </Body>
        <Card variant="filled">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>화면에 글자를 함께 쓰면 </strong>
              <Code>label</Code>
              <strong>은 쓰이지 않습니다.</strong> 기본 슬롯을 주면 sr-only
              문구를 아예 그리지 않습니다 — 둘 다 있으면 화면낭독기가 두 번 읽기
              때문입니다. 아래 예제를 보세요.
            </Body>
          </CardBody>
        </Card>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading level="h3" title="화면에 글자를 함께" />
          <Body className="leading-relaxed mb-3">
            몇 초 넘게 걸리는 일이라면 무엇을 기다리는지 눈에도 보이는 편이
            낫습니다. 슬롯에 넣은 글자가 <Code>role=&quot;status&quot;</Code>{' '}
            안에 있으므로 화면낭독기도 그대로 읽습니다.
          </Body>
          <VuePreview
            slug="spinner-text"
            title="화면 문구가 있는 Spinner"
            minHeight={100}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<Spinner>통계를 불러오는 중입니다</Spinner>`}
            />
          </div>
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="입력창 안에 넣기" />
          <Body className="leading-relaxed mb-3">
            입력한 값을 서버에 확인하는 동안 칸 안에 띄웁니다. 배치는{' '}
            <Code>.form-spinner</Code>로 감싸 만듭니다 — KRDS가 정한 구조입니다.
          </Body>
          <Body className="leading-relaxed mb-3">
            <strong>
              이때 <Code>input</Code> CSS도 함께 실어야 합니다.
            </strong>{' '}
            <Code>.form-spinner</Code>는 Spinner가 아니라{' '}
            <Code>_input.scss</Code>가 갖고 있습니다. 컴포넌트별 CSS만 쓰면서
            빠뜨리면 원이 칸 밖 아래로 떨어집니다.
          </Body>
          <VuePreview
            slug="spinner-input"
            title="입력창 안에 넣은 Spinner"
            minHeight={120}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<script setup>
import '@hanui/vue/styles/spinner.css';
import '@hanui/vue/styles/input.css'; // .form-spinner가 여기 있다
</script>

<template>
  <FormField label="사업자등록번호" id="biz-no">
    <div class="form-spinner">
      <Input id="biz-no" v-model="bizNo" />
      <Spinner v-if="checking" label="사업자등록번호 확인 중" />
    </div>
  </FormField>
</template>`}
            />
          </div>
        </Subsection>
      </Section>

      {/* 5. 접근성 */}
      <Section level="h2">
        <Heading level="h2" id="accessibility" title="접근성" />
        <Card variant="filled">
          <CardBody>
            <List>
              <ListItem>
                <Code>role=&quot;status&quot;</Code>는{' '}
                <Code>aria-live=&quot;polite&quot;</Code>와 같습니다. 읽고 있던
                문장을 끊지 않고, 끝난 뒤에 알립니다. 급한 오류라면 Spinner가
                아니라 경고를 쓰세요.
              </ListItem>
              <ListItem>
                기다림이 끝나면{' '}
                <strong>결과도 같은 자리에 나와야 합니다.</strong> Spinner만
                사라지면 화면낭독기 사용자는 끝났는지 알 수 없습니다.
              </ListItem>
              <ListItem>
                회전 애니메이션에 <Code>prefers-reduced-motion</Code> 대응이
                없습니다. KRDS 원본 그대로이고, 해당 기준(WCAG 2.3.3)은 AAA라
                필수는 아니지만 알고 쓰시라고 적습니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed">
                원본은 sr-only &ldquo;로딩 중&rdquo;과 화면 글자 &ldquo;Loading
                data..&rdquo;를 <strong>둘 다 넣습니다</strong>(
                <Code>spinner.html</Code>). 그러면 화면낭독기가 &ldquo;로딩 중
                Loading data..&rdquo;로 두 번 읽습니다. Vue Spinner는 화면
                글자(기본 슬롯)가 있으면 sr-only를 생략합니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
