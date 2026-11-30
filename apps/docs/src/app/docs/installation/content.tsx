'use client';

import { useState } from 'react';
import { Check, Sparkles, Zap } from 'lucide-react';

// Docs layout components
import {
  PageSection as Section,
  Heading,
  Subsection,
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
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Alert,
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

공식 문서: https://react.hanui.io/docs/installation`;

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

공식 문서: https://vue.hanui.io/docs/installation`;

export default function InstallationPage() {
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
        title="Installation"
        description={
          framework === 'react'
            ? 'HANUI React는 shadcn/ui처럼 소스 코드를 복사하는 방식입니다. CLI로 초기 설정하고, 필요한 컴포넌트만 가져가세요.'
            : 'HANUI Vue는 패키지 하나를 설치해 쓰는 방식입니다. KRDS 원본 CSS를 그대로 사용하므로 Tailwind 설정이 필요 없습니다.'
        }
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

      {/* 패키지 정보 */}
      <Section>
        <Heading level="h2" id="package" title="패키지" />
        <Card className="p-4">
          {framework === 'react' ? (
            <>
              <Body className="font-semibold mb-2">@hanui/cli (React)</Body>
              <Body className="text-sm text-krds-gray-60 mb-3">
                Next.js, Vite + React 등 React 기반 프로젝트용
              </Body>
              <Code variant="block" language="bash" showLineNumbers={false}>
                npm install -D @hanui/cli
              </Code>
            </>
          ) : (
            <>
              <Body className="font-semibold mb-2">@hanui/vue</Body>
              <Body className="text-sm text-krds-gray-60 mb-3">
                Nuxt, Vite + Vue 등 Vue 3 기반 프로젝트용. 컴포넌트와 KRDS
                스타일시트가 한 패키지에 들어 있습니다.
              </Body>
              <Code variant="block" language="bash" showLineNumbers={false}>
                npm install @hanui/vue
              </Code>
            </>
          )}
        </Card>
      </Section>

      {/* 요구사항 */}
      <Section>
        <Heading level="h2" id="prerequisites" title="요구사항" />

        {framework === 'react' ? (
          <>
            <div className="grid gap-4 md:grid-cols-3 mt-4">
              <Card className="p-4">
                <Body className="font-semibold mb-2">React</Body>
                <Code>18.0.0</Code> 이상
              </Card>
              <Card className="p-4">
                <Body className="font-semibold mb-2">Node.js</Body>
                <Code>18.0.0</Code> 이상
              </Card>
              <Card className="p-4">
                <Body className="font-semibold mb-2">Tailwind CSS</Body>
                <Code>v4.x</Code> (권장) 또는 <Code>v3.x</Code>
              </Card>
            </div>

            <Alert
              variant="success"
              className="mt-6"
              title="Tailwind CSS 자동 설치"
            >
              <Code>hanui init</Code> 실행 시 Tailwind CSS가 없으면{' '}
              <strong>자동으로 설치</strong>됩니다. 별도 설치 불필요!
            </Alert>
          </>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2 mt-4">
              <Card className="p-4">
                <Body className="font-semibold mb-2">Vue</Body>
                <Code>3.5.0</Code> 이상
              </Card>
              <Card className="p-4">
                <Body className="font-semibold mb-2">Tailwind CSS</Body>
                필요 없음
              </Card>
            </div>

            <Alert
              variant="info"
              className="mt-6"
              title="Vue 버전은 Tailwind CSS를 쓰지 않습니다"
            >
              <Body className="text-sm">
                Vue 컴포넌트는 KRDS 원본 클래스(<Code>.krds-btn</Code> 등)를
                조립하는 래퍼이고, 스타일은 KRDS가 배포하는 CSS를 그대로
                사용합니다. Tailwind 설치·프리셋 설정이 필요 없는 대신{' '}
                <Code>@hanui/vue/styles.css</Code>를 반드시 한 번 import해야
                합니다 — 빠뜨리면 스타일이 전혀 적용되지 않습니다.
              </Body>
            </Alert>
          </>
        )}
      </Section>

      {/* 단계별 설치 */}
      <Section>
        <Heading level="h2" id="step-by-step" title="단계별 설치" />

        {framework === 'react' ? (
          <>
            <Subsection level="h3">
              <Heading level="h3" title="Step 1. CLI 설치" />
              <Body className="mb-4 text-krds-gray-70">
                프로젝트에 CLI를 devDependency로 설치합니다:
              </Body>

              <Tabs defaultValue="npm" className="mt-4">
                <TabsList>
                  <TabsTrigger value="npm">npm</TabsTrigger>
                  <TabsTrigger value="pnpm">pnpm</TabsTrigger>
                  <TabsTrigger value="yarn">yarn</TabsTrigger>
                </TabsList>
                <TabsContent value="npm">
                  <Code variant="block" language="bash" showLineNumbers={false}>
                    npm install -D @hanui/cli
                  </Code>
                </TabsContent>
                <TabsContent value="pnpm">
                  <Code variant="block" language="bash" showLineNumbers={false}>
                    pnpm add -D @hanui/cli
                  </Code>
                </TabsContent>
                <TabsContent value="yarn">
                  <Code variant="block" language="bash" showLineNumbers={false}>
                    yarn add -D @hanui/cli
                  </Code>
                </TabsContent>
              </Tabs>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="Step 2. 프로젝트 초기화" />
              <Body className="mb-4 text-krds-gray-70">
                CLI를 실행하면 KRDS 디자인 토큰이 자동으로 설정됩니다:
              </Body>

              <Code variant="block" language="bash" showLineNumbers={false}>
                npx hanui init
              </Code>

              <Alert variant="info" className="mt-4" title="init이 하는 일">
                <List variant="check" className="mt-2 text-sm">
                  <ListItem>
                    <Code>variables.css</Code> 생성 — KRDS CSS 변수
                  </ListItem>
                  <ListItem>
                    <Code>globals.css</Code> 수정 — CSS 변수 import 추가
                  </ListItem>
                  <ListItem>
                    <Code>components/hanui</Code> 디렉토리 생성
                  </ListItem>
                </List>
              </Alert>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="Step 3. 컴포넌트 추가" />
              <Body className="mb-4 text-krds-gray-70">
                필요한 컴포넌트를 추가합니다:
              </Body>

              <Code variant="block" language="bash" showLineNumbers={false}>
                {`# 단일 컴포넌트
npx hanui add button

# 여러 컴포넌트
npx hanui add button card input

# 모든 컴포넌트 (93개)
npx hanui add all`}
              </Code>

              <Alert variant="info" className="mt-4" title="자동 의존성 설치">
                <Body className="text-sm">
                  CLI가 각 컴포넌트의 필수 패키지를{' '}
                  <strong>자동으로 설치</strong>합니다. Radix UI, lucide-react
                  등 peer dependencies를 수동 설치할 필요 없습니다.
                </Body>
              </Alert>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="Step 4. 사용하기" />
              <Code variant="block" language="tsx" showLineNumbers={false}>
                {`import { Button } from '@/components/hanui/button';
import { Card, CardBody } from '@/components/hanui/card';

export default function Page() {
  return (
    <Card>
      <CardBody>
        <h2>Welcome to HANUI</h2>
        <Button variant="primary">시작하기</Button>
      </CardBody>
    </Card>
  )
}`}
              </Code>
            </Subsection>
          </>
        ) : (
          <>
            <Subsection level="h3">
              <Heading level="h3" title="Step 1. 패키지 설치" />
              <Body className="mb-4 text-krds-gray-70">
                컴포넌트와 KRDS 스타일시트가 함께 들어 있는 패키지 하나만
                설치합니다:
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
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="Step 2. 스타일 연결" />
              <Body className="mb-4 text-krds-gray-70">
                앱 진입점에서 스타일시트를 한 번 import합니다. 프로젝트 CSS보다{' '}
                <strong>먼저</strong> 불러와야 브랜드 색상 오버라이드가
                덮어씁니다:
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
import './style.css'; // 프로젝트 CSS (있다면 뒤에)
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
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="Step 3. 사용하기" />
              <Body className="mb-4 text-krds-gray-70">
                필요한 컴포넌트를 named export로 꺼내 씁니다. 별도 추가 명령은
                없습니다:
              </Body>

              <Code variant="block" language="vue" showLineNumbers={false}>
                {`<script setup lang="ts">
import { Button, Input, Table } from '@hanui/vue';
</script>

<template>
  <h2>Welcome to HANUI</h2>
  <Input label="이름" />
  <Button variant="primary">시작하기</Button>
</template>`}
              </Code>
            </Subsection>

            <Alert variant="info" className="mt-4" title="Vue 패키지 특징">
              <List variant="check" className="mt-2 text-sm">
                <ListItem>
                  <strong>KRDS 핵심 27개 컴포넌트</strong> — React 버전(93개)에
                  있는 블록·킷은 아직 Vue로 옮기지 않았고, props도
                  프레임워크마다 다릅니다. 각 컴포넌트 문서를 확인하세요
                </ListItem>
                <ListItem>
                  <strong>KRDS 원본 CSS</strong> — 스타일을 다시 구현하지
                  않으므로 검수 시 클래스명으로 KRDS 준수를 확인할 수 있습니다
                </ListItem>
                <ListItem>
                  <strong>Composition API</strong> — TypeScript 타입 정의 포함
                </ListItem>
              </List>
            </Alert>

            <Subsection level="h3">
              <Heading level="h3" title="소스를 복사해 쓰고 싶다면" />
              <Body className="mb-4 text-krds-gray-70">
                컴포넌트 코드를 직접 고쳐야 한다면 CLI로 소스를 프로젝트에
                복사할 수 있습니다. 복사한 컴포넌트도 스타일은{' '}
                <Code>@hanui/vue</Code>의 CSS를 쓰므로, CLI가 이 패키지를 함께
                설치합니다:
              </Body>

              <Code variant="block" language="bash" showLineNumbers={false}>
                {`# CLI 설치 후 초기화
npm install -D @hanui/cli
npx hanui init -y

# 컴포넌트 복사 (@hanui/vue 도 함께 설치된다)
npx hanui add button input -f vue -y

# 전체 복사
npx hanui add all -f vue -y`}
              </Code>

              <Alert
                variant="warning"
                className="mt-4"
                title="-f vue 를 매번 붙여야 합니다"
              >
                <Body className="text-sm">
                  <Code>add</Code> 명령의 프레임워크 기본값이 <Code>react</Code>
                  라서, <Code>hanui.json</Code>에{' '}
                  <Code>&quot;framework&quot;: &quot;vue&quot;</Code>가 있어도{' '}
                  <Code>-f vue</Code>를 빠뜨리면 React 컴포넌트가 설치됩니다.
                </Body>
              </Alert>

              <Body className="mb-2 mt-6 text-krds-gray-70">
                복사된 컴포넌트는 폴더별로 들어가므로 import 경로가 패키지
                방식과 다릅니다:
              </Body>

              <Code variant="block" language="ts" showLineNumbers={false}>
                {`import Button from '@/components/hanui/Button/Button.vue';
import Input from '@/components/hanui/Input/Input.vue';`}
              </Code>
            </Subsection>
          </>
        )}
      </Section>

      {framework === 'react' && (
        <>
          {/* init이 생성하는 파일 */}
          <Section>
            <Heading level="h2" id="init-files" title="init이 생성하는 파일" />

            <Subsection level="h3">
              <Heading level="h3" title="variables.css" />
              <Body className="mb-4 text-krds-gray-70">
                KRDS 디자인 시스템의 CSS 변수가 정의되어 있습니다:
              </Body>

              <Code variant="block" language="css" showLineNumbers={false}>
                {`/* variables.css - KRDS 디자인 토큰 */
:root {
  /* Primary Colors */
  --krds-color-light-primary-50: #256ef4;
  --krds-color-light-primary-60: #0b50d0;

  /* Gray Scale */
  --krds-color-light-gray-0: #ffffff;
  --krds-color-light-gray-90: #1e2124;

  /* Semantic Colors */
  --krds-primary-base: var(--krds-color-light-primary-50);
  --krds-danger-base: var(--krds-color-light-danger-50);
}

.dark {
  /* 다크 모드 자동 지원 */
  --krds-color-light-gray-0: #000000;
  --krds-color-light-gray-90: #e6e8ea;
}`}
              </Code>
            </Subsection>

            <Subsection level="h3">
              <Heading
                level="h3"
                title={framework === 'react' ? 'globals.css' : 'main.css'}
              />
              <Body className="mb-4 text-krds-gray-70">
                기존{' '}
                <Code>
                  {framework === 'react' ? 'globals.css' : 'main.css'}
                </Code>
                에 CSS 변수 import가 추가됩니다:
              </Body>

              <Tabs defaultValue="v4" className="mt-4">
                <TabsList>
                  <TabsTrigger value="v4">Tailwind v4</TabsTrigger>
                  <TabsTrigger value="v3">Tailwind v3</TabsTrigger>
                </TabsList>
                <TabsContent value="v4">
                  <Code variant="block" language="css" showLineNumbers={false}>
                    {`/* ${framework === 'react' ? 'globals.css' : 'main.css'} - Tailwind v4 */
@import "tailwindcss";

@theme {
  /* KRDS 색상 - Tailwind v4는 실제 값이 필요합니다 (var() 참조 불가) */
  --color-krds-primary-50: #256ef4;
  --color-krds-primary-60: #0b50d0;
  --color-krds-gray-5: #f4f5f6;
  --color-krds-gray-90: #1e2124;
  /* ... 전체 색상은 init이 자동 생성합니다 */
}`}
                  </Code>
                  <Alert
                    variant="warning"
                    className="mt-4"
                    title="Tailwind v4 주의"
                  >
                    <Code>@theme</Code> 블록 내에서는 <Code>var()</Code> 참조가
                    작동하지 않습니다. 실제 HEX 값을 사용해야 합니다.{' '}
                    <Code>hanui init</Code>이 자동으로 처리합니다.
                  </Alert>
                </TabsContent>
                <TabsContent value="v3">
                  <Code variant="block" language="css" showLineNumbers={false}>
                    {`/* ${framework === 'react' ? 'globals.css' : 'main.css'} - Tailwind v3 */
@import './styles/variables.css';

@tailwind base;
@tailwind components;
@tailwind utilities;`}
                  </Code>
                </TabsContent>
              </Tabs>
            </Subsection>
          </Section>

          {/* 프레임워크별 경로 */}
          <Section>
            <Heading
              level="h2"
              id="framework-paths"
              title="프레임워크별 파일 경로"
            />

            <div className="overflow-x-auto mt-6">
              <table className="w-full border-collapse border border-krds-gray-20 text-sm">
                <thead>
                  <tr className="bg-krds-gray-5">
                    <th className="border border-krds-gray-20 px-4 py-2 text-left">
                      프레임워크
                    </th>
                    <th className="border border-krds-gray-20 px-4 py-2 text-left">
                      컴포넌트 경로
                    </th>
                    <th className="border border-krds-gray-20 px-4 py-2 text-left">
                      CSS 경로
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {framework === 'react' ? (
                    <>
                      <tr>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          Next.js (App Router + src)
                        </td>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          <Code>src/components/hanui/</Code>
                        </td>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          <Code>src/app/globals.css</Code>
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          Next.js (App Router)
                        </td>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          <Code>components/hanui/</Code>
                        </td>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          <Code>app/globals.css</Code>
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          Vite + React
                        </td>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          <Code>src/components/hanui/</Code>
                        </td>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          <Code>src/index.css</Code>
                        </td>
                      </tr>
                    </>
                  ) : (
                    <>
                      <tr>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          Nuxt 3
                        </td>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          <Code>components/hanui/</Code>
                        </td>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          <Code>assets/css/main.css</Code>
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          Vite + Vue
                        </td>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          <Code>src/components/hanui/</Code>
                        </td>
                        <td className="border border-krds-gray-20 px-4 py-2">
                          <Code>src/style.css</Code>
                        </td>
                      </tr>
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </Section>
        </>
      )}

      {/* 브랜드 커스터마이징 */}
      <Section>
        <Heading
          level="h2"
          id="customization"
          title="브랜드 색상 커스터마이징"
        />
        <Body className="mb-4 text-krds-gray-70">
          조직의 브랜드 색상을 적용하려면 CSS 변수를 오버라이드하세요:
        </Body>

        {framework === 'react' ? (
          <Code variant="block" language="css" showLineNumbers={false}>
            {`/* globals.css 하단에 추가 */
:root {
  /* Primary 색상을 조직 브랜드 컬러로 변경 */
  --krds-color-light-primary-50: #0066cc;
  --krds-color-light-primary-60: #0052a3;
}`}
          </Code>
        ) : (
          <>
            <Code variant="block" language="css" showLineNumbers={false}>
              {`/* brand.css — @hanui/vue/styles.css 다음에 import한다 */
:root {
  /* Primary 색상을 조직 브랜드 컬러로 변경 */
  --krds-color-light-primary-50: #0066cc;
  --krds-color-light-primary-60: #0052a3;
}`}
            </Code>

            <Alert
              variant="warning"
              className="mt-4"
              title="import 순서가 중요합니다"
            >
              <Body className="text-sm">
                두 선언이 모두 <Code>:root</Code>이므로 나중에 불러온 쪽이
                이깁니다. 브랜드 CSS를 <Code>@hanui/vue/styles.css</Code>보다
                먼저 import하면 KRDS 기본값에 덮여 적용되지 않습니다. KRDS의
                컴포넌트 토큰(예: <Code>--krds-button--color-primary-fill</Code>
                )이 이 변수를 참조하므로, 색상 변수만 바꾸면 컴포넌트까지
                따라옵니다.
              </Body>
            </Alert>
          </>
        )}
      </Section>

      {/* 문제 해결 */}
      <Section>
        <Heading level="h2" id="troubleshooting" title="문제 해결" />

        {framework === 'react' ? (
          <>
            <Subsection level="h3">
              <Heading level="h3" title="KRDS 색상 클래스가 적용되지 않음" />
              <List className="mt-4">
                <ListItem>
                  <Code>npx hanui init</Code>을 실행했는지 확인
                </ListItem>
                <ListItem>
                  v3: <Code>tailwind.config.ts</Code>에 <Code>hanUIPreset</Code>
                  이 추가되어 있는지 확인
                </ListItem>
                <ListItem>개발 서버를 재시작</ListItem>
              </List>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="컴포넌트 import 에러" />
              <Body className="mb-4 text-krds-gray-70">
                <Code>@/components/hanui</Code> 경로를 인식하지 못하는 경우:
              </Body>

              <Code
                variant="block"
                language="json"
                className="mt-4"
                showLineNumbers={false}
              >
                {`// tsconfig.json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}`}
              </Code>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="Peer dependencies 에러 (수동 설치)" />
              <Body className="mb-4 text-krds-gray-70">
                CLI가 자동 설치에 실패한 경우, 수동으로 설치할 수 있습니다:
              </Body>

              <Code variant="block" language="bash" showLineNumbers={false}>
                {`# React - 필수 패키지
pnpm add @radix-ui/react-slot lucide-react tailwindcss

# 특정 컴포넌트 사용 시 (예시)
pnpm add @radix-ui/react-dialog  # Modal
pnpm add @radix-ui/react-dropdown-menu  # DropdownMenu
pnpm add @tanstack/react-table  # DataTable
pnpm add swiper  # Carousel`}
              </Code>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="다크 모드가 작동하지 않음" />
              <Code variant="block" language="html" showLineNumbers={false}>
                {`<!-- html 태그에 dark 클래스 추가 -->
<html class="dark">
  ...
</html>`}
              </Code>
            </Subsection>
          </>
        ) : (
          <>
            <Subsection level="h3">
              <Heading level="h3" title="스타일이 전혀 적용되지 않음" />
              <Body className="mb-4 text-krds-gray-70">
                버튼이 링크처럼 보이거나 레이아웃이 무너져 보이면 거의 항상
                스타일시트를 불러오지 않은 경우입니다:
              </Body>
              <List className="mt-4">
                <ListItem>
                  진입점에 <Code>import &apos;@hanui/vue/styles.css&apos;</Code>
                  가 있는지 확인 (Nuxt는 <Code>nuxt.config.ts</Code>의{' '}
                  <Code>css</Code> 배열)
                </ListItem>
                <ListItem>
                  개발자 도구에서 요소에 <Code>.krds-btn</Code> 같은 클래스는
                  붙어 있는데 스타일만 없으면 CSS 미연결이 확실합니다
                </ListItem>
                <ListItem>개발 서버를 재시작</ListItem>
              </List>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="브랜드 색상이 안 바뀜" />
              <Body className="mb-4 text-krds-gray-70">
                브랜드 CSS를 <Code>@hanui/vue/styles.css</Code>보다{' '}
                <strong>나중에</strong> import했는지 확인하세요. 둘 다{' '}
                <Code>:root</Code> 선언이라 순서가 승패를 가릅니다.
              </Body>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="Tailwind 클래스를 넣었는데 안 먹음" />
              <Body className="mb-4 text-krds-gray-70">
                Vue 버전은 Tailwind를 쓰지 않습니다. 프로젝트에서 Tailwind를
                따로 쓰고 싶다면 직접 설치·설정해야 하며, HANUI 컴포넌트는 그와
                무관하게 KRDS 클래스로 동작합니다.
              </Body>
            </Subsection>

            <Subsection level="h3">
              <Heading level="h3" title="다크 모드" />
              <Body className="mb-4 text-krds-gray-70">
                KRDS 스타일시트가 <Code>prefers-color-scheme: dark</Code>로 처리
                하므로 운영체제 설정에 따라 자동 적용됩니다. 클래스를 붙이거나
                설정할 것이 없고, 반대로 <Code>.dark</Code> 클래스로 강제
                전환하는 방식은 지원하지 않습니다.
              </Body>
            </Subsection>
          </>
        )}
      </Section>

      {/* Next Steps */}
      <PageNavigation
        prev={{ title: 'Introduction', href: '/docs/introduction' }}
        next={{ title: 'Quick Start', href: '/docs/quick-start' }}
      />
    </>
  );
}
