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
 * `/components/accordion`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function AccordionVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          제목을 눌러 내용을 펼치고 접습니다. 공공기관 FAQ·이용안내처럼{' '}
          <strong>항목은 많고 한 번에 하나만 보면 되는 곳</strong>에 씁니다.
          기본은 하나만 펼쳐집니다.
        </Body>
        <VuePreview
          slug="accordion"
          title="Accordion 컴포넌트 미리보기"
          minHeight={240}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Accordion v-model="open" :items="items" />`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="accordion" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          제목은 <Code>items</Code>로, 내용은 <Code>#panel-0</Code>·
          <Code>#panel-1</Code> 슬롯으로 줍니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { ref } from 'vue';
import { Accordion } from '@hanui/vue';

const open = ref<string | null>('apply');
const items = [
  { title: '신청은 어떻게 하나요?', value: 'apply' },
  { title: '구비 서류가 무엇인가요?', value: 'docs' },
];
</script>

<template>
  <Accordion v-model="open" :items="items" :heading-level="3">
    <template #panel-0>
      <p>정부24에서 온라인으로 신청합니다.</p>
    </template>
    <template #panel-1>
      <p>신분증과 신청서가 필요합니다.</p>
    </template>
  </Accordion>
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                <Code>headingLevel</Code>은 페이지 제목 구조에 맞춰 줍니다.
              </strong>{' '}
              기본값 3은 &ldquo;본문 제목(h2) 아래&rdquo;를 가정한 것입니다.
              아코디언이 h3 아래에 있으면 <Code>4</Code>를 줍니다. 단계를 바꿔도{' '}
              <strong>화면은 달라지지 않습니다</strong> — 모양은 안쪽 버튼이
              냅니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading level="h3" title="선형과 여러 개 펼치기" />
          <Body className="leading-relaxed mb-3">
            <Code>variant=&quot;line&quot;</Code>은 상자 없이 구분선만 둡니다
            (KRDS <Code>accordion_line.html</Code>). <Code>multiple</Code>을
            주면 여러 항목이 동시에 펼쳐집니다 (KRDS{' '}
            <Code>data-type=&quot;multiOpen&quot;</Code>).
          </Body>
          <VuePreview
            slug="accordion-variants"
            title="Accordion 선형·다중 펼침 미리보기"
            minHeight={420}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<!-- 선형 -->
<Accordion v-model="open" :items="items" variant="line" />

<!-- 여러 개 동시에. v-model은 배열이다 -->
<Accordion v-model="many" :items="items" multiple />`}
            />
          </div>
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="v-model이 받는 값" />
          <Body className="leading-relaxed mb-3">
            <Code>multiple</Code> 여부에 따라 내보내는 모양이 다릅니다. 받을
            때는 <strong>배열을 주면 언제나 배열로 읽습니다</strong> — 모양을
            바꿔 가며 쓰다 값이 사라지는 것을 막기 위해서입니다.
          </Body>
          <CodeBlock
            language="ts"
            code={`// 단일(기본) — 값 하나, 전부 접으면 null
const open = ref<string | null>('apply');

// multiple — 배열
const many = ref<string[]>(['apply', 'docs']);`}
          />
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="펼칠 수 없는 항목" />
          <Body className="leading-relaxed mb-3">
            <Code>disabled</Code>를 준 항목은 눌러도 펼쳐지지 않고 방향키 이동도
            건너뜁니다.
          </Body>
          <CodeBlock
            language="ts"
            code={`const items = [
  { title: '신청 방법', value: 'apply' },
  { title: '안내 준비 중', value: 'soon', disabled: true },
];`}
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
                제목은 <strong>진짜 제목 태그</strong>(<Code>h2</Code>~
                <Code>h6</Code>) 안의 버튼입니다. 화면낭독기의 제목 목록으로
                항목을 건너뛸 수 있습니다.
              </ListItem>
              <ListItem>
                버튼에 <Code>aria-expanded</Code>가 붙어 펼침 상태가 읽힙니다.
              </ListItem>
              <ListItem>
                버튼과 내용이 <Code>aria-controls</Code>·
                <Code>aria-labelledby</Code>로 서로를 가리킵니다. 내용에는{' '}
                <Code>role=&quot;region&quot;</Code>이 있습니다.
              </ListItem>
              <ListItem>
                접힌 내용은 <Code>visibility: hidden</Code>이라 화면낭독기와 Tab
                순서 양쪽에서 빠집니다. 안에 링크가 있어도{' '}
                <strong>보이지 않는 곳에 초점이 가지 않습니다</strong>.
              </ListItem>
              <ListItem>
                위·아래 방향키로 항목 사이를 옮기고, <Code>Home</Code>·
                <Code>End</Code>로 처음·끝으로 갑니다. 끝에서 반대쪽으로
                돌아갑니다.
              </ListItem>
              <ListItem>
                움직임 줄이기를 켠 사용자에게는 펼침 전환을 걸지 않습니다 (
                <Code>prefers-reduced-motion</Code>).
              </ListItem>
            </List>
          </CardBody>
        </Card>

        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <List>
                <ListItem>
                  <strong>
                    펼친 내용이 화면 높이에서 잘리던 것을 고쳤습니다.
                  </strong>{' '}
                  원본은 펼친 상태를 <Code>max-height: 100vh</Code>로 두고{' '}
                  <Code>overflow: hidden</Code>을 그대로 둬서, 화면보다 긴
                  내용은 <strong>넘는 부분을 볼 방법이 없었습니다</strong> —
                  스크롤도 안 됩니다. 문단 60개로 잰 결과 375×667에서 3102px 중{' '}
                  <strong>2435px가 잘리고 48개 문단이 보이지 않았습니다</strong>
                  . 높이를 재지 않는 방식으로 바꿔 내용 길이와 무관하게 다
                  보입니다.
                </ListItem>
                <ListItem>
                  <strong>
                    <Code>aria-expanded</Code>를 마크업에 넣었습니다.
                  </strong>{' '}
                  원본 HTML에는 없고 KRDS 자바스크립트가 런타임에 붙입니다. 그
                  스크립트를 쓰지 않으면 펼침 상태가 전달되지 않습니다.
                </ListItem>
                <ListItem>
                  <strong>id를 덮어쓰지 않습니다.</strong> 원본 스크립트는
                  초기화 때마다 <Code>accordionHeader-id-&lt;난수&gt;</Code>{' '}
                  꼴로 id를 다시 매깁니다. 예제에 적힌 id도, 바깥에서 그 id를
                  가리키던 링크도 끊깁니다.
                </ListItem>
                <ListItem>
                  <strong>제목 단계를 열었습니다.</strong> 원본은{' '}
                  <Code>&lt;h5&gt;</Code>로 박혀 있고, 예제 페이지에는 h1~h4가
                  하나도 없어 단계가 건너뛰어져 있습니다.
                </ListItem>
                <ListItem>
                  <strong>방향키·Home·End를 넣었습니다.</strong> 원본은 Tab과
                  Enter뿐입니다.
                </ListItem>
              </List>
            </CardBody>
          </Card>
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="KRDS 자바스크립트를 같이 넣지 않습니다" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed">
                KRDS의 <Code>ui-script.js</Code>를 함께 불러오면{' '}
                <Code>krds_accordion.init()</Code>이 <Code>.btn-accordion</Code>{' '}
                전부에 클릭 핸들러를 걸어{' '}
                <strong>상태가 두 번 토글됩니다</strong> — 눌러도 그대로인
                것처럼 보입니다. 이 컴포넌트는 그 스크립트 없이 동작합니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
