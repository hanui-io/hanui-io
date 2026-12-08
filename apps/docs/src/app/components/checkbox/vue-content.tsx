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
 * `/components/checkbox`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function CheckboxVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          켜고 끄는 선택입니다. KRDS 체크박스는{' '}
          <strong>순수 CSS로 그려집니다</strong> — 이 컴포넌트에 JS 동작은 없고,
          KRDS 원본에도 전용 핸들러가 없습니다.
        </Body>
        <VuePreview
          slug="checkbox"
          title="Checkbox 컴포넌트 미리보기"
          minHeight={240}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Checkbox v-model="agreed" label="개인정보 수집·이용에 동의합니다." />`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="checkbox" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          <strong>
            하나만 쓸 때와 여러 개 쓸 때 <Code>v-model</Code>이 다릅니다.
          </strong>{' '}
          여기서 제일 자주 어긋납니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox, CheckArea } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/checkbox.css';
import '@hanui/vue/styles/check-area.css';  // 묶음으로 쓸 때

// boolean — 단일. 동의 여부처럼 켜고 끄는 것
const agreed = ref(false);

// 배열 — 여러 개 중 고르기. value가 배열에 들어가고 빠진다
const picked = ref<string[]>(['sms']);
</script>

<template>
  <Checkbox v-model="agreed" label="동의합니다" />

  <CheckArea legend="받을 알림" column>
    <Checkbox v-model="picked" value="sms" label="문자" />
    <Checkbox v-model="picked" value="email" label="이메일" />
  </CheckArea>
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>여러 개를 고르는 묶음은 CheckArea로 감쌉니다.</strong>{' '}
              손으로 <Code>&lt;fieldset&gt;</Code>을 짜지 마세요 — 배치(
              <Code>.krds-check-area</Code>)와 그룹 이름을 한 군데서 맡습니다.
              그룹 이름(<Code>legend</Code>)은 KRDS reset이 <Code>legend</Code>
              를 감추므로 <strong>화면낭독기에만 읽힙니다.</strong>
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
            title="버튼처럼 생긴 선택"
            description="chip을 주면 마크업이 통째로 바뀝니다. .krds-form-check가 아니라 .krds-form-chip이고, 레이블이 곧 버튼 면이 됩니다."
          />
          <VuePreview
            slug="checkbox-chip"
            title="chip 형태 Checkbox 미리보기"
            minHeight={110}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<CheckArea legend="관심 분야">
  <Checkbox v-model="topics" value="welfare" label="복지" chip />
  <Checkbox v-model="topics" value="housing" label="주거" chip />
</CheckArea>`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            <strong>
              chip에는 <Code>size</Code>와 <Code>description</Code>이 렌더되지
              않습니다.
            </strong>{' '}
            개발 모드에서 경고가 뜹니다. 또한 CheckArea의 <Code>chip-wrap</Code>
            은 쓰지 마세요 — <strong>라디오 chip 전용</strong>이라 체크박스에
            씌우면 chip이 흩어집니다.
          </Body>
          <Body className="leading-relaxed mt-3">
            생긴 것만 버튼이지 <strong>여전히 체크박스입니다.</strong> 탭으로
            하나씩 이동하고 스페이스로 켜고 끕니다 — 버튼으로 바꿔 만들면 이
            동작을 잃습니다.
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
                <Code>label</Code>이나 기본 슬롯이 없으면{' '}
                <strong>이름을 읽을 수 없습니다.</strong> 개발 모드에서
                경고합니다.
              </ListItem>
              <ListItem>
                FormField 안에 있으면 <Code>id</Code>·<Code>disabled</Code>·
                <Code>required</Code>를 잇습니다. 다만{' '}
                <Code>aria-describedby</Code>는 <strong>잇지 않습니다</strong> —
                체크박스는 보통 그룹으로 쓰여, 같은 도움말이 항목마다
                되풀이됩니다. 그룹 설명은 CheckArea가 맡습니다.
              </ListItem>
              <ListItem>
                묶음은 CheckArea의 <Code>legend</Code>로 이름을 줍니다. 그래야
                화면낭독기가 &ldquo;받을 알림, 문자&rdquo;처럼 무엇에 대한
                선택인지 함께 읽습니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed">
                <strong>그룹 이름을 더했습니다.</strong> KRDS v1.1.0의{' '}
                <Code>checkbox.html</Code>은 바깥을{' '}
                <Code>&lt;div class=&quot;fieldset&quot;&gt;</Code>로 감쌀 뿐{' '}
                <strong>
                  진짜 <Code>&lt;fieldset&gt;</Code>도{' '}
                  <Code>&lt;legend&gt;</Code>도 없습니다
                </strong>{' '}
                (두 요소 모두 0건). 그래서 그룹에 접근 가능한 이름이 없었습니다.
                CheckArea에 <Code>legend</Code>를 주면 진짜{' '}
                <Code>fieldset</Code>·<Code>legend</Code>로 렌더합니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
