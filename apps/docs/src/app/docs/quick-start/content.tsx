'use client';

import { useState } from 'react';
import { Check, Sparkles, Zap } from 'lucide-react';

// Docs layout components
import {
  PageSection as Section,
  Heading,
  PageNavigation,
} from '@/components/content';

// UI components - from @hanui/react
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

import { useFramework } from '@/components/FrameworkTabs';

const AI_PROMPT_REACT = `HANUI 라이브러리를 설치하고 모든 컴포넌트를 추가해줘.

1. CLI 설치: npm install -D @hanui/cli
2. 초기화: npx hanui init -y
3. 모든 컴포넌트 설치: npx hanui add all -y

설치 후 사용법:
import { Button } from '@/components/hanui/button';
import { Card } from '@/components/hanui/card';

공식 문서: https://react.hanui.io/docs/quick-start`;

const AI_PROMPT_VUE = `HANUI Vue 컴포넌트를 설치해줘.

1. 패키지 설치: npm install @hanui/vue
2. 스타일 연결: 앱 진입점(main.ts)에서 import '@hanui/vue/styles.css';

설치 후 사용법:
<script setup lang="ts">
import { Button, Input } from '@hanui/vue';
</script>

<template>
  <Button variant="primary">시작하기</Button>
  <Input label="이름" />
</template>

공식 문서: https://vue.hanui.io/docs/quick-start`;

