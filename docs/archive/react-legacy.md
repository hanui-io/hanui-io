# React·Next.js 시절 기록 (보관용)

2026-12-11에 `CLAUDE.md`에서 떼어 왔다. 268줄 전부가 이미 "지금 맞는 내용이 아니다"로
표시돼 있었는데, 매 세션 읽히는 자리에 있어서 **지금 만드는 것(`@hanui/vue`)보다 먼저
눈에 들어왔다.** 문서에 Vue와 React를 섞지 않는다는 원칙과도 어긋났다.

**이 문서의 내용을 본보기로 삼지 않는다.** 새로 만드는 것은 `@hanui/vue`의 Component뿐이고,
쓸 때는 `packages/vue/src/components/`를 본다.

지금 맞는 내용은 이쪽에 있다:

- CMS 기술 스택·범위 → <https://github.com/hanui-io/hanui-cms/blob/main/CLAUDE.md>
- Vue 컴포넌트 → `packages/vue/src/components/`

아래는 2026-12-02 이전의 기록이다.

---

## 프로젝트 컨텍스트

### hanui CMS

- 공공기관 입찰(무응찰 소규모) 타겟의 범용 CMS
- 기획서: Notion "hanui CMS 기획" (https://www.notion.so/31b600de613681ef9d54ea74eba6949d)

### 기술 스택

> 이 "프로젝트 컨텍스트" 절은 hanui CMS 얘기이고, CMS는 2026-12-02에 별 저장소로
> 떨어졌다. **지금 맞는 내용은 <https://github.com/hanui-io/hanui-cms/blob/main/CLAUDE.md>에 있다**
> (퍼블릭 Nuxt + 관리자 Vite SPA, `@hanui/vue`). 아래는 Next.js 시절 기록이다.

- 디자인 시스템: KRDS(정부 표준) 기반 + hanui
- 프론트엔드: Next.js x 2 (퍼블릭 + 어드민) 모노레포
- 백엔드: 전자정부프레임워크 v5 (Spring Boot)
- DB: PostgreSQL + MyBatis
- 에디터: Tiptap (분할 화면 미리보기, velog 스타일)
- 배포: Docker (온프레미스 우선)

### 작업 순서

기획 → 프론트(퍼블릭, 어드민) 제작 → 백엔드

### 핵심 컨셉

- 담당자가 직접 운영 (인라인 편집 + 게시글 에디터)
- 페이지 디자인/레이아웃은 개발자가 납품 시 세팅, 담당자는 내용만 관리
- 콘텐츠 작성 시 접근성 실시간 자동 검사
- 대시보드에서 성과보고서 자동 생성 (PDF/엑셀)

### 1차 범위 (Phase 1-A ~ 4)

- Phase 1-A (MVP): 로그인, 게시판 CRUD, 고정 페이지 편집(일반 에디터), 파일 업로드, 사이트 설정, 휴지통
- Phase 1-B: 인라인 편집, 분할 미리보기, 예약발행, 상단고정, 대시보드
- Phase 2: 접근성 검사, 대시보드 인사이트, HWP/PDF 뷰어
- Phase 3: 보안/운영
- Phase 4: 입찰 준비

### 다음 차수 (Phase 5)

AI 글쓰기 도우미, 긴급공지 모드, 게시글 템플릿, 승인 워크플로우(옵션)

## hanui 컴포넌트 구분 체계

> **Component만 살아 있다.** Kit은 2026-11-23, Block·Showcase·Template·Playground는
> 2026-12-02에 문서에서 내렸다(`apps/docs/src/app/blocks/page.tsx`가 그 안내 페이지다).
> `@hanui/react`는 npm에 올리지 않고, 새 기능도 넣지 않는다 — 이 문서 사이트 자체가
> 그 코드로 만들어져 있어 소스만 남겨둔 것이다.
>
> **지금 만드는 것은 `@hanui/vue`의 Component뿐이다.** 아래 Block·Kit 설명과 React
> 코드 패턴은 `packages/react`의 구조를 적어둔 기록이고, 새로 만들 때의 본보기가
> 아니다. Vue 컴포넌트는 `packages/vue/src/components/`를 보고 쓴다.

### Component (기본 컴포넌트)

- **위치**: `packages/react/src/components/*.tsx`
- **파일 구조**: 단일 파일
- **역할**: UI의 원자 단위. 하나의 역할만 수행
- **의존성**: 최소 (radix-ui, lucide-react, CVA)
- **상태 관리**: 없음 (부모가 관리)
- **비즈니스 로직**: 없음. 순수 프레젠테이션
- **Props**: HTML 속성 확장 (variant, size 등 UI 중심)
- **예시**: Button, Input, Card, Modal, Table, Header, Footer

### Block (기능 블록)

- **위치**: `packages/react/src/components/blocks/*.tsx`
- **파일 구조**: 단일 파일
- **역할**: 여러 Component를 조합한 완성된 UI 패턴
- **의존성**: 다른 Component들을 import하여 조합
- **상태 관리**: 로컬만 (useState)
- **비즈니스 로직**: 가벼운 로직 (폼 제출 등)
- **Props**: 도메인 중심 (onSubmit, title, showForgotPassword 등)
- **예시**: LoginForm, EmptyState, StatsCard, SearchBar, ErrorPage

### Kit (기능 키트)

- **위치**: `packages/react/src/kits/*`, `packages/react/src/components/kits/*`
- **파일 구조**: 폴더 (types, api, hooks, store, components 분리)
- **역할**: 특정 도메인의 완전한 기능 집합
- **의존성**: 매우 높음 (axios, React Query, Zustand, Zod 등)
- **상태 관리**: 전역 (Zustand) + 서버 상태 (React Query)
- **비즈니스 로직**: API 통신, 캐싱, 검증, 에러 처리 모두 포함
- **Props**: 도메인 Props + 내부에서 hooks/store 직접 사용
- **예시**: Board Kit (게시판 CRUD), Authentication Kit, Dashboard Kit

### 구분 기준 요약

```
Component: 단일 파일 / UI만 / 상태 없음 / 어디서든 재사용
    ↓ 조합
Block: 단일 파일 / Component 조합 / 로컬 상태 / Props로 제어
    ↓ 확장
Kit: 폴더 구조 / API+상태+훅 포함 / 도메인 완전 기능 / API 주소만 바꾸면 사용
```

## 코드 패턴 (새 컴포넌트/블록/킷 작성 시 반드시 따를 것)

### Component 코드 패턴

```tsx
'use client';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

// 1) CVA variants 정의 (KRDS 토큰 사용)
const exampleVariants = cva('기본 클래스들', {
  variants: {
    variant: { primary: '...', secondary: '...' },
    size: { sm: '...', md: '...', lg: '...' },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

// 2) Props: HTML 속성 확장 + VariantProps
export interface ExampleProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof exampleVariants> {
  // 추가 props
}

// 3) forwardRef + displayName
export const Example = React.forwardRef<HTMLDivElement, ExampleProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(exampleVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Example.displayName = 'Example';

// 4) Named export (default export 사용 안 함)
export { exampleVariants };
```

### Block 코드 패턴

```tsx
'use client';
import * as React from 'react';
// 상대경로로 컴포넌트 import
import { Card, CardHeader, CardBody } from '../card';
import { Button } from '../button';
import { cn } from '@/lib/utils';

// 1) JSDoc 주석으로 Props 설명
export interface ExampleBlockProps {
  /** 폼 제출 핸들러 */
  onSubmit?: (data: { field: string }) => void;
  /** 추가 className */
  className?: string;
  /** 제목 */
  title?: string;
}

// 2) 함수형 컴포넌트 (forwardRef 미사용)
export function ExampleBlock({
  onSubmit,
  className,
  title = '기본 제목',
}: ExampleBlockProps) {
  // 3) useState로 로컬 상태만
  const [field, setField] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.({ field });
  };

  return <Card className={cn('...', className)}>{/* Component 조합 */}</Card>;
}
```

### Kit 폴더 구조 패턴

```
kits/[kit-name]/
├── index.ts              # 공개 API (영역별 그룹 export)
├── types/[name].ts       # 도메인 타입 (엔티티, 응답, 파라미터, 에러)
├── api/[name].ts         # Axios 인스턴스 + CRUD 함수
├── hooks/use[Name].ts    # React Query 훅 (queryKeys 계층화)
├── store/[name]Store.ts  # Zustand store + 셀렉터
└── components/           # Kit 전용 컴포넌트
    ├── [Name]List.tsx
    ├── [Name]Detail.tsx
    └── [Name]Form.tsx
```

### 데모 페이지 패턴 (문서 사이트)

```
위치: apps/docs/src/app/[components|blocks|kits]/[name]/page.tsx
레이아웃: DocsContentLayout (사이드바 + 메인 + 목차)
```

```tsx
'use client';
import {
  Heading,
  PageSection,
  ComponentPreview,
  FrameworkCodeBlock,
  Installation,
} from '@/components/content';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@hanui/react';
import { ExampleComponent } from '@hanui/react';

export default function ExamplePage() {
  return (
    <>
      <Heading level="h1" title="Example" description="설명" />
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">개요</TabsTrigger>
          <TabsTrigger value="api">API 레퍼런스</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <PageSection>
            <ComponentPreview>
              <ExampleComponent />
            </ComponentPreview>
          </PageSection>
          <PageSection>
            <FrameworkCodeBlock reactCode="..." />
          </PageSection>
          <Installation componentName="example" />
        </TabsContent>
      </Tabs>
    </>
  );
}
```

### Registry 등록 패턴

```
위치: packages/registry/registry.json
```

```json
{
  "example": {
    "name": "example",
    "type": "ui|block|kit",
    "description": "설명",
    "dependencies": ["npm 패키지들"],
    "registryDependencies": ["hanui 내부 컴포넌트들"],
    "files": [{ "path": "components/example.tsx", "type": "component" }]
  }
}
```

### 핵심 규칙

- `'use client'` 최상단 필수
- Named export만 (default export 금지)
- KRDS 색상 토큰 사용 (`krds-primary-*`, `krds-gray-*`)
- `cn()` 유틸로 className 병합
- 접근성: aria 속성, 키보드 네비게이션, 개발 환경 경고
- 컴포넌트 상대경로 import (`../card`), 유틸은 절대경로 (`@/lib/utils`)
- **hanui 사이트(docs 등) 작업 시 기존 hanui 컴포넌트/블록을 우선 사용** — 직접 HTML/Tailwind로 만들지 말고 `@hanui/react`에서 import
