'use client';

// Vue 기준으로만 썼다. 프레임워크 분기를 없앴다 —
// 한 페이지에 두 프레임워크를 섞지 않는다(2026-11-30 결정).
//
// 아래 명령과 결과는 2026-11-30에 빈 Vite + vue-ts 프로젝트에서 실제로 돌려
// 확인했다. @hanui/vue 0.5.0, @hanui/cli 0.4.0 (둘 다 npm 게시본).

import { useState } from 'react';
import { Check, Sparkles, Zap } from 'lucide-react';

import {
  PageSection as Section,
  Heading,
  PageNavigation,
} from '@/components/content';
import {
  List,
  ListItem,
  Code,
  Body,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardBody,
  Alert,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Button,
} from '@hanui/react';

const AI_PROMPT = `HANUI Vue 컴포넌트를 설치해줘.

1. 패키지 설치: npm install @hanui/vue
2. 스타일 연결: 앱 진입점(main.ts)에서 맨 먼저
   import '@hanui/vue/styles.css';
   (Nuxt는 nuxt.config.ts의 css 배열에 추가)

주의:
- Tailwind는 쓰지 않는다. 설치하거나 설정하지 마라.
- 스타일시트 import를 빠뜨리면 아무 스타일도 적용되지 않는다.

사용법 (named export):
<script setup lang="ts">
import { Button, Input } from '@hanui/vue';
</script>

<template>
  <Input label="이름" />
  <Button variant="primary">시작하기</Button>
</template>

공식 문서: https://vue.hanui.io/docs/quick-start`;

