'use client';

// @framework vue
// 이 문서는 Vue 기준으로 썼다. React 내용이 없어 UnlessVueApi로 감쌀 것이 없다.
// 구조는 docs/component-doc-page.md를 따른다.

import {
  PageSection as Section,
  Heading,
  Subsection,
  PageNavigation,
  Installation,
  VueApiReference,
  VuePreview,
} from '@/components/content';
import { CodeBlock } from '@/components/content/CodeBlock';
import {
  Body,
  Card,
  CardBody,
  Code,
  List,
  ListItem,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@hanui/react';
import { VueOnlyNotice } from '@/components/content/VueOnlyNotice';

export default function CheckAreaPage() {
  return (
    <>
      <VueOnlyNotice name="CheckArea" />

      <Heading
        level="h1"
        title="CheckArea"
        description="KRDS 선택 묶음(.krds-check-area). 체크박스·라디오의 배치와 그룹 이름을 맡습니다."
      />

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">개요</TabsTrigger>
          <TabsTrigger value="api">API 레퍼런스</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          {/* 1. 개요 */}
          <Section level="h2">
            <Heading
              level="h2"
              id="overview"
              title="개요"
              className="sr-only"
            />
            <Body className="leading-relaxed mb-4">
              체크박스나 라디오 여러 개를 감싸 가로·세로 배치를 정하고, 라디오
              그룹의 <Code>name</Code>을 한 번에 내려줍니다.
            </Body>
            <VuePreview slug="check-area" title="CheckArea 컴포넌트 미리보기" />
            <div className="mt-4">
              <CodeBlock
                language="vue"
                code={`<!-- 기본은 가로다 (KRDS .krds-check-area 기본값) -->
<CheckArea legend="받을 알림">
  <Checkbox v-model="picked" value="notice" label="공지사항" />
  <Checkbox v-model="picked" value="comment" label="댓글 알림" />
</CheckArea>`}
              />
            </div>
          </Section>

          {/* 2. 설치 */}
          <Section level="h2">
            <Installation componentName="check-area" />
          </Section>

          {/* 3. 사용법 */}
          <Section level="h2">
            <Heading level="h2" id="usage" title="사용법" />
            <Body className="leading-relaxed mb-3">
              배치는 <strong>가로가 기본</strong>입니다 — KRDS{' '}
              <Code>.krds-check-area</Code>가 <Code>display: flex</Code>이고,{' '}
              <Code>.chk-column</Code>이 세로를 덧붙이는 수정자입니다. 그래서{' '}
              <Code>column</Code>은 <strong>바꿀 때만 넘깁니다</strong>.
              선택지가 길거나 많아 한 줄에 들어가지 않으면 세로로 쌓습니다.{' '}
              <Code>name</Code>을 주면 안쪽 Radio가 물려받습니다.
            </Body>
            <CodeBlock
              language="vue"
              code={`<script setup lang="ts">
import { ref } from 'vue';
import CheckArea from '@/components/hanui/CheckArea/CheckArea.vue';
import Radio from '@/components/hanui/Radio/Radio.vue';

const method = ref('parcel');
</script>

<template>
  <CheckArea name="delivery" legend="배송 방법">
    <Radio v-model="method" value="parcel" label="택배" />
    <Radio v-model="method" value="visit" label="방문 수령" />
  </CheckArea>
</template>`}
            />
          </Section>

          {/* 4. 예제 */}
          <Section level="h2">
            <Heading level="h2" id="examples" title="예제" />

            <Subsection level="h3">
              <Heading level="h3" title="그룹 이름은 화면낭독기 전용입니다" />
              <Body className="leading-relaxed mb-3">
                <Code>legend</Code>를 주면 진짜 <Code>&lt;fieldset&gt;</Code>·
                <Code>&lt;legend&gt;</Code>로 렌더되어 그룹에 이름이 생깁니다.{' '}
                <strong>다만 그 이름은 화면에 보이지 않습니다.</strong> KRDS
                reset이 <Code>legend</Code>를 요소 단위로{' '}
                <Code>!important</Code>와 함께 숨기기 때문입니다 (
                <Code>.sr-only, legend, caption</Code>에{' '}
                <Code>position: absolute; clip</Code>). 재 보면 1×1px입니다.
              </Body>
              <Body className="leading-relaxed mb-3">
                그래서{' '}
                <strong>
                  &ldquo;화면에서 숨기기&rdquo; 선택지는 두지 않습니다.
                </strong>{' '}
                전에 있던 <Code>legend-hidden</Code>은 클래스만 붙였을 뿐
                아무것도 바꾸지 못했습니다 — 0.7.0에서 지웠습니다.
              </Body>
              <Body className="leading-relaxed mb-3">
                <strong>눈에 보이는 그룹 제목이 필요하다면</strong> KRDS가 하는
                대로 FormField의 레이블(<Code>.form-tit</Code>)을 쓰거나, 바깥에
                제목을 따로 두세요. KRDS 원본에는 <Code>&lt;fieldset&gt;</Code>·
                <Code>&lt;legend&gt;</Code>가 한 곳도 없습니다 — 그룹 이름은
                hanui가 접근성을 위해 더한 것입니다.
              </Body>
              <div className="mt-4">
                <CodeBlock
                  language="vue"
                  code={`<CheckArea name="sort" legend="정렬 기준">
  <Radio v-model="sort" value="new" label="최신순" chip />
  <Radio v-model="sort" value="view" label="조회순" chip />
</CheckArea>`}
                />
              </div>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="세로로 쌓기" />
              <Body className="leading-relaxed mb-3">
                <Code>column</Code>은 KRDS <Code>.chk-column</Code>으로 세로로
                쌓습니다. <strong>바꿀 때만 넘기는 옵션입니다</strong> — 기본은
                가로입니다.
              </Body>
              <Body className="leading-relaxed mb-3">
                선택지 글이 길거나 많아 한 줄에 들어가지 않을 때 씁니다. 가로
                배치로 두면 줄바꿈되면서 어느 설명이 어느 선택지에 붙는지
                흐려집니다. 짧은 선택지 두세 개는 기본(가로)이 KRDS 예제의
                모양입니다.
              </Body>
              <VuePreview
                slug="check-area-column"
                title="세로로 쌓은 CheckArea"
              />
              <div className="mt-4">
                <CodeBlock
                  language="vue"
                  code={`<CheckArea name="delivery" legend="수령 방법" column>
  <Radio v-model="method" value="parcel" label="택배로 받기 (3일 이내, 무료)" />
  <Radio v-model="method" value="visit" label="방문 수령 (평일 09:00~18:00)" />
  <Radio v-model="method" value="quick" label="퀵서비스 (당일, 요금 별도 부과)" />
</CheckArea>`}
                />
              </div>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="chip 균등 배치 (라디오 전용)" />
              <Body className="leading-relaxed mb-3">
                <Code>chip-wrap</Code>은 KRDS <Code>.chip-wrap</Code>으로 chip이
                한 줄을 똑같이 나눠 갖게 합니다. 선택지가 대등해서{' '}
                <strong>칸 크기로 우열을 말하지 않아야 할 때</strong> 씁니다 —
                기간·등급처럼.
              </Body>
              <Body className="leading-relaxed mb-3">
                <strong>라디오 chip에만 씁니다.</strong> KRDS에서 이 틀의 자식
                규칙은 전부 <Code>.radio</Code>를 가리킵니다 — chip을{' '}
                <Code>width: 100%</Code>로 늘리고 좌우 여백을 지웁니다. 체크박스
                chip에 씌우면 <Code>justify-content: space-between</Code>만 걸려
                chip이 제 너비 그대로 흩어집니다. 체크박스 chip은 기본 틀을
                쓰세요.
              </Body>
              <VuePreview
                slug="check-area-chip-wrap"
                title="chip이 한 줄을 균등하게 나눠 가진 CheckArea"
              />
              <div className="mt-4">
                <CodeBlock
                  language="vue"
                  code={`<CheckArea legend="신청 등급" name="grade" chip-wrap>
  <Radio v-model="grade" value="a" label="1등급" chip />
  <Radio v-model="grade" value="b" label="2등급" chip />
</CheckArea>`}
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
                    <strong>legend가 없으면 fieldset을 만들지 않습니다.</strong>{' '}
                    이름 없는 빈 그룹은 스크린리더에 군더더기만 늘립니다.
                  </ListItem>
                  <ListItem>
                    <strong>name만 주고 legend가 없으면 경고합니다.</strong>{' '}
                    라디오 그룹을 묶으면서 이름을 안 주는 건 거의 실수입니다.
                  </ListItem>
                </List>
              </CardBody>
            </Card>

            <Subsection level="h3">
              <Heading level="h3" title="KRDS 원본에서 보완한 것" />
              <Card variant="filled">
                <CardBody>
                  <Body>
                    <strong>
                      KRDS 원본에는 진짜 <Code>&lt;fieldset&gt;</Code>도{' '}
                      <Code>&lt;legend&gt;</Code>도 없습니다.
                    </strong>
                  </Body>
                  <Body className="mt-3">
                    원본 <Code>checkbox.html</Code>·
                    <Code>radio_button.html</Code>은 바깥을{' '}
                    <Code>&lt;div class=&quot;fieldset&quot;&gt;</Code>
                    로만 감쌉니다(2026-11-30 확인: 두 파일 모두{' '}
                    <Code>&lt;fieldset</Code>·<Code>&lt;legend</Code> 0건).
                    그래서 라디오 그룹에 접근 가능한 이름이 없고, 스크린리더는
                    선택지만 읽고 <em>무엇을 고르는 중인지</em>는 알려주지
                    못합니다.
                  </Body>
                  <Body className="mt-3">
                    <Code>legend</Code>를 주면 진짜 <Code>fieldset</Code>·
                    <Code>legend</Code>로 렌더합니다. KRDS reset이{' '}
                    <Code>legend</Code>를 감추므로 이 이름은{' '}
                    <strong>화면낭독기에만 읽힙니다.</strong>
                  </Body>
                </CardBody>
              </Card>
            </Subsection>
          </Section>
        </TabsContent>

        <TabsContent value="api">
          <VueApiReference />
        </TabsContent>
      </Tabs>

      <PageNavigation />
    </>
  );
}
