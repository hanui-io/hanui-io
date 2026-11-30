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

export default function TabPage() {
  return (
    <>
      <VueOnlyNotice name="Tab" />

      <Heading
        level="h1"
        title="Tab"
        description="KRDS 탭(.krds-tab-area). 같은 자리에서 내용을 바꿔 보여줍니다."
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
            <Body className="leading-relaxed">
              마크업과 클래스는 KRDS <Code>tab.html</Code> 그대로입니다 —{' '}
              <Code>.tab.line.full &gt; ul[role=tablist]</Code>와{' '}
              <Code>.tab-conts-wrap &gt; section.tab-conts</Code>. 화면은 원본과
              같습니다. <strong>동작과 접근성만 바로잡았습니다.</strong>
            </Body>
            <Body className="leading-relaxed mt-3 mb-4">
              React 쪽 <Code>Tabs</Code>는 KRDS 마크업이 아닌 별도 구현이라 다른
              문서로 둡니다.
            </Body>
            <CodeBlock
              language="vue"
              code={`<Tab v-model="mode" :items="items" label="편집 방식">
  <template #panel-0>에디터가 들어갑니다.</template>
  <template #panel-1>결과 화면이 들어갑니다.</template>
</Tab>`}
            />
          </Section>

          {/* 2. 설치 */}
          <Section level="h2">
            <Installation componentName="tab" />
          </Section>

          {/* 3. 사용법 */}
          <Section level="h2">
            <Heading level="h2" id="usage" title="사용법" />
            <Body className="leading-relaxed mb-3">
              패널 내용은 <Code>panel-0</Code>·<Code>panel-1</Code>… 슬롯으로
              넣습니다.
            </Body>
            <CodeBlock
              language="vue"
              code={`<script setup lang="ts">
import { ref } from 'vue';
import Tab from '@/components/hanui/Tab/Tab.vue';

const mode = ref('edit');
const items = [
  { label: '편집', value: 'edit', panelLabel: '편집 영역' },
  { label: '미리보기', value: 'preview', panelLabel: '미리보기 영역' },
];
</script>

<template>
  <Tab v-model="mode" :items="items" label="편집 방식">
    <template #panel-0>에디터가 들어갑니다.</template>
    <template #panel-1>결과 화면이 들어갑니다.</template>
  </Tab>
</template>`}
            />
          </Section>

          {/* 4. 예제 */}
          <Section level="h2">
            <Heading level="h2" id="examples" title="예제" />

            <Subsection level="h3">
              <Heading level="h3" title="모양 바꾸기" />
              <Body className="leading-relaxed mb-3">
                <Code>full</Code>은 탭 너비를 균등하게, <Code>layer</Code>는
                레이어 안쪽 여백을 줍니다. 둘 다 KRDS 클래스 이름 그대로입니다.
              </Body>
              <CodeBlock
                language="vue"
                code={`<Tab v-model="tab" :items="items" label="구분" full layer />`}
              />
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="비활성 탭" />
              <Body className="leading-relaxed mb-3">
                방향키로 이동할 때 비활성 탭은 건너뜁니다.
              </Body>
              <CodeBlock
                language="ts"
                code={`const items = [
  { label: '작성', value: 'write' },
  { label: '검토', value: 'review', disabled: true },
  { label: '발행', value: 'publish' },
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
                    <strong>
                      탭이 둘 이상인 화면에서는 <Code>label</Code>을 주세요.
                    </strong>{' '}
                    tablist에 이름이 없으면 어느 탭 묶음인지 구분되지 않습니다.
                  </ListItem>
                  <ListItem>
                    <strong>
                      <Code>panelLabel</Code>은 화면에 보이지 않습니다.
                    </strong>{' '}
                    원본의 <Code>h3.sr-only</Code> 자리로, 스크린리더에만
                    읽힙니다.
                  </ListItem>
                  <ListItem>
                    <strong>선택되지 않은 패널은 hidden입니다.</strong> 숨긴
                    패널 안의 요소로 초점이 들어가지 않습니다.
                  </ListItem>
                </List>
              </CardBody>
            </Card>

            <Subsection level="h3">
              <Heading level="h3" title="KRDS 원본에서 보완한 것" />
              <Body className="leading-relaxed mb-4">
                v1.1.0 기준으로 확인한 여섯 가지입니다.
              </Body>
              <Card variant="filled">
                <CardBody>
                  <List>
                    <ListItem>
                      <strong>
                        <Code>role=&quot;tab&quot;</Code>을 초점 받는 요소로
                        옮겼습니다.
                      </strong>{' '}
                      원본은 <Code>&lt;li&gt;</Code>에 역할을 두는데 초점은 안쪽{' '}
                      <Code>&lt;button&gt;</Code>이 받습니다. 그래서
                      스크린리더가 &quot;버튼&quot;이라 읽고 &quot;탭
                      1/2&quot;로 읽지 않습니다.
                    </ListItem>
                    <ListItem>
                      <strong>
                        숨긴 &quot;선택됨&quot; 글자를 쓰지 않습니다.
                      </strong>{' '}
                      원본은 그 문제 때문에 <Code>i.sr-only</Code>를 DOM에 끼워
                      넣습니다. 소스 주석이 이유를 밝힙니다 —{' '}
                      <em>
                        &quot;초점이 버튼이라 aria-selected 대체 텍스트
                        필요&quot;
                      </em>
                      . 역할을 바로잡았으니 그 우회가 필요 없습니다.
                    </ListItem>
                    <ListItem>
                      <strong>방향키를 모두 넣고 순환시킵니다.</strong> 원본은{' '}
                      <Code>ArrowRight</Code>에만 <Code>preventDefault</Code>가
                      있고 <Code>ArrowLeft</Code>엔 없으며, <Code>Home</Code>·
                      <Code>End</Code>와 순환이 없습니다.
                    </ListItem>
                    <ListItem>
                      <strong>roving tabindex를 넣었습니다.</strong> 선택된 탭만{' '}
                      <Code>tabindex=0</Code>이라 Tab 키 한 번으로 탭 묶음을
                      지나갑니다. 원본에는 없어 탭을 하나씩 거쳐야 합니다.
                    </ListItem>
                    <ListItem>
                      <strong>
                        <Code>.layer</Code> 없이도 동작합니다.
                      </strong>{' '}
                      원본 JS는 <Code>.krds-tab-area.layer</Code>만 찾아, 그
                      클래스 없이 쓰면 키보드도 ARIA도 붙지 않습니다.
                    </ListItem>
                    <ListItem>
                      <strong>
                        <Code>aria-controls</Code>도 button으로 옮겼습니다.
                      </strong>{' '}
                      비초점 요소에 있으면 보조기기가 쓰지 못합니다.
                    </ListItem>
                  </List>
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