export default function QuickStartPage() {
  const [aiCopied, setAiCopied] = useState(false);

  const handleAiCopy = async () => {
    await navigator.clipboard.writeText(AI_PROMPT);
    setAiCopied(true);
    setTimeout(() => setAiCopied(false), 2000);
  };

  return (
    <>
      <Heading
        level="h1"
        title="Quick Start"
        description="패키지 하나 설치하고 스타일시트 한 줄 불러오면 끝입니다."
      />

      <Section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-violet-600" />
              AI로 설치하기
            </CardTitle>
            <CardDescription>
              Cursor, Claude, ChatGPT 등에 아래 프롬프트를 붙여넣으세요.
            </CardDescription>
            <Button
              onClick={handleAiCopy}
              variant="secondary"
              iconLeft={
                aiCopied ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )
              }
              className="bg-gradient-to-r from-violet-500 to-purple-500 text-white border-transparent hover:from-violet-600 hover:to-purple-600 absolute top-6 right-6"
            >
              {aiCopied ? '복사됨!' : 'AI 프롬프트 복사'}
            </Button>
          </CardHeader>
          <CardBody>
            <Code variant="block" language="text" className="text-sm">
              {AI_PROMPT}
            </Code>
          </CardBody>
        </Card>
      </Section>

      <Section>
        <Heading level="h2" id="prerequisites" title="요구사항" />
        <Body className="mb-4 text-krds-gray-70">
          Vue 3.5 이상이면 됩니다. 그게 전부입니다 — <Code>@hanui/vue</Code>의
          peer dependency는 <Code>vue</Code> 하나입니다.
        </Body>
        <Alert variant="info" title="Tailwind CSS는 쓰지 않습니다">
          <Body className="text-sm">
            컴포넌트는 KRDS 원본 클래스(<Code variant="inline">.krds-btn</Code>{' '}
            등)를 조립하고, 스타일은 KRDS가 배포하는 CSS를 그대로 씁니다.
            Tailwind를 설치하거나 설정할 필요가 없습니다. 대신{' '}
            <Code variant="inline">@hanui/vue/styles.css</Code>를 반드시 한 번
            import해야 합니다 —{' '}
            <strong>빠뜨리면 스타일이 전혀 적용되지 않습니다.</strong>
          </Body>
        </Alert>
      </Section>

      <Section>
        <Heading level="h2" id="install" title="설치" />
        <Body className="mb-4 text-krds-gray-70">
          패키지 하나입니다. 컴포넌트와 KRDS 스타일시트가 함께 들어 있습니다.
        </Body>

        <Tabs defaultValue="npm" className="mt-4">
          <TabsList>
            <TabsTrigger value="npm">npm</TabsTrigger>
            <TabsTrigger value="pnpm">pnpm</TabsTrigger>
            <TabsTrigger value="yarn">yarn</TabsTrigger>
          </TabsList>
          <TabsContent value="npm">
            <Code variant="block" language="bash" showLineNumbers={false}>
              npm install @hanui/vue
            </Code>
          </TabsContent>
          <TabsContent value="pnpm">
            <Code variant="block" language="bash" showLineNumbers={false}>
              pnpm add @hanui/vue
            </Code>
          </TabsContent>
          <TabsContent value="yarn">
            <Code variant="block" language="bash" showLineNumbers={false}>
              yarn add @hanui/vue
            </Code>
          </TabsContent>
        </Tabs>
      </Section>

      <Section>
        <Heading level="h2" id="styles" title="스타일 연결" />
        <Body className="mb-4 text-krds-gray-70">
          앱 진입점에서 한 번 불러옵니다. <strong>내 CSS보다 먼저</strong>
          와야 브랜드 색상 재정의가 KRDS 기본값을 덮어씁니다.
        </Body>

        <Tabs defaultValue="vite" className="mt-4">
          <TabsList>
            <TabsTrigger value="vite">Vite + Vue</TabsTrigger>
            <TabsTrigger value="nuxt">Nuxt 3</TabsTrigger>
          </TabsList>
          <TabsContent value="vite">
            <Code variant="block" language="ts" showLineNumbers={false}>
              {`// src/main.ts
import { createApp } from 'vue';
import '@hanui/vue/styles.css';
import './style.css'; // 내 CSS는 뒤에
import App from './App.vue';

createApp(App).mount('#app');`}
            </Code>
          </TabsContent>
          <TabsContent value="nuxt">
            <Code variant="block" language="ts" showLineNumbers={false}>
              {`// nuxt.config.ts
export default defineNuxtConfig({
  css: ['@hanui/vue/styles.css'],
});`}
            </Code>
          </TabsContent>
        </Tabs>
      </Section>

      <Section>
        <Heading level="h2" id="usage" title="바로 쓰기" />
        <Body className="mb-4 text-krds-gray-70">
          추가 설치 명령은 없습니다. 27개 컴포넌트가 패키지에 모두 들어 있고,
          named export로 꺼내 씁니다.
        </Body>

        <Code variant="block" language="vue" showLineNumbers={false}>
          {`<script setup lang="ts">
import { ref } from 'vue';
import { Button, Input } from '@hanui/vue';

const name = ref('');
</script>

<template>
  <h2>환영합니다</h2>
  <Input v-model="name" label="이름" />
  <Button variant="primary">시작하기</Button>
</template>`}
        </Code>

        <Body className="mt-6 text-krds-gray-70">
          쓸 수 있는 컴포넌트는 왼쪽 메뉴에 있습니다. 메뉴에 보이는 것이 곧
          만들어진 것입니다 — 아직 없는 컴포넌트는 메뉴에서 빠져 있습니다.
        </Body>
      </Section>

      <Section>
        <Heading level="h2" id="verify" title="제대로 됐는지 확인" />
        <Card variant="filled">
          <List variant="check" className="text-krds-gray-90">
            <ListItem>
              버튼이 <strong>파란 배경의 버튼</strong>으로 보입니다. 밑줄 친
              링크처럼 보이면 스타일시트를 안 불러온 것입니다.
            </ListItem>
            <ListItem>
              개발자 도구에서 버튼에 <Code>class=&quot;krds-btn&quot;</Code>이
              붙어 있습니다. 클래스는 있는데 모양이 없으면 CSS 미연결이
              확실합니다.
            </ListItem>
            <ListItem>
              Tab 키로 입력창 → 버튼 순서로 초점이 이동하고, 초점 테두리가
              보입니다.
            </ListItem>
          </List>
        </Card>
      </Section>

      <Section>
        <Heading level="h2" id="why-package" title="왜 패키지 방식인가" />
        <Card variant="filled">
          <List variant="check" className="text-krds-gray-90">
            <ListItem>
              <strong>KRDS 원본 CSS를 그대로 씁니다.</strong> 스타일을 다시
              구현하지 않으니, 검수에서 KRDS 준수를 클래스 이름으로 바로 확인할
              수 있습니다.
            </ListItem>
            <ListItem>
              <strong>설정이 없습니다.</strong> 설치와 import 두 줄로 끝납니다.
            </ListItem>
            <ListItem>
              <strong>갱신이 버전 하나입니다.</strong> KRDS 원본이 바뀌면 패키지
              버전만 올립니다.
            </ListItem>
            <ListItem>
              <strong>스타일은 CSS 변수로 바꿉니다.</strong> KRDS 클래스를
              쓰므로 내 CSS에서 선택자로 덮거나 <Code>--krds-*</Code> 변수를
              재정의하면 됩니다.
            </ListItem>
          </List>
        </Card>
        <Body className="leading-relaxed mt-4">
          컴포넌트 코드를 직접 고쳐야 한다면 소스를 복사하는 길도 있습니다 —{' '}
          <a href="/docs/installation" className="underline">
            Installation
          </a>
          에 있습니다. 다만 스타일시트는 복사되지 않아서 그때도{' '}
          <Code>@hanui/vue</Code>가 필요합니다.
        </Body>
      </Section>

      <PageNavigation
        prev={{ title: 'Installation', href: '/docs/installation' }}
        next={{ title: 'Colors', href: '/docs/colors' }}
      />
    </>
  );
}
