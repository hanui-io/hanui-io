'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PageSection as Section, Heading } from '@/components/content';
import { Body, Card, CardBody } from '@hanui/react';
import shots from '../../../public/showcase-screens/shots.json';

/**
 * 쇼케이스 — **실제 제품 화면**을 찍은 그림을 싣는다.
 *
 * 2026-12-02에 React로 만든 모의 화면 13개를 내렸다. 그것이 흉내 내던 것은
 * `hanui-cms`에 Vue로 실재한다(퍼블릭 Nuxt, `@hanui/vue`). 모의 화면을 Vue로
 * 다시 만들면 실제 제품과 두 벌이 되어 곧 어긋나므로, **찍어서 싣는다.**
 *
 * 그림은 `hanui-cms/scripts/showcase-shots.mjs`가 만든다. 화면을 고치면 그
 * 스크립트를 다시 돌리고 `public/showcase-screens/*.png`를 커밋한다.
 *
 * **`public/showcase/`가 아니라 `showcase-screens/`인 이유** — `/showcase/:rest+`
 * 리다이렉트(옛 하위 경로를 이 갤러리로 보낸다)가 **정적 파일보다 먼저 걸려서**
 * `/showcase/home.png`도 가로채 간다. 그러면 next/image가 그림 대신 HTML을 받아
 * 400을 낸다(2026-12-03에 실제로 그렇게 깨뜨렸다). 아래 `SCREENS`의
 * `slug`는 그 스크립트의 `SHOTS`와 **같아야 한다** — 검사가 파일 존재를 본다.
 */
/**
 * 화면별 설명. **제목·순서·그림 크기는 `shots.json`에서 온다** — 촬영 스크립트가
 * 찍으면서 적은 값이라 다시 찍어도 어긋나지 않는다. 여기엔 글만 둔다.
 */
const DESCRIPTIONS: Record<string, string> = {
  home: '전자정부 누리집 안내 띠(KRDS Masthead), 기관 로고, 주메뉴, 공지 목록, 고객센터 안내. 담당자가 사이트 설정에서 기관명·연락처·로고를 넣으면 이 화면이 채워집니다.',
  'board-list':
    '목록형 게시판. 상단 고정(공지) 글이 먼저 오고, 페이지 이동은 KRDS Pagination을 씁니다. 게시판은 관리자 화면에서 만들고 목록 형태(목록형·갤러리형)를 고릅니다.',
  'board-post':
    '본문과 첨부파일. 본문은 담당자가 에디터로 쓴 그대로이고, 게시 전 접근성 검사를 통과한 HTML입니다 — 표에 제목 셀이 있고 이미지에 대체텍스트가 붙습니다.',
  'board-gallery':
    '같은 게시판 기능을 사진 목록으로 보여줍니다. 썸네일은 글에 붙은 첫 이미지 첨부를 씁니다. 목록 형태만 바꾸면 되고 글은 그대로입니다.',
  page: '게시판이 아닌 고정 페이지. 담당자가 내용만 고치고, 레이아웃은 납품 때 개발자가 잡아둡니다.',
  sitemap:
    '메뉴 구조를 한 장으로 보여줍니다. 관리자에서 메뉴를 바꾸면 여기도 따라 바뀝니다 — 손으로 맞추지 않습니다.',
};

const SCREENS = shots.map((s) => ({
  ...s,
  description: DESCRIPTIONS[s.slug] ?? '',
}));

export default function ShowcasePage() {
  return (
    <>
      <Heading
        level="h1"
        title="쇼케이스"
        description="HANUI CMS로 만든 공공기관 공개 사이트 화면입니다. 모의 화면이 아니라 실제로 도는 제품을 찍은 것입니다."
      />

      <Section>
        <Body className="leading-relaxed">
          아래 화면은 모두 <strong>Vue와 KRDS</strong>로 만들어졌습니다 (
          <code>@hanui/vue</code> + Nuxt). 담당자가 관리자 화면에서 넣은 내용이
          그대로 공개 사이트에 나오고, 게시 전에 접근성 검사를 거칩니다.
        </Body>
        <Body className="leading-relaxed mt-3">
          관리자 화면과 직접 눌러보는 데모는 아직 없습니다 — 보고 싶으시면{' '}
          <Link
            href="https://github.com/hanui-io/hanui-cms"
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            저장소 이슈
          </Link>
          로 알려주시면 우선순위를 정하는 데 참고하겠습니다.
        </Body>
      </Section>

      <Section>
        <Heading level="h2" id="screens" title="공개 사이트 화면" />
        <div className="space-y-10">
          {SCREENS.map((s) => (
            <section key={s.slug} aria-labelledby={`screen-${s.slug}`}>
              <h3
                id={`screen-${s.slug}`}
                className="text-lg font-bold text-krds-gray-95 mb-2"
              >
                {s.title}
              </h3>
              <Body className="leading-relaxed mb-3">{s.description}</Body>
              {/*
                크기는 `shots.json`의 실측값이다. 비율이 틀리면 그림이 뜰 때 글이
                밀린다(CLS). `sizes`를 주지 않으면 Next가 뷰포트 전체 폭 기준으로
                큰 그림을 내려보낸다.
              */}
              <a
                href={`/showcase-screens/${s.slug}.png`}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg border border-krds-gray-20 overflow-hidden hover:border-krds-primary-base transition-colors"
              >
                <Image
                  src={`/showcase-screens/${s.slug}.png`}
                  alt={`${s.title} 화면. 새 탭에서 원본 크기로 열립니다.`}
                  width={s.width}
                  height={s.height}
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="w-full h-auto"
                />
              </a>
            </section>
          ))}
        </div>
      </Section>

      <Section>
        <Heading level="h2" id="how" title="이 그림은 어떻게 만드나" />
        <Card variant="filled">
          <CardBody>
            <Body className="leading-relaxed">
              모의 화면을 그린 것이 아니라{' '}
              <strong>실제로 띄워 찍습니다.</strong> <code>hanui-cms</code>에서
              퍼블릭 사이트를 띄우고{' '}
              <code>node scripts/showcase-shots.mjs</code>를 돌리면 이 그림들이
              다시 만들어집니다.
            </Body>
            <Body className="leading-relaxed mt-3">
              전에는 이 자리에 React로 만든 모의 화면 13개가 있었습니다. 제품은
              Vue인데 쇼케이스만 React라 <strong>서로 어긋나 있었고</strong>,
              보고 계신 것이 진짜 제품인지 알 수 없었습니다. 그래서 2026년
              12월에 내리고 실제 화면을 찍는 쪽으로 바꿨습니다.
            </Body>
          </CardBody>
        </Card>
      </Section>
    </>
  );
}
