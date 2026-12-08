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
import { DoCard, DontCard } from '@/components/helpers';

/**
 * `/components/button`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function ButtonVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          KRDS 계층 다섯 가지입니다. 한 화면에서 <Code>primary</Code>는{' '}
          <strong>하나만</strong> 씁니다 — 가장 하고 싶은 일이 둘이면 사용자는
          어느 쪽도 고르지 못합니다.
        </Body>
        <VuePreview
          slug="button"
          title="Button 컴포넌트 미리보기"
          minHeight={72}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Button>신청하기</Button>
<Button variant="secondary">임시저장</Button>
<Button variant="tertiary">취소</Button>
<Button variant="text">더보기</Button>
<Button variant="link" href="/forms.pdf">관련 서식 내려받기</Button>`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="button" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          <strong>
            <Code>href</Code>를 주면 <Code>&lt;a&gt;</Code>로 렌더됩니다.
          </strong>{' '}
          모양은 같지만 동작이 다릅니다 — 누르면 어딘가로 <strong>이동</strong>
          하는 것은 링크, 지금 화면에서 뭔가 <strong>일어나는</strong> 것은
          버튼입니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { Button } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/button.css';
</script>

<template>
  <!-- 지금 화면에서 일어나는 일 -->
  <Button @click="submit">신청하기</Button>

  <!-- 다른 곳으로 이동 -->
  <Button variant="link" href="/guide">안내 보기</Button>
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                <Code>type</Code>의 기본값은 <Code>button</Code>입니다.
              </strong>{' '}
              HTML 기본값(<Code>submit</Code>)과 다릅니다. 폼 안에 둔 취소
              버튼이 눌리자마자 폼을 보내버리는 사고를 막으려는 것입니다. 보내는
              버튼에는 <Code>type=&quot;submit&quot;</Code>을 직접 적습니다.
            </Body>
          </CardBody>
        </Card>
        <div className="grid gap-4 md:grid-cols-2 mt-4">
          <DoCard title="하려는 일에 맞춥니다">
            <Body>
              제출은 <Code>primary</Code>, 그 옆 보조 동작은{' '}
              <Code>secondary</Code>, 취소는 <Code>tertiary</Code>.
            </Body>
          </DoCard>
          <DontCard title="색으로 중요도를 만들지 않습니다">
            <Body>
              <Code>primary</Code>를 나란히 셋 두면 셋 다 중요하지 않은 것과
              같습니다.
            </Body>
          </DontCard>
        </div>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading
            level="h3"
            title="크기"
            description="기본값은 large입니다 — KRDS 기본값을 그대로 따릅니다."
          />
          <VuePreview
            slug="button-size"
            title="Button 크기 미리보기"
            minHeight={72}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<Button size="xsmall">xsmall</Button>
<Button size="small">small</Button>
<Button size="medium">medium</Button>
<Button size="large">large</Button>   <!-- 기본값 -->
<Button size="xlarge">xlarge</Button>`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            크기는 <strong>중요도가 아니라 그 자리의 밀도</strong>에 맞춥니다.
            표 안이면 작게, 본문 아래 주요 동작이면 크게. 한 줄 안에서는 섞지
            않습니다.
          </Body>
        </Subsection>

        <Subsection level="h3">
          <Heading
            level="h3"
            title="아이콘 전용"
            description="icon을 주면 글자가 사라집니다. 그래서 label이 필수입니다."
          />
          <VuePreview
            slug="button-icon"
            title="아이콘 전용 Button 미리보기"
            minHeight={72}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<Button icon label="통합검색">
  <i class="svg-icon ico-sch" aria-hidden="true" />
</Button>

<Button icon border label="인쇄">
  <i class="svg-icon ico-print" aria-hidden="true" />
</Button>`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            아이콘 이름(<Code>ico-*</Code>)은 KRDS 쪽 자산이라 이 컴포넌트가
            고르지 않습니다.{' '}
            <strong>
              쓸 수 있는 이름은 <Code>base.css</Code>에서 <Code>.ico-</Code>로
              찾으면 다 나옵니다
            </strong>{' '}
            — 없는 이름을 적으면 까만 네모가 나옵니다(검색은{' '}
            <Code>ico-sch</Code>이지 <Code>ico-search</Code>가 아닙니다).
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
                <Code>icon</Code>에 <Code>label</Code>을 빠뜨리면{' '}
                <strong>개발 모드에서 경고가 뜹니다.</strong> 화면낭독기에
                &ldquo;버튼&rdquo;이라고만 읽히는 것을 막기 위해서입니다(WCAG
                4.1.2).
              </ListItem>
              <ListItem>
                <Code>disabled</Code>는 <Code>&lt;button&gt;</Code>이면 네이티브
                속성, <Code>&lt;a&gt;</Code>면 <Code>href</Code>를 떼고{' '}
                <Code>aria-disabled</Code>를 붙입니다. 링크에는 네이티브
                disabled가 없기 때문입니다.
              </ListItem>
              <ListItem>
                아이콘은 <Code>aria-hidden</Code>으로 가립니다 — 이름은{' '}
                <Code>label</Code>이 맡으므로, 가리지 않으면 같은 것이 두 번
                읽힙니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed">
                <strong>스타일은 원본 그대로입니다</strong> —{' '}
                <Code>_button.scss</Code>를 손대지 않았습니다. 이 컴포넌트가
                더한 것은 <Code>type</Code> 기본값을 <Code>button</Code>으로
                바꾼 것, 링크일 때의 <Code>disabled</Code> 처리, 아이콘 전용
                버튼의 이름 검사 셋입니다. 대조 기록은{' '}
                <Code>docs/project-notes/krds-button-baseline.md</Code>에
                있습니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
