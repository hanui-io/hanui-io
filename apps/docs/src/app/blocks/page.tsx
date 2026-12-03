'use client';

import { PageSection as Section, Heading } from '@/components/content';
import { Body, Card, CardBody, List, ListItem } from '@hanui/react';
import Link from 'next/link';

/**
 * React 문서 안내 페이지 (묘비).
 *
 * 2026-12-02에 React를 전제한 네 구획을 내렸다 — `/blocks`(29) · `/showcase`(13) ·
 * `/templates`(4) · `/playground`(2), 라우트 48개·파일 82개.
 *
 * **통째로 지우지 않고 이 페이지를 남긴 이유**는 `/kits` 안내 페이지가 "화면 단위가
 * 필요하면 Block을 보세요"로 `/blocks`를 가리키고 있어서다(그 문구도 이번에 고쳤다).
 * 네 구획의 하위 경로는 next.config에서 모두 여기로 보낸다 — 들어오던 주소가
 * 404로 떨어지지 않게.
 *
 * 2026-11-23의 Kit 정리와 같은 방식이다(`src/app/kits/page.tsx`).
 */
export default function BlocksPage() {
  return (
    <>
      <Heading
        level="h1"
        title="React 문서는 정리했습니다"
        description="2026년 12월, Block·Showcase·Template·Playground를 문서에서 내렸습니다. HANUI는 Vue 한 가지로 갑니다."
      />

      <Section>
        <Body className="leading-relaxed">
          이 사이트의 문서는 <strong>Vue를 전제로</strong> 다시 썼습니다. 그런데
          네 구획만 React로 남아 있었습니다 — 조합된 화면 묶음(Block), 공공기관
          사이트·CMS 모의 데모(Showcase), 페이지 템플릿(Template), 컴포넌트
          놀이터(Playground)입니다. 내린 이유는 둘입니다.
        </Body>
        <List className="mt-4">
          <ListItem>
            <strong>npm 패키지가 문서보다 한참 뒤에 멈춰 있었습니다.</strong>{' '}
            <code>@hanui/react</code>는 2026년 3월 <code>0.3.1</code>이
            마지막이고 더 올리지 않습니다. <code>import</code>해서 쓰는 분에게는
            이 구획들이 자기 버전에 없는 것을 가리키고 있었습니다.{' '}
            <strong>
              다만 <code>npx hanui add</code>는 지금도 됩니다
            </strong>{' '}
            — CLI는 npm이 아니라 저장소의 <code>packages/react/src</code>에서
            소스를 복사하고, 그 소스는 남겨뒀습니다.
          </ListItem>
          <ListItem>
            <strong>주소 하나가 두 가지를 말했습니다.</strong> 같은 사이트에서
            컴포넌트는 Vue 코드를, 이 구획들은 React 코드를 보여줬습니다. 어느
            쪽을 따라야 하는지 알 수 없습니다.
          </ListItem>
        </List>
      </Section>

      <Section>
        <Heading level="h2" id="instead" title="대신 쓸 것" />
        <Card variant="filled">
          <CardBody>
            <Body>
              <Link href="/components" className="underline">
                Component
              </Link>
              를 보세요. KRDS 컴포넌트 27종이 Vue로 있고, 각 문서에 미리보기와
              API 레퍼런스가 붙어 있습니다. <code>@hanui/vue</code>로 설치하거나{' '}
              <code>hanui add</code>로 소스를 복사해 쓸 수 있습니다.
            </Body>
            <Body className="mt-3">
              화면 단위 묶음(Block)은{' '}
              <strong>아직 Vue로 다시 만들지 않았습니다.</strong> 필요하시면
              저장소 이슈로 알려주시면 우선순위를 정하는 데 참고하겠습니다 —
              어떤 화면이 필요한지 적어주시면 가장 도움이 됩니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      <Section>
        <Heading level="h2" id="source" title="코드는 남아 있습니다" />
        <Body className="leading-relaxed">
          지운 것은 <strong>문서 페이지</strong>이고, React 컴포넌트 소스 (
          <code>packages/react</code>)는 저장소에 그대로 있습니다. 이 문서
          사이트 자체가 그 코드로 만들어져 있기 때문입니다. 다만 더 이상
          게시하지 않고, 새 기능도 넣지 않습니다. 지워진 페이지가 필요하시면 git
          이력에 남아 있습니다.
        </Body>
      </Section>
    </>
  );
}
