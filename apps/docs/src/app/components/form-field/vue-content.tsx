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
 * `/components/form-field`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function FormFieldVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          입력칸 하나를 감싸는 틀입니다. 레이블, 도움말, 상태 메시지를 맡고{' '}
          <strong>안쪽 컨트롤과의 연결을 대신 해 줍니다</strong> —{' '}
          <Code>id</Code>·<Code>aria-describedby</Code>·<Code>required</Code>·
          <Code>disabled</Code>를 손으로 잇지 않아도 됩니다.
        </Body>
        <VuePreview
          slug="form-field"
          title="FormField 컴포넌트 미리보기"
          minHeight={140}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<FormField label="신청인 성명" hint="주민등록상 이름을 적어주세요." required>
  <Input v-model="name" placeholder="홍길동" />
</FormField>`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="form-field" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          <strong>
            <Code>id</Code>를 적지 않아도 됩니다.
          </strong>{' '}
          생략하면 자동으로 만들어 레이블과 컨트롤을 잇습니다. 바깥에서 그
          입력칸을 가리켜야 할 때만 직접 줍니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { ref } from 'vue';
import { FormField, Input } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/form-field.css';
import '@hanui/vue/styles/input.css';  // 안쪽 입력칸 모양

const name = ref('');
</script>

<template>
  <FormField label="신청인 성명" required>
    <Input v-model="name" />
  </FormField>
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                스타일이 두 개입니다 — <Code>form-field.css</Code>만으로는
                입력칸이 맨 모양입니다.
              </strong>{' '}
              FormField는 틀(<Code>.form-group</Code>)만 갖고 있고 입력칸 모양은{' '}
              <Code>input.css</Code>에 있습니다. Textarea·Select를 넣는다면 그
              쪽 CSS도 같이 받습니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading
            level="h3"
            title="상태 알리기"
            description="status를 주면 컨트롤 테두리가 바뀌고 message가 그 상태의 문구로 붙습니다."
          />
          <VuePreview
            slug="form-field-status"
            title="상태 메시지가 붙은 FormField 미리보기"
            minHeight={260}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<FormField
  label="이메일"
  status="error"
  message="@ 뒤에 도메인을 적어주세요. 예: hong@korea.kr"
>
  <Input v-model="email" type="email" />
</FormField>`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            <strong>
              <Code>message</Code>를 비우면 색만 남습니다.
            </strong>{' '}
            무엇이 잘못됐는지 글로 말해야 합니다 — &ldquo;형식이 올바르지
            않습니다&rdquo;보다 <strong>어떻게 고치는지</strong>를 적습니다.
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
                레이블과 컨트롤이 <Code>for</Code>/<Code>id</Code>로 이어집니다.
                레이블을 눌러도 입력칸에 초점이 갑니다.
              </ListItem>
              <ListItem>
                도움말과 상태 메시지가 <Code>aria-describedby</Code>로 붙습니다
                — 초점이 들어가면 레이블 다음에 함께 읽힙니다.
              </ListItem>
              <ListItem>
                <Code>required</Code>는 <Code>aria-required</Code>로도
                전해집니다. 듣는 사람과 보는 사람 모두에게 필수임이 알려집니다.
              </ListItem>
              <ListItem>
                <strong>색만으로 오류를 알리지 않습니다(WCAG 1.4.1).</strong>{' '}
                빨간 테두리 옆에 아이콘과 글이 함께 나옵니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed">
                <strong>필수 표시를 더했습니다.</strong> KRDS v1.1.0의 폼
                레이블에는 필수 항목 표시가 없어,{' '}
                <strong>보는 사용자가 제출을 눌러보기 전에는</strong> 무엇이
                필수인지 알 수 없었습니다(WCAG 3.3.2). <Code>required</Code>일
                때 레이블 뒤에 <strong>&ldquo;(필수)&rdquo;</strong>를 보이고,
                화면낭독기에는 <Code>aria-required</Code>로 전합니다.{' '}
                <Code>_hanui-fixes.scss</Code>에 들어 있습니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