export default function QuickStartPage() {
  const [aiCopied, setAiCopied] = useState(false);
  const { framework } = useFramework();

  const currentPrompt = framework === 'vue' ? AI_PROMPT_VUE : AI_PROMPT_REACT;

  const handleAiCopy = async () => {
    await navigator.clipboard.writeText(currentPrompt);
    setAiCopied(true);
    setTimeout(() => setAiCopied(false), 2000);
  };

  return (
    <>
      <Heading
        level="h1"
        title="Quick Start"
        description="HANUI를 가장 빠르게 시작하는 방법. 1분이면 충분합니다!"
      />

      {/* AI로 설치하기 - 맨 위 */}
      <Section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-violet-600" />
              AI로 설치하기
            </CardTitle>
            <CardDescription>
              Cursor, Claude, ChatGPT 등 AI에게 아래 프롬프트를 붙여넣으세요.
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
              {currentPrompt}
            </Code>
          </CardBody>
        </Card>
      </Section>

      {/* 사전 요구사항 */}
      <Section>
        <Heading level="h2" id="prerequisites" title="사전 요구사항" />

        {framework === 'react' ? (
          <>
            <Body className="mb-4 text-krds-gray-70">
              React 버전은 Tailwind CSS 기반입니다.
            </Body>

            <Alert variant="success" title="Tailwind CSS 자동 설치">
              <Code variant="inline">hanui init</Code> 실행 시 Tailwind CSS가
              없으면 <strong>자동으로 설치</strong>됩니다. 별도 설치 불필요!
            </Alert>
          </>
        ) : (
          <>
            <Body className="mb-4 text-krds-gray-70">
              Vue 3.5 이상이면 됩니다. 추가 설정은 없습니다.
            </Body>

            <Alert
              variant="info"
              title="Vue 버전은 Tailwind CSS를 쓰지 않습니다"
            >
              <Body className="text-sm">
                Vue 컴포넌트는 KRDS 원본 클래스(
                <Code variant="inline">.krds-btn</Code> 등)를 조립하는 래퍼이고,
                스타일은 KRDS가 배포하는 CSS를 그대로 사용합니다. Tailwind를
                설치하거나 설정할 필요가 없습니다. 대신{' '}
                <Code variant="inline">@hanui/vue/styles.css</Code>를 반드시 한
                번 import해야 합니다 — 빠뜨리면 스타일이 전혀 적용되지 않습니다.
              </Body>
            </Alert>
          </>
        )}
      </Section>

      {/* 한번에 설치 */}
      <Section>
        <Heading level="h2" id="one-liner" title="한번에 설치" />

        {framework === 'react' ? (
          <>
            <Body className="mb-4 text-krds-gray-70">
              CLI 설치, 초기화, 기본 컴포넌트 추가를 한 줄로 실행합니다:
            </Body>

            <Tabs defaultValue="npm" className="mt-4">
              <TabsList>
                <TabsTrigger value="npm">npm</TabsTrigger>
                <TabsTrigger value="pnpm">pnpm</TabsTrigger>
                <TabsTrigger value="yarn">yarn</TabsTrigger>
              </TabsList>
              <TabsContent value="npm">
                <Code variant="block" language="bash" showLineNumbers={false}>
                  npm install -D @hanui/cli && npx hanui init -y && npx hanui
                  add button card input -y
                </Code>
              </TabsContent>
              <TabsContent value="pnpm">
                <Code variant="block" language="bash" showLineNumbers={false}>
                  pnpm add -D @hanui/cli && pnpm hanui init -y && pnpm hanui add
                  button card input -y
                </Code>
              </TabsContent>
              <TabsContent value="yarn">
                <Code variant="block" language="bash" showLineNumbers={false}>
                  yarn add -D @hanui/cli && yarn hanui init -y && yarn hanui add
                  button card input -y
                </Code>
              </TabsContent>
            </Tabs>
          </>
        ) : (
          <>
            <Body className="mb-4 text-krds-gray-70">
              패키지 하나만 설치하면 됩니다:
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

            <Body className="mb-2 mt-6 text-krds-gray-70">
              그다음 앱 진입점에서 스타일을 한 번 import합니다:
            </Body>

            <Code variant="block" language="ts" showLineNumbers={false}>
              {`// src/main.ts
import { createApp } from 'vue';
import '@hanui/vue/styles.css';
import App from './App.vue';

createApp(App).mount('#app');`}
            </Code>
          </>
        )}
      </Section>

      {/* 모든 컴포넌트 설치 */}
      <Section>
        <Heading level="h2" id="install-all" title="모든 컴포넌트 설치" />

        {framework === 'react' ? (
          <>
            <Body className="mb-4 text-krds-gray-70">
              93개 컴포넌트·블록을 한번에 설치합니다. 의존성도 자동으로
              처리됩니다:
            </Body>

            <Tabs defaultValue="npm" className="mt-4">
              <TabsList>
                <TabsTrigger value="npm">npm</TabsTrigger>
                <TabsTrigger value="pnpm">pnpm</TabsTrigger>
                <TabsTrigger value="yarn">yarn</TabsTrigger>
              </TabsList>
              <TabsContent value="npm">
                <Code variant="block" language="bash" showLineNumbers={false}>
                  npx hanui add all -y
                </Code>
              </TabsContent>
              <TabsContent value="pnpm">
                <Code variant="block" language="bash" showLineNumbers={false}>
                  pnpm hanui add all -y
                </Code>
              </TabsContent>
              <TabsContent value="yarn">
                <Code variant="block" language="bash" showLineNumbers={false}>
                  yarn hanui add all -y
                </Code>
              </TabsContent>
            </Tabs>

            <Alert variant="success" className="mt-4" title="추천">
              처음 시작하신다면 <Code>hanui add all</Code>로 모든 컴포넌트를
              설치하세요. 필요 없는 컴포넌트는 나중에 삭제하면 됩니다.
            </Alert>
          </>
        ) : (
          <>
            <Body className="mb-4 text-krds-gray-70">
              별도 설치 과정이 없습니다.{' '}
              <Code variant="inline">@hanui/vue</Code> 패키지에 현재 27개
              컴포넌트가 모두 들어 있고, named export로 바로 꺼내 쓰면 됩니다:
            </Body>

            <Code variant="block" language="ts" showLineNumbers={false}>
              {`import { Button, Input, Table, Modal, Pagination } from '@hanui/vue';`}
            </Code>

            <Alert
              variant="info"
              className="mt-4"
              title="React와 범위가 다릅니다"
            >
              <Body className="text-sm">
                Vue는 현재 KRDS 핵심 27개 컴포넌트를 제공합니다. React
                버전(93개)에 있는 블록과 킷은 아직 Vue로 옮기지 않았습니다. 제공
                목록은 왼쪽 메뉴에서 확인하세요.
              </Body>
            </Alert>
          </>
        )}
      </Section>

      {/* 바로 사용하기 */}
      <Section>
        <Heading level="h2" id="usage" title="바로 사용하기" />
        <Body className="mb-4 text-krds-gray-70">
          설치가 완료되면 바로 컴포넌트를 import하여 사용할 수 있습니다:
        </Body>

        {framework === 'react' ? (
          <Code variant="block" language="tsx" showLineNumbers={false}>
            {`import { Button } from '@/components/hanui/button';
import { Card } from '@/components/hanui/card';

export default function Page() {
  return (
    <Card>
      <h2>환영합니다!</h2>
      <Button variant="primary">시작하기</Button>
    </Card>
  )
}`}
          </Code>
        ) : (
          <Code variant="block" language="vue" showLineNumbers={false}>
            {`<script setup lang="ts">
import { Button, Input } from '@hanui/vue';
</script>

<template>
  <h2>환영합니다!</h2>
  <Input label="이름" />
  <Button variant="primary">시작하기</Button>
</template>`}
          </Code>
        )}
      </Section>

      {/* 왜 이 방식인가요? */}
      <Section>
        <Heading
          level="h2"
          id="why-copy"
          title={
            framework === 'react'
              ? '왜 소스 코드 복사 방식인가요?'
              : '왜 패키지 방식인가요?'
          }
        />
        {framework === 'vue' ? (
          <Card variant="filled">
            <List variant="check" className="text-krds-gray-90">
              <ListItem>
                <strong>KRDS 원본 CSS 사용:</strong> 스타일을 다시 구현하지 않고
                KRDS가 배포하는 CSS를 그대로 쓰므로, 검수 시 KRDS 준수를
                클래스명으로 바로 확인할 수 있습니다
              </ListItem>
              <ListItem>
                <strong>설정 없음:</strong> Tailwind 설치·프리셋·토큰 설정이
                필요 없고, 패키지 설치와 스타일 import 두 줄로 끝납니다
              </ListItem>
              <ListItem>
                <strong>업데이트 간단:</strong> KRDS 원본이 갱신되면 패키지
                버전만 올리면 됩니다
              </ListItem>
              <ListItem>
                <strong>커스터마이즈:</strong> KRDS 클래스를 쓰므로 프로젝트
                CSS에서 선택자로 덮어쓸 수 있습니다
              </ListItem>
            </List>
          </Card>
        ) : (
          <Card variant="filled">
            <List variant="check" className="text-krds-gray-90">
              <ListItem>
                <strong>완전한 소유권:</strong> 컴포넌트 코드가 프로젝트 안에
                있어 자유롭게 수정 가능
              </ListItem>
              <ListItem>
                <strong>버전 의존성 없음:</strong> 패키지 업데이트로 인한
                Breaking Change 걱정 불필요
              </ListItem>
              <ListItem>
                <strong>번들 최적화:</strong> 사용하는 컴포넌트만 포함되어 번들
                크기 최소화
              </ListItem>
              <ListItem>
                <strong>프로젝트 맞춤:</strong> 디자인 시스템에 맞게 자유롭게
                변경
              </ListItem>
            </List>
          </Card>
        )}
      </Section>

      {/* Page Navigation */}
      <PageNavigation
        prev={{ title: 'Installation', href: '/docs/installation' }}
      />
    </>
  );
}
