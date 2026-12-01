'use client';

// Vue 기준으로만 썼다. 프레임워크 분기를 없앴다 —
// 한 페이지에 두 프레임워크를 섞지 않는다(2026-11-30 결정).
//
// React 전용이던 두 절(`init이 생성하는 파일`, `프레임워크별 파일 경로`)은
// 지웠다. variables.css·tailwind.config·hanUIPreset은 Vue 설치에 없다.
//
// 아래 명령과 결과는 2026-11-30에 빈 Vite + vue-ts 프로젝트에서 실제로 돌려
// 확인했다. @hanui/vue 0.5.0, @hanui/cli 0.4.1.
// - `hanui init -y` → hanui.json에 framework: "vue", tsconfig의 include 보존
// - `hanui add button input -y`(플래그 없이) → Button/Button.vue 등 + deps에 @hanui/vue
// - `npm run build` → exit 0
// 0.4.0에서는 위 둘이 모두 깨져 있었다(결함 기록: docs/worklog/2026-11.md).
// 다크 모드 절은 삭제했다 — KRDS에 다크 모드가 없다(light/high-contrast).

import { useState } from 'react';
import { Check, Sparkles, Zap } from 'lucide-react';

import {
  PageSection as Section,
  Heading,
  Subsection,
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
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Alert,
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

공식 문서: https://vue.hanui.io/docs/installation`;

export default function InstallationPage() {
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
        title="Installation"
        description="패키지 하나를 설치해 쓰는 방식입니다. KRDS 원본 CSS를 그대로 쓰므로 Tailwind 설정이 없습니다."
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
        <Heading level="h2" id="package" title="패키지" />
        <Card className="p-4">
          <Body className="font-semibold mb-2">@hanui/vue</Body>
          <Body className="text-sm text-krds-gray-60 mb-3">
            Nuxt, Vite + Vue 등 Vue 3 프로젝트용. 컴포넌트와 KRDS 스타일시트가
            한 패키지에 들어 있습니다.
          </Body>
          <Code variant="block" language="bash" showLineNumbers={false}>
            npm install @hanui/vue
          </Code>
        </Card>
      </Section>

      <Section>
        <Heading level="h2" id="prerequisites" title="요구사항" />
        <div className="grid gap-4 md:grid-cols-2 mt-4">
          <Card className="p-4">
            <Body className="font-semibold mb-2">Vue</Body>
            <Code>3.5.0</Code> 이상 — 유일한 peer dependency
          </Card>
          <Card className="p-4">
            <Body className="font-semibold mb-2">Tailwind CSS</Body>
            필요 없음
          </Card>
        </div>

        <Alert
          variant="info"
          className="mt-6"
          title="Tailwind CSS를 쓰지 않습니다"
        >
          <Body className="text-sm">
            컴포넌트는 KRDS 원본 클래스(<Code>.krds-btn</Code> 등)를 조립하고,
            스타일은 KRDS가 배포하는 CSS를 그대로 씁니다. Tailwind 설치·프리셋
            설정이 필요 없는 대신 <Code>@hanui/vue/styles.css</Code>를 반드시 한
            번 import해야 합니다 — 빠뜨리면 스타일이 전혀 적용되지 않습니다.
          </Body>
        </Alert>
      </Section>

      <Section>
        <Heading level="h2" id="step-by-step" title="단계별 설치" />

        <Subsection level="h3">
          <Heading level="h3" title="Step 1. 패키지 설치" />
          <Body className="mb-4 text-krds-gray-70">
            컴포넌트와 KRDS 스타일시트가 함께 들어 있는 패키지 하나만
            설치합니다.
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
            앱 진입점에서 스타일시트를 한 번 import합니다. 내 CSS보다{' '}
            <strong>먼저</strong> 와야 브랜드 색상 재정의가 덮어씁니다.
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
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="Step 3. 사용하기" />
          <Body className="mb-4 text-krds-gray-70">
            필요한 컴포넌트를 named export로 꺼내 씁니다. 추가 설치 명령은
            없습니다.
          </Body>

          <Code variant="block" language="vue" showLineNumbers={false}>
            {`<script setup lang="ts">
import { ref } from 'vue';
import { Button, Input, Table } from '@hanui/vue';

const name = ref('');
</script>

<template>
  <h2>환영합니다</h2>
  <Input v-model="name" label="이름" />
  <Button variant="primary">시작하기</Button>
</template>`}
          </Code>
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="쓰는 컴포넌트의 CSS만 받기" />
          <Body className="mb-4 text-krds-gray-70">
            <Code>styles.css</Code>는 KRDS 전체입니다. 쓰는 것만 받으려면{' '}
            <Code>base.css</Code>(토큰·reset·아이콘 — 항상 필요)와 컴포넌트별
            CSS를 골라 import합니다.
          </Body>

          <Code variant="block" language="ts" showLineNumbers={false}>
            {`// src/main.ts
import { createApp } from 'vue';

import '@hanui/vue/styles/base.css';      // 항상 필요
import '@hanui/vue/styles/button.css';
import '@hanui/vue/styles/input.css';
import '@hanui/vue/styles/table.css';

import App from './App.vue';
createApp(App).mount('#app');`}
          </Code>

          <Body className="mt-4 text-krds-gray-70">
            파일 이름은 왼쪽 메뉴의 컴포넌트 주소와 같습니다 — Drop Menu는{' '}
            <Code>drop-menu.css</Code>입니다. 각 파일은 자기완결적이라, 안에
            다른 KRDS 컴포넌트를 그리는 것(예: FileUpload의 버튼)은 이미 들어
            있습니다.
          </Body>

          <Alert
            variant="warning"
            className="mt-4"
            title="빠뜨리면 스타일만 조용히 빠집니다"
          >
            <Body className="text-sm">
              import을 빼먹어도 빌드는 통과하고 그 컴포넌트만 모양이 깨집니다.
              컴포넌트를 추가할 때 CSS도 같이 추가하세요. 헷갈리면{' '}
              <Code>styles.css</Code> 하나로 두는 쪽이 안전합니다 — 용량을
              줄이는 건 나중에 해도 됩니다.
            </Body>
          </Alert>

          <Body className="mt-4 text-krds-gray-70">
            실측 — 컴포넌트 17개를 쓰는 화면에서 전체 묶음 gzip 97.1 kB → 쪼갠
            쪽 gzip 62.0 kB. 쓰는 컴포넌트가 적을수록 더 줄어듭니다. 두 방식의
            화면이 같은지는 같은 화면을 둘로 띄워 계산된 스타일을 요소마다
            대조해 확인했습니다(차이 0).
          </Body>
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="어느 KRDS 파일의 규칙인지 보기" />
          <Body className="mb-4 text-krds-gray-70">
            CSS와 함께 소스맵을 싣습니다. Vite 설정에 한 줄을 켜면 개발자 도구가{' '}
            <Code>_button.scss:55</Code>처럼 <strong>KRDS 원본 위치</strong>를
            가리킵니다. 기본값이 꺼짐이라 그냥 두면 소스맵이 떨어져 나가고 번들
            파일 한 줄(<Code>index-abc123.css:1</Code>)만 보입니다.
          </Body>

          <Code variant="block" language="ts" showLineNumbers={false}>
            {`// vite.config.ts
export default defineConfig({
  css: { devSourcemap: true },
});`}
          </Code>

          <Body className="mt-4 text-krds-gray-70">
            <strong>개발 서버에서만 됩니다.</strong> 프로덕션 빌드는 Vite가
            번들한 CSS의 소스맵을 내보내지 않아 <Code>build.sourcemap</Code>을
            켜도 소용없습니다. CSS를 <Code>&lt;link&gt;</Code>로 직접 부르는
            경우에도 동작합니다.
          </Body>
        </Subsection>

        <Alert variant="info" className="mt-4" title="패키지에 들어 있는 것">
          <List variant="check" className="mt-2 text-sm">
            <ListItem>
              <strong>KRDS 컴포넌트 27개</strong> — KRDS 공식 55종 중 27종. 제공
              목록은 왼쪽 메뉴에 있고, 메뉴에 보이는 것이 곧 만들어진 것입니다
            </ListItem>
            <ListItem>
              <strong>KRDS 원본 스타일시트</strong> — 전체 묶음 하나와{' '}
              <strong>컴포넌트별 CSS</strong>를 함께 싣습니다. 쓰는 것만 골라
              받을 수 있습니다(아래 참고)
            </ListItem>
            <ListItem>
              <strong>TypeScript 타입 정의</strong> — Composition API 기준
            </ListItem>
          </List>
        </Alert>
      </Section>

      <Section>
        <Heading
          level="h2"
          id="copy-install"
          title="소스를 복사해 쓰고 싶다면"
        />
        <Body className="mb-4 text-krds-gray-70">
          컴포넌트 코드를 직접 고쳐야 한다면 CLI로 소스를 프로젝트에 복사할 수
          있습니다. <strong>스타일시트는 복사되지 않습니다</strong> — 1MB 단일
          파일이라 쪼갤 수 없어서, CLI가 <Code>@hanui/vue</Code>를 의존성에 함께
          넣어 CSS를 받습니다.
        </Body>

        <Code variant="block" language="bash" showLineNumbers={false}>
          {`# CLI 설치 후 초기화 — Vue 프로젝트를 알아보고 hanui.json에 적어둔다
npm install -D @hanui/cli
npx hanui init -y

# 컴포넌트 복사
npx hanui add button input -y

# 전체 복사
npx hanui add all -y`}
        </Code>

        <Alert
          variant="warning"
          className="mt-4"
          title="CLI 0.4.1 이상을 쓰세요"
        >
          <Body className="text-sm">
            0.4.0에는 두 결함이 있었습니다 — <Code>add</Code>가{' '}
            <Code>hanui.json</Code>의 framework를 읽지 못해 Vue 프로젝트에 React{' '}
            <Code>.tsx</Code>가 깔렸고, <Code>init</Code>이{' '}
            <Code>tsconfig</Code>의 <Code>include</Code> 패턴을 깨뜨려{' '}
            <Code>npm run build</Code>가 실패했습니다. 0.4.1에서 고쳤습니다.
            낮은 버전을 쓰고 있으면 <Code>-f vue</Code>를 붙여야 하고,{' '}
            <Code>tsconfig</Code>의 <Code>include</Code>를 직접 되돌려야 합니다.
          </Body>
        </Alert>

        <Body className="mb-2 mt-6 text-krds-gray-70">
          복사된 컴포넌트는 폴더별로 들어가므로 import 경로가 패키지 방식과
          다릅니다.
        </Body>

        <Code variant="block" language="ts" showLineNumbers={false}>
          {`import Button from '@/components/hanui/Button/Button.vue';
import Input from '@/components/hanui/Input/Input.vue';`}
        </Code>

        <Body className="leading-relaxed mt-4">
          공용 코드(<Code>composables/</Code>)도 함께 복사되므로, 폴더를 통째로
          옮기면 상대 경로가 유지됩니다.
        </Body>
      </Section>

      <Section>
        <Heading level="h2" id="customization" title="브랜드 색상" />
        <Body className="mb-4 text-krds-gray-70">
          기관 색을 적용하려면 KRDS 원시 색상 변수를 재정의합니다. 컴포넌트
          토큰이 이 변수를 참조하므로 버튼·링크·테두리가 함께 따라옵니다.
        </Body>

        <Code variant="block" language="css" showLineNumbers={false}>
          {`/* brand.css — @hanui/vue/styles.css 다음에 import한다 */
:root {
  --krds-color-light-primary-5: #eef5ee;
  --krds-color-light-primary-10: #d7e7d8;
  --krds-color-light-primary-50: #2d7a35;
  --krds-color-light-primary-60: #246129;
  --krds-color-light-primary-70: #1a4a1f;
}`}
        </Code>

        <Alert
          variant="warning"
          className="mt-4"
          title="import 순서가 승패를 가릅니다"
        >
          <Body className="text-sm">
            두 선언이 모두 <Code>:root</Code>이므로 나중에 불러온 쪽이 이깁니다.
            브랜드 CSS를 <Code>@hanui/vue/styles.css</Code>보다 먼저 import하면
            KRDS 기본값에 덮여 아무 일도 일어나지 않습니다.
          </Body>
        </Alert>

        <Body className="leading-relaxed mt-4">
          단계를 함께 바꿔야 합니다 — 50만 바꾸면 hover(60)·pressed(70)가 원래
          파란색으로 남아 누를 때 색이 튑니다. 고대비 모드는{' '}
          <Code>--krds-color-high-contrast-primary-*</Code>로 별도입니다. 자세한
          내용은{' '}
          <a href="/docs/colors" className="underline">
            Colors
          </a>
          에 있습니다.
        </Body>
      </Section>

      <Section>
        <Heading level="h2" id="modes" title="고대비 모드" />
        <Body className="mb-4 text-krds-gray-70">
          KRDS에는 다크 모드가 없습니다. 모드는 <Code>light</Code>와{' '}
          <Code>high-contrast</Code> 둘이고, <Code>&lt;html&gt;</Code>의{' '}
          <Code>data-krds-mode</Code> 속성으로 가릅니다. 설정하지 않으면 밝은
          모드입니다.
        </Body>
        <Code variant="block" language="html" showLineNumbers={false}>
          {`<!-- OS 설정을 따르게 하려면. dark 선호일 때 고대비가 적용된다 -->
<html lang="ko" data-krds-mode="theme">`}
        </Code>
        <Body className="leading-relaxed mt-4">
          <Code>.dark</Code> 클래스로 전환하는 방식은 지원하지 않습니다.
        </Body>
      </Section>

      <Section>
        <Heading level="h2" id="troubleshooting" title="문제 해결" />

        <Subsection level="h3">
          <Heading level="h3" title="스타일이 전혀 적용되지 않음" />
          <Body className="mb-4 text-krds-gray-70">
            버튼이 링크처럼 보이거나 레이아웃이 무너져 보이면 거의 항상
            스타일시트를 불러오지 않은 경우입니다.
          </Body>
          <List className="mt-4">
            <ListItem>
              진입점에 <Code>import &apos;@hanui/vue/styles.css&apos;</Code>가
              있는지 확인 (Nuxt는 <Code>nuxt.config.ts</Code>의 <Code>css</Code>{' '}
              배열)
            </ListItem>
            <ListItem>
              개발자 도구에서 <Code>.krds-btn</Code> 같은 클래스는 붙어 있는데
              스타일만 없으면 CSS 미연결이 확실합니다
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
          <Heading level="h3" title="글자와 여백이 작아 보임" />
          <Body className="mb-4 text-krds-gray-70">
            KRDS는 <Code>html</Code>에 <Code>font-size: 62.5%</Code>를 걸어{' '}
            <strong>1rem을 10px로</strong> 만듭니다. 다른 기준으로 rem을 쓰던
            CSS를 그대로 가져오면 한 번에 작아집니다. 값을 1.6배로 고치거나 px로
            적으세요.
          </Body>
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="복사 설치했는데 .tsx 파일이 생김" />
          <Body className="mb-4 text-krds-gray-70">
            CLI 0.4.0의 결함입니다 — <Code>hanui.json</Code>의 framework를 읽지
            못해 React 컴포넌트가 깔립니다. <Code>src/components/hanui</Code>를
            지우고 CLI를 0.4.1 이상으로 올린 뒤 다시 받으세요. 올릴 수 없으면{' '}
            <Code>-f vue</Code>를 붙이면 됩니다.
          </Body>
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="Tailwind 클래스가 안 먹음" />
          <Body className="mb-4 text-krds-gray-70">
            Vue 버전은 Tailwind를 쓰지 않습니다. 프로젝트에서 따로 쓰고 싶다면
            직접 설치·설정해야 하며, HANUI 컴포넌트는 그와 무관하게 KRDS
            클래스로 동작합니다.
          </Body>
        </Subsection>
      </Section>

      <PageNavigation
        prev={{ title: 'Introduction', href: '/docs/introduction' }}
        next={{ title: 'Quick Start', href: '/docs/quick-start' }}
      />
    </>
  );
}
