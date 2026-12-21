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
            {/* 실제 @hanui/vue 컴포넌트다. React 미리보기를 쓰면 화면과 코드가
                서로 다른 것을 가리킨다 — 예제는 apps/vue-preview/src/examples/tab.vue */}
            <VuePreview slug="tab" title="Tab 컴포넌트 미리보기" />
            <div className="mt-4">
              <CodeBlock
                language="vue"
                code={`<Tab v-model="mode" :items="items" label="편집 방식" full>
  <template #panel-0>에디터가 들어갑니다.</template>
  <template #panel-1>결과 화면이 들어갑니다.</template>
  <template #panel-2>검토 화면이 들어갑니다.</template>
</Tab>`}
              />
            </div>
            <p className="mt-3 text-sm text-krds-gray-60">
              미리보기는 실제 <code>@hanui/vue</code> 컴포넌트입니다.
              방향키·Home·End로 옮겨보세요 — 비활성 탭(검토)은 건너뜁니다.
              밝기는 문서 테마 토글이 아니라 운영체제 설정을 따릅니다.
            </p>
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
  <Tab v-model="mode" :items="items" label="편집 방식" full>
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
              <Heading level="h3" title="line과 fill" />
              <Body className="leading-relaxed mb-3">
                KRDS가 정의한 탭 모양은 <strong>둘</strong>입니다.{' '}
                <Code>variant=&quot;line&quot;</Code>(기본)은 고른 탭 아래
                밑줄을 그리고, <Code>variant=&quot;fill&quot;</Code>은
                배경색으로 채웁니다.
              </Body>
              <Body className="leading-relaxed mb-3">
                <strong>둘 중 하나는 항상 붙습니다.</strong> KRDS가{' '}
                <strong>
                  선택된 탭을 구별하는 <Code>.active</Code> 규칙을{' '}
                  <Code>.line</Code>과 <Code>.fill</Code> 안에만
                </strong>{' '}
                두기 때문입니다(<Code>_tab.scss:125-131</Code>,{' '}
                <Code>:176-183</Code>). 어느 쪽도 없으면 고른 탭이 나머지와
                똑같이 보입니다(<strong>WCAG 1.4.1 · 2.4.7</strong>).
              </Body>
              <VuePreview
                slug="tab-fill"
                title="line과 fill 비교"
                minHeight={320}
              />
              <div className="mt-4">
                <CodeBlock
                  language="vue"
                  code={`<!-- 기본값 -->
<Tab v-model="tab" :items="items" label="구분" />

<!-- 배경형 -->
<Tab v-model="tab" :items="items" label="구분" variant="fill" />`}
                />
              </div>
              <Card variant="filled" className="mt-4">
                <CardBody>
                  <Body className="leading-relaxed">
                    <strong>
                      <Code>.fill</Code>은 KRDS 원본 HTML에 예제가 없습니다.
                    </strong>{' '}
                    <Code>class=&quot;tab …&quot;</Code> 조합은{' '}
                    <Code>tab line full</Code> 1곳, <Code>tab line</Code>{' '}
                    2곳이고 <Code>fill</Code>은 0곳입니다. 그래도 정식 모양으로
                    봤습니다 — 규칙이 <Code>_tab.scss:116-161</Code>에 있고 전용
                    토큰 <Code>--krds-tab--fill-button-*</Code> 6개가{' '}
                    <strong>라이트·고대비 양쪽에 정의돼 있습니다</strong>
                    (2026-12-21 확인: 정의 14건, 비교로 <Code>.line</Code>은
                    10건). 값이 비어 색이 안 나오는 죽은 CSS가 아닙니다.
                  </Body>
                  <Body className="leading-relaxed mt-3">
                    <Code>line</Code> prop은 더 이상 쓰지 않습니다(
                    <Code>#124</Code>). 받아만 주고 화면에 영향을 주지 않습니다
                    — 예전엔 <Code>:line=&quot;false&quot;</Code>를 주면 선택
                    표시가 통째로 사라졌기 때문에{' '}
                    <strong>그 자리를 없앴습니다.</strong>
                  </Body>
                </CardBody>
              </Card>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="모양 바꾸기" />
              <Body className="leading-relaxed mb-3">
                <Code>full</Code>은 탭 너비를 균등하게 하고{' '}
                <strong>탭 전체를 가로지르는 회색 기준선</strong>을 만듭니다. 그
                선은 <Code>.tab.line.full .btn-tab</Code>의{' '}
                <Code>border-bottom</Code>에서만 나옵니다 — 아래 두 모양을
                비교해 보세요.
              </Body>
              <Body className="leading-relaxed mb-3">
                <strong>
                  <Code>full</Code>은 기본값입니다.
                </strong>{' '}
                KRDS의 대표 탭 예제(<Code>tab.html</Code>)가{' '}
                <Code>tab line full</Code>이기 때문입니다. 끄려면{' '}
                <Code>:full=&quot;false&quot;</Code>를 넘기세요 —{' '}
                <Code>tab line</Code>도 KRDS에 있는 조합입니다(
                <Code>help_panel.html</Code>, <Code>tutorial_panel.html</Code>).
              </Body>
              <VuePreview
                slug="tab-shape"
                title="full 적용 여부 비교"
                minHeight={320}
              />
              <div className="mt-4">
                <CodeBlock
                  language="vue"
                  code={`<!-- full은 기본값이라 적지 않아도 된다 -->
<Tab v-model="tab" :items="items" label="구분" />

<!-- 끌 때 -->
<Tab v-model="tab" :items="items" label="구분" :full="false" />`}
                />
              </div>
              <Body className="leading-relaxed mt-4">
                <Code>layer</Code>는 <Code>.krds-tab-area.layer</Code> 클래스를
                붙입니다. <strong>지금은 화면이 달라지지 않습니다</strong> —
                KRDS 원본 스타일시트에 이 클래스 규칙이 없습니다. 원래 KRDS
                자바스크립트가 탭을 찾는 선택자였는데, 이 컴포넌트는 그 의존을
                없앴습니다. 레이어 안에서 직접 여백을 주고 싶을 때 걸이로
                쓰세요.
              </Body>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="비활성 탭" />
              <Body className="leading-relaxed mb-3">
                방향키로 이동할 때 비활성 탭은 건너뜁니다. 아래에서
                &lsquo;작성&rsquo;에 초점을 두고 → 를 눌러 보세요 —
                &lsquo;검토&rsquo;를 지나 &lsquo;발행&rsquo;으로 갑니다.
              </Body>
              <VuePreview slug="tab-disabled" title="비활성 탭이 있는 Tab" />
              <div className="mt-4">
                <CodeBlock
                  language="ts"
                  code={`const items = [
  { label: '작성', value: 'write' },
  { label: '검토', value: 'review', disabled: true },
  { label: '발행', value: 'publish' },
];`}
                />
              </div>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="좁은 화면 — full을 뺄 때" />
              <Body className="leading-relaxed mb-3">
                <Code>full</Code>은 탭이 적을 때(두세 개에서 대여섯 개) 쓰는
                모양입니다. <Code>.tab.full &gt; ul</Code>은 <Code>gap: 0</Code>
                에 <Code>flex-wrap: wrap</Code>이라, 탭이 많고 화면이 좁으면{' '}
                <strong>글자가 서로 붙거나 줄바꿈</strong>
                됩니다.
              </Body>
              <Body className="leading-relaxed mb-3">
                <Code>:full=&quot;false&quot;</Code>로 끄면 탭이 제 너비를
                지키고 <strong>가로로 스크롤</strong>됩니다. KRDS 원본만으로는
                이게 안 됩니다 — <Code>.krds-tab-area</Code>가{' '}
                <Code>align-items: flex-start</Code>라 <Code>full</Code> 없는{' '}
                <Code>.tab</Code>에 폭 제약이 없고, 탭 띠가 내용 너비로 커져
                바깥을 넘칩니다. 그러면 스크롤되는 건 탭이 아니라 페이지입니다(
                <strong>WCAG 1.4.10 Reflow 위반</strong>).{' '}
                <Code>@hanui/vue</Code>는 <Code>.krds-tab-area .tab</Code>에{' '}
                <Code>max-width: 100%</Code>를 더해 이것을 막습니다 — 쓰는
                쪽에서 따로 넣을 것은 없습니다.
              </Body>
              <Body className="leading-relaxed mb-3">
                그리고 <strong>회색 기준선이 사라집니다</strong> — 그 선은{' '}
                <Code>.tab.line.full</Code>에만 있습니다. KRDS 원본
                스타일시트로는 &lsquo;스크롤되면서 기준선도 있는&rsquo; 탭을
                만들 수 없습니다.
              </Body>
              <Body className="leading-relaxed mb-4">
                아래 세 틀은 모두 <strong>같은 7개 탭</strong>입니다. 폭과{' '}
                <Code>full</Code> 여부만 다릅니다 — 미리보기가 iframe이라 그
                안에서 레이아웃이 실제로 다시 계산됩니다.
              </Body>

              <Body className="text-sm text-krds-gray-60 mb-2">
                넓은 화면 + <Code>full</Code> — 문제없습니다
              </Body>
              <VuePreview slug="tab-many" title="탭 7개, 넓은 화면, full" />

              <Body className="text-sm text-krds-gray-60 mt-6 mb-2">
                360px + <Code>full</Code> — 글자가 붙습니다
              </Body>
              <VuePreview
                slug="tab-many"
                title="탭 7개, 좁은 화면, full"
                width={360}
              />

              <Body className="text-sm text-krds-gray-60 mt-6 mb-2">
                360px, <Code>full</Code> 끔 — 탭 띠 안에서 가로 스크롤. 기준선은
                없습니다
              </Body>
              <VuePreview
                slug="tab-scroll"
                title="탭 7개, 좁은 화면, full 없음"
                width={360}
              />

              <div className="mt-4">
                <CodeBlock
                  language="vue"
                  code={`<!-- 기본값. KRDS 기준 조합(tab line full)이다 -->
<Tab v-model="tab" :items="items" label="구분" />

<!-- 탭이 많고 좁은 화면을 함께 볼 때 -->
<Tab v-model="tab" :items="items" label="구분" :full="false" />`}
                />
              </div>

              <Body className="leading-relaxed mt-4">
                KRDS에 모바일 분기(<Code>max-width: 767px</Code>)가 있지만{' '}
                <strong>탭에서는 화면이 달라지지 않습니다.</strong> 글자 크기를
                PC용에서 모바일용 토큰으로 바꾸는데 두 값이 같습니다 —{' '}
                <Code>heading-small</Code> 1.9rem, <Code>heading-xsmall</Code>{' '}
                1.7rem으로 PC·모바일이 동일합니다. 좁은 화면에서 달라지는 것은
                위 레이아웃뿐입니다.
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
