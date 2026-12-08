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
 * `/components/structured-list`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 컴포넌트 이름은 `CardList`, KRDS 이름은 `structured_list`다 — 슬러그는 KRDS를 따른다.
 * 규격은 docs/component-doc-page.md.
 */
export function StructuredListVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          공고·사업·자료처럼 <strong>같은 틀의 글이 여럿</strong> 있을 때 쓰는
          카드 목록입니다. 컴포넌트 이름은 <Code>CardList</Code>이고 KRDS 이름은{' '}
          <Code>structured_list</Code>입니다.
        </Body>
        <VuePreview
          slug="structured-list"
          title="CardList 컴포넌트 미리보기"
          minHeight={560}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<CardList :items="items" label="진행 중인 사업" />`}
          />
        </div>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="structured-list" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <Body className="leading-relaxed mb-3">
          넘기는 것은 <Code>items</Code> 하나입니다. 3열 → 2열 → 1열로 접히는
          것은 <strong>KRDS CSS가 합니다</strong> — 화면 폭을 재서 열 수를
          계산하지 않습니다.
        </Body>
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { CardList, type CardListItem } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/structured-list.css';

const items: CardListItem[] = [
  {
    title: '2026년 청년 주택 임차보증금 이자지원 신청',
    href: '/notice/1204',
    thumbSrc: '/images/notice-1204.jpg',
    badge: '모집',
    badgeColor: 'primary',
    text: '만 19~39세 무주택 청년에게 임차보증금 대출 이자를 지원합니다.',
    meta: [{ key: '접수 기간', value: '2026-12-01 ~ 2026-12-26' }],
    tags: ['청년', '주거'],
  },
];
</script>

<template>
  <CardList :items="items" label="진행 중인 사업" />
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                같은 글이 목록에 두 번 나오면 <Code>key</Code>를 직접 줍니다.
              </strong>{' '}
              기본 키는 <Code>href</Code>인데, 상단고정 글은 맨 위와 원래 자리에
              모두 나와 주소가 겹칩니다.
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
            title="한 줄에 한 장"
            description='variant="full"은 설명이 긴 목록에 씁니다.'
          />
          <VuePreview
            slug="structured-list-full"
            title="한 줄 카드 목록 미리보기"
            minHeight={620}
          />
          <div className="mt-4">
            <CodeBlock
              language="vue"
              code={`<CardList :items="items" variant="full" thumb-ratio="16 / 5" label="공지사항" />`}
            />
          </div>
          <Body className="leading-relaxed mt-3">
            격자(<Code>card</Code>)는 설명을 3줄에서 자르는데,{' '}
            <strong>자르는 자리가 열 수에 따라 달라집니다</strong> — 같은 글이
            화면 크기마다 다르게 보입니다. 공고문처럼 앞부분을 읽혀야 하는
            목록은 <Code>full</Code>입니다.
          </Body>
        </Subsection>

        <Subsection level="h3">
          <Heading
            level="h3"
            title="썸네일 자리"
            description="사진이 없어도 자리는 남습니다 — 카드 높이를 맞추기 위해서입니다."
          />
          <Body className="leading-relaxed mb-3">
            <Code>thumbSrc</Code>를 비우면 같은 비율의 빈 칸이 들어갑니다.
            덕분에 사진 있는 카드와 없는 카드를 섞어도 높이가 들쭉날쭉해지지
            않습니다. <strong>없애는 설정은 없습니다</strong> — 사진을 아예 안
            쓰는 목록이라면 <Code>thumbRatio</Code>를 낮춰 빈 칸을 얇게
            남깁니다.
          </Body>
          <CodeBlock
            language="vue"
            code={`<!-- 사진 없는 공지 목록 — 빈 썸네일을 얇게 -->
<CardList :items="items" thumb-ratio="16 / 3" />`}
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
                <strong>카드 하나에 링크 하나입니다.</strong>{' '}
                제목·설명·부가정보· 썸네일이 모두 한 <Code>&lt;a&gt;</Code> 안에
                들어가고 그 링크의 이름은 제목입니다. 카드 안에 또 다른 링크나
                버튼을 두지 않습니다 — 링크 안의 링크는 만들 수 없고, 옆에 두면
                목록을 훑을 때 초점이 두 배로 늘어납니다.
              </ListItem>
              <ListItem>
                썸네일은 <Code>alt=&quot;&quot;</Code>로 둡니다. 링크 이름을
                제목이 맡으므로, 설명을 넣으면 같은 내용이 두 번 읽힙니다.
              </ListItem>
              <ListItem>
                <Code>external</Code>을 주면{' '}
                <Code>target=&quot;_blank&quot;</Code>과 함께{' '}
                <Code>title=&quot;새 창 열기&quot;</Code>·<Code>rel</Code>이
                붙습니다. 새 창이 열린다는 것을 미리 알립니다.
              </ListItem>
              <ListItem>
                한 화면에 목록이 둘 이상이면 <Code>label</Code>로 이름을 줍니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed mb-3">
                <strong>썸네일 영역을 더했습니다.</strong> KRDS 원본 구조화
                목록에는 사진 자리가 없습니다. <Code>hanui-card-thumb</Code>으로
                보태고 비율을 <Code>thumbRatio</Code>로 조절하게 했습니다(
                <Code>_hanui-additions.scss</Code>).
              </Body>
              <Body className="leading-relaxed">
                스타일 꾸러미에 <Code>badge</Code>가 함께 들어갑니다 — 카드
                머리에 분류 뱃지를 그리기 때문입니다. 2026-12-07까지는 빠져 있어{' '}
                <strong>뱃지가 맨 글자로 나왔습니다.</strong> 빌드도 타입도
                검사도 전부 통과했고, 미리보기를 띄우고서야 드러났습니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
