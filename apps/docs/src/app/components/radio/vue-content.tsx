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
 * `/components/radio`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function RadioVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          여럿 중 <strong>하나만</strong> 고르는 선택입니다. 마크업은 Checkbox와
          완전히 같고 <Code>type</Code>만 다릅니다 — KRDS 원본에서도 그렇습니다.
          전용 JS는 없습니다.
        </Body>
        <VuePreview
          slug="radio"
          title="Radio 컴포넌트 미리보기"
          minHeight={260}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<CheckArea legend="신청 방법" name="apply-method" column>
  <Radio v-model="method" value="online" label="온라인 신청" />
  <Radio v-model="method" value="visit" label="방문 신청" />
</CheckArea>`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="radio" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Card variant="filled" className="mb-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                <Code>name</Code>이 라디오 그룹을 묶는 유일한 수단입니다.
              </strong>{' '}
              같은 <Code>name</Code>을 쓴 것끼리만 하나로 묶여서, 방향키가 그룹
              안에서만 돌고 하나만 선택됩니다. 빠뜨리면 개발 모드에서 경고가
              뜨고, 실제로는 항목마다 따로 선택됩니다.
            </Body>
            <Body className="leading-relaxed mt-3">
              그래서 <strong>CheckArea에 한 번만 적습니다.</strong> 항목마다
              같은 문자열을 되풀이하다 하나만 틀리면 그 항목이 그룹에서 떨어져
              나가는데, <strong>화면으로는 잘 보이지 않는</strong> 종류의
              결함입니다.
            </Body>
          </CardBody>
        </Card>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { ref } from 'vue';
import { Radio, CheckArea } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/radio.css';
import '@hanui/vue/styles/check-area.css';

const method = ref('online');
</script>

<template>
  <CheckArea legend="신청 방법" name="apply-method" column>
    <Radio
      v-model="method"
      value="online"
      label="온라인 신청"
      description="공동인증서로 본인확인을 거칩니다. 처리까지 3일."
    />
    <Radio v-model="method" value="visit" label="방문 신청" />
  </CheckArea>
</template>`}
        />
        <Body className="leading-relaxed mt-3">
          <Code>description</Code>으로 항목 아래 한 줄을 붙일 수 있습니다 —
          선택지가 서로 무엇이 다른지 설명이 필요할 때 씁니다.
        </Body>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading
            level="h3"
            title="버튼처럼 생긴 선택"
            description="선택지가 짧고 서로 견주기 쉬울 때 씁니다 — 기간·등급처럼 한 줄에 늘어놓아도 뜻이 통하는 것들입니다."
          />
          <VuePreview
            slug="radio-chip"
            title="chip 형태 Radio 미리보기"
            minHeight={100}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<CheckArea legend="조회 기간" name="period" chip-wrap>
  <Radio v-model="period" value="1m" label="1개월" chip />
  <Radio v-model="period" value="3m" label="3개월" chip />
</CheckArea>`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            <Code>chip-wrap</Code>을 주면 chip이{' '}
            <strong>한 줄을 똑같이 나눠 갖습니다.</strong> 선택지가 대등해서 칸
            크기로 우열을 말하지 않아야 할 때 씁니다. 이 틀은{' '}
            <strong>라디오 chip 전용</strong>입니다 — KRDS에서 자식 규칙이 전부{' '}
            <Code>.radio</Code>를 가리킵니다.
          </Body>
          <Body className="leading-relaxed mt-3">
            모양이 바뀌었을 뿐 <strong>여전히 라디오입니다.</strong>{' '}
            <Code>name</Code>은 그대로 필요합니다.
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
                같은 <Code>name</Code>으로 묶인 그룹 안에서만 방향키가 돕니다.
                그룹이 쪼개지면 <strong>키보드 이동이 어긋납니다.</strong>
              </ListItem>
              <ListItem>
                <Code>label</Code>이나 기본 슬롯이 없으면 이름을 읽을 수
                없습니다. 개발 모드에서 경고합니다.
              </ListItem>
              <ListItem>
                묶음에 <Code>legend</Code>를 주면 화면낭독기가 &ldquo;신청 방법,
                온라인 신청&rdquo;처럼 <strong>무엇을 고르는 중인지</strong>{' '}
                함께 읽습니다.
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
                <Code>radio_button.html</Code>에는{' '}
                <strong>
                  진짜 <Code>&lt;fieldset&gt;</Code>도{' '}
                  <Code>&lt;legend&gt;</Code>도 없습니다.
                </strong>{' '}
                라디오 그룹에 접근 가능한 이름이 없으면, 화면낭독기는 무엇을
                고르는 중인지 읽어주지 못한 채 선택지만 읽습니다. CheckArea가 이
                자리를 맡습니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
