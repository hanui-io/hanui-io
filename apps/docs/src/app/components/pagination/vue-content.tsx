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
 * `/components/pagination`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function PaginationVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          긴 목록을 쪽으로 나눕니다. KRDS 페이지네이션도{' '}
          <strong>JS 동작이 없는 순수 마크업</strong>입니다. 이 컴포넌트는 쪽
          범위 계산, 링크/버튼 분기, 비활성 이전·다음 처리, 초점 이동을
          맡습니다.
        </Body>
        <VuePreview
          slug="pagination"
          title="Pagination 컴포넌트 미리보기"
          minHeight={100}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Pagination v-model="page" :total-pages="12" />`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="pagination" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Card variant="filled" className="mb-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                <Code>v-model</Code>이면 버튼, <Code>get-href</Code>면 링크로
                그려집니다.
              </strong>{' '}
              이 선택이 중요합니다 — 링크라야 새 탭으로 열기, 북마크, 검색엔진
              수집이 됩니다. 버튼으로는 그중 아무것도 되지 않습니다.
            </Body>
          </CardBody>
        </Card>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { ref } from 'vue';
import { Pagination } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/pagination.css';

const page = ref(1);
</script>

<template>
  <!-- 자바스크립트로 목록을 갈아끼울 때 -->
  <Pagination v-model="page" :total-pages="12" />
</template>`}
        />
        <Body className="leading-relaxed mt-3">
          <Code>siblingCount</Code>는 지금 쪽 <strong>양옆에 몇 개</strong>를
          보일지입니다(기본 2). 쪽 수가 많아도 가로 폭이 터지지 않게 합니다.
        </Body>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading
            level="h3"
            title="주소가 바뀌는 목록"
            description="getHref를 주면 각 쪽이 진짜 <a href>가 됩니다. 게시판처럼 쪽마다 주소가 따로 있는 목록에 맞습니다."
          />
          <VuePreview
            slug="pagination-link"
            title="링크형 Pagination 미리보기"
            minHeight={70}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<Pagination
  :model-value="page"
  :total-pages="20"
  :sibling-count="1"
  :get-href="(p) => \`?page=\${p}\`"
/>`}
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
                지금 쪽은 <Code>.sr-only</Code> &ldquo;현재페이지&rdquo; 글자로
                알립니다(KRDS 원본 방식).{' '}
                <strong>색과 굵기만으로는 전해지지 않습니다</strong>(WCAG
                1.4.1).
              </ListItem>
              <ListItem>
                전체를 <Code>&lt;nav&gt;</Code>로 감싸고 <Code>label</Code>로
                이름을 줍니다. 한 쪽에 목록이 둘이면 이름을 달리 주세요.
              </ListItem>
              <ListItem>
                첫 쪽·끝 쪽에서 이전·다음은 KRDS 규칙대로{' '}
                <Code>&lt;span&gt;</Code>이 됩니다 — 누를 수 없는 것에 초점이
                가지 않습니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed">
                <strong>사라진 버튼의 초점을 옮깁니다.</strong> 마지막 쪽으로
                가면 &lsquo;다음&rsquo;이 <Code>&lt;span&gt;</Code>으로 바뀌어
                사라집니다. KRDS 원본은 여기까지만 정하고 있어,{' '}
                <strong>
                  방금 그 버튼을 누른 키보드 사용자는 초점을 잃습니다
                </strong>{' '}
                — 다음 탭이 문서 맨 위로 튑니다. 남아 있는 가장 가까운 항목으로
                초점을 옮겨 그 자리를 잇습니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
