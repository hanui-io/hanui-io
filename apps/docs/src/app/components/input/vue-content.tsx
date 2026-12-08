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
 * `/components/input`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function InputVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          한 줄 입력칸입니다. v-model·크기·비밀번호 보기·내용 삭제 버튼을
          맡습니다. FormField 안에 있으면 <Code>id</Code>·
          <Code>aria-describedby</Code>·<Code>aria-invalid</Code>·
          <Code>required</Code>·<Code>disabled</Code>를 자동으로 잇습니다.
        </Body>
        <VuePreview
          slug="input"
          title="Input 컴포넌트 미리보기"
          minHeight={330}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Input v-model="name" aria-label="이름" placeholder="홍길동" />`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="input" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          <Code>type</Code>은 네이티브 그대로 넘어갑니다. 모바일에서{' '}
          <strong>자판이 달라지는 것</strong>이 여기서 제일 큰 차이입니다 —{' '}
          <Code>tel</Code>은 숫자판, <Code>email</Code>은 <Code>@</Code>가 있는
          자판이 뜹니다. 글자만 맞으면 되는 게 아니라 입력이 쉬워집니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { ref } from 'vue';
import { FormField, Input } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/input.css';
import '@hanui/vue/styles/form-field.css';  // FormField로 감쌀 때

const tel = ref('');
</script>

<template>
  <FormField label="연락처" hint="숫자만 적어주세요.">
    <Input v-model="tel" type="tel" />
  </FormField>
</template>`}
        />
        <Body className="leading-relaxed mt-3">
          기본 크기는 <Code>large</Code>입니다(KRDS 기본값). <Code>small</Code>
          은 표 안처럼 자리가 좁을 때만 씁니다.
        </Body>
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                단독으로 쓸 때는 <Code>aria-label</Code>로 이름을 주세요.
              </strong>{' '}
              실제 폼에서는 FormField로 감싸 레이블을 다는 쪽이 낫습니다 —
              그러면 레이블을 눌러도 입력칸에 초점이 갑니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading level="h3" title="내용 삭제·비밀번호 보기 버튼" />
          <Card variant="filled" className="mb-4">
            <CardBody>
              <Body className="leading-relaxed">
                <strong>반드시 FormField 안에서 쓰세요.</strong> 이 버튼들은
                입력칸의 <strong>형제</strong>로 그려지고, 오른쪽 끝에 겹쳐 놓는
                위치 스타일은 FormField가 만드는{' '}
                <Code>.form-conts.btn-ico-wrap</Code>에 걸려 있습니다. 바깥 틀
                없이 쓰면 버튼이 <strong>입력칸 아래로 떨어집니다</strong> —
                깨져 보이지만 KRDS CSS가 원래 그렇게 되어 있습니다.
              </Body>
            </CardBody>
          </Card>
          <VuePreview
            slug="input-clearable"
            title="삭제·비밀번호 보기 버튼이 붙은 Input 미리보기"
            minHeight={240}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<FormField label="검색어">
  <Input v-model="keyword" type="search" clearable />
</FormField>

<FormField label="비밀번호" hint="영문·숫자를 섞어 8자 이상.">
  <Input v-model="password" type="password" clearable password-toggle />
</FormField>`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            삭제 버튼은 <strong>값이 있을 때만</strong> 나타납니다. 누르면 값을
            비우고 <Code>clear</Code>를 쏜 뒤{' '}
            <strong>입력칸으로 초점을 되돌립니다</strong> — 초점을 버튼에 남기면
            사라진 버튼 자리에 초점이 떠서 키보드 사용자가 길을 잃습니다.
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
                두 버튼의 이름은 <Code>.sr-only</Code> 글자로 들어갑니다 —
                아이콘만으로는 뜻이 전해지지 않습니다.
              </ListItem>
              <ListItem>
                비밀번호 버튼은 <Code>aria-pressed</Code>로{' '}
                <strong>지금 보이는 상태인지</strong> 함께 알립니다.
              </ListItem>
              <ListItem>
                FormField 안에서는 도움말·오류 메시지가{' '}
                <Code>aria-describedby</Code>로, 오류 상태가{' '}
                <Code>aria-invalid</Code>로 이어집니다.
              </ListItem>
              <ListItem>
                <Code>focus()</Code>와 실제 <Code>input</Code> 요소를{' '}
                <Code>defineExpose</Code>로 내놓습니다. 제출 실패 시 첫 오류
                칸으로 초점을 옮길 때 씁니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed">
                <strong>삭제 뒤 초점을 되돌립니다.</strong> KRDS{' '}
                <Code>text_input</Code> 예제는 삭제 버튼의 초점 처리를 적어 두지
                않았습니다. 값이 비면 버튼도 사라지므로,{' '}
                <strong>초점이 사라진 요소에 남아</strong> 다음 탭이 어디로 갈지
                알 수 없게 됩니다. 입력칸으로 되돌려 그 자리를 잇습니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
