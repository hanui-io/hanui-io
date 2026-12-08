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
 * `/components/textarea`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function TextareaVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          여러 줄 입력칸입니다. v-model과 글자수 표시를 맡습니다. FormField 안에
          있으면 <Code>id</Code>·<Code>aria-describedby</Code>·
          <Code>aria-invalid</Code>·<Code>required</Code>·<Code>disabled</Code>
          를 자동으로 잇습니다.
        </Body>
        <VuePreview
          slug="textarea"
          title="Textarea 컴포넌트 미리보기"
          minHeight={200}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Textarea v-model="body" aria-label="문의 내용" :maxlength="200" />`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="textarea" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Card variant="filled" className="mb-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                높이에 <Code>rows</Code>는 듣지 않습니다.
              </strong>{' '}
              KRDS CSS가 <Code>14.4rem</Code>으로 고정합니다. 더 높여야 한다면
              바깥에서 높이를 덮어써야 합니다.
            </Body>
          </CardBody>
        </Card>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { ref } from 'vue';
import { FormField, Textarea } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/textarea.css';
import '@hanui/vue/styles/form-field.css';  // FormField로 감쌀 때

const body = ref('');
</script>

<template>
  <FormField label="문의 내용" hint="200자까지 적을 수 있습니다.">
    <Textarea v-model="body" :maxlength="200" />
  </FormField>
</template>`}
        />
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading
            level="h3"
            title="글자수 표시"
            description="maxlength를 주면 KRDS .textarea-count(현재/최대)가 함께 나옵니다."
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<Textarea v-model="body" aria-label="문의 내용" :maxlength="200" />`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            보이는 숫자는 <Code>Array.from</Code>으로 셉니다 — 이모지처럼 두
            칸을 차지하는 글자도 한 자로 봅니다.
          </Body>
          <Card variant="filled" className="mt-4">
            <CardBody>
              <Body className="leading-relaxed">
                <strong>
                  이모지를 쓰면 보이는 숫자와 실제 한도가 어긋납니다.
                </strong>{' '}
                브라우저의 <Code>maxlength</Code>는 UTF-16 단위로 세는데 표시는
                글자 단위로 세기 때문입니다. 재 봤습니다 —{' '}
                <Code>&apos;이모지도 한 자로 셉니다 🇰🇷&apos;</Code>는{' '}
                <strong>16으로 보이지만 한도는 18을 씁니다.</strong> 한글·영문만
                쓰면 둘이 같으므로 보통은 드러나지 않습니다.
              </Body>
              <Body className="leading-relaxed mt-3">
                이모지가 많이 들어오는 입력칸이라면 <Code>maxlength</Code> 대신
                제출 전에 직접 검사하세요. 고치는 방법은 <Code>#120</Code>에서
                다룹니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>

      {/* 5. 접근성 */}
      <Section level="h2">
        <Heading level="h2" id="accessibility" title="접근성" />
        <Card variant="filled">
          <CardBody>
            <List>
              <ListItem>
                글자수 표시의 <Code>id</Code>가 <Code>aria-describedby</Code>에
                들어갑니다. 화면낭독기는 입력칸에 들어갈 때{' '}
                <strong>&ldquo;12/200&rdquo;을 같이 읽습니다</strong> — 눈으로만
                세는 표시가 아닙니다.
              </ListItem>
              <ListItem>
                FormField의 도움말이 있으면 그 <Code>id</Code>와 함께
                이어붙습니다. 둘 다 읽힙니다.
              </ListItem>
              <ListItem>
                <Code>focus()</Code>와 실제 <Code>textarea</Code> 요소를{' '}
                <Code>defineExpose</Code>로 내놓습니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed">
                <strong>글자수 표시를 읽히게 했습니다.</strong> KRDS{' '}
                <Code>textarea.html</Code>의 <Code>.textarea-count</Code>는
                입력칸과 이어져 있지 않습니다. 보는 사람에게만 남는 숫자라,{' '}
                <strong>화면낭독기 사용자는 한도가 얼마인지 모른 채</strong>{' '}
                적다가 잘립니다. <Code>aria-describedby</Code>로 이어
                붙였습니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
