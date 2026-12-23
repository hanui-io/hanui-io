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
 * `/components/tag`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function TagVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          선택한 조건을 늘어놓고 하나씩 지우는 자리(검색 필터, 관심 분야)와
          분류를 링크로 거는 자리에 씁니다. KRDS에는{' '}
          <strong>태그를 지우는 자바스크립트가 없어</strong> 지우는 동작, 지운
          뒤 초점, 지웠다는 알림을 모두 이 컴포넌트가 냅니다.
        </Body>
        <VuePreview slug="tag" title="Tag 컴포넌트 미리보기" minHeight={180} />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Tag :items="items" deletable @delete="onDelete" />`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="tag" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          <Code>delete</Code>는{' '}
          <strong>알림일 뿐 목록을 줄이지 않습니다</strong>. 지우는 것은 쓰는
          쪽이 합니다 — 지우기 전에 확인을 받거나 서버에 알려야 하는 경우가 있기
          때문입니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { ref } from 'vue';
import { Tag, type TagItem } from '@hanui/vue';

const items = ref<TagItem[]>([
  { label: '서울', value: 'seoul' },
  { label: '경기', value: 'gyeonggi' },
]);

const onDelete = (item: TagItem, index: number) => {
  items.value.splice(index, 1);
};
</script>

<template>
  <Tag :items="items" deletable label="선택한 지역" @delete="onDelete" />
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>목록은 그 자리에서 줄이세요.</strong> 지운 뒤 초점을 다음
              태그로 옮기는데, 목록이 나중에 줄면 초점을 옮긴{' '}
              <strong>다음에</strong> 버튼이 사라져 <Code>body</Code>로
              떨어집니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading level="h3" title="크기와 링크 태그" />
          <Body className="leading-relaxed mb-3">
            크기는 <Code>small</Code>·<Code>medium</Code>(기본)·
            <Code>large</Code>입니다. <Code>href</Code>를 주면 링크 태그가 되고{' '}
            <strong>삭제 버튼이 붙지 않습니다</strong> — 링크와 버튼을 한 태그에
            같이 두면 어느 쪽이 눌리는지 알기 어렵습니다.
          </Body>
          <VuePreview
            slug="tag-variants"
            title="Tag 크기·링크 미리보기"
            minHeight={260}
          />
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="버튼 이름 바꾸기" />
          <Body className="leading-relaxed mb-3">
            기본은 <Code>서울 삭제</Code>입니다. 문맥에 맞게 바꿀 수 있습니다.
          </Body>
          <CodeBlock
            language="vue"
            code={`<Tag
  :items="items"
  deletable
  :delete-label="(item) => \`\${item.label} 조건 빼기\`"
  :deleted-message="(item) => \`\${item.label} 조건을 뺐습니다.\`"
/>`}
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
                삭제 버튼 이름에 <strong>태그 이름이 들어갑니다</strong> —{' '}
                <Code>서울 삭제</Code>.
              </ListItem>
              <ListItem>
                지우면 초점이 <strong>다음 태그</strong>로, 마지막이었으면 이전
                태그로 갑니다. 다 지우면 묶음 자체로 갑니다.
              </ListItem>
              <ListItem>
                지웠다는 사실을 <Code>role=&quot;status&quot;</Code>로 알립니다.
              </ListItem>
              <ListItem>
                삭제 버튼을 누를 수 있는 영역이 <strong>24×24px</strong>입니다.
                아이콘 크기는 그대로입니다.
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
                    삭제 버튼 이름이 전부 &lsquo;삭제&rsquo;였습니다.
                  </strong>{' '}
                  원본 예제에서 태그 일곱 개의 버튼 이름을 읽어 보면 전부 같은
                  글자였습니다. 화면낭독기로 옮겨 다니면 &ldquo;삭제 버튼, 삭제
                  버튼&rdquo;만 들려{' '}
                  <strong>어느 태그를 지우는지 알 수 없습니다</strong>.
                </ListItem>
                <ListItem>
                  <strong>지운 뒤 초점이 사라졌습니다.</strong> 누른 버튼이
                  사라지므로 초점이 <Code>body</Code>로 떨어지고, 키보드
                  사용자는 처음부터 Tab을 다시 눌러야 했습니다.
                </ListItem>
                <ListItem>
                  <strong>지웠다는 사실이 전달되지 않았습니다.</strong>{' '}
                  화면에서는 사라지지만 화면낭독기는 아무 말도 하지 않습니다.
                </ListItem>
                <ListItem>
                  <strong>누를 수 있는 영역이 16×16px이었습니다</strong>(세 크기
                  모두). 이웃 버튼과 중심 간 거리가 63~81px이라{' '}
                  <strong>
                    WCAG 2.5.8의 간격 예외로 기준 자체는 통과합니다
                  </strong>
                  . 다만 16px은 작아 모바일에서 빗나가기 쉬워, 모양은 그대로
                  두고 영역만 24×24로 넓혔습니다.
                </ListItem>
              </List>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
