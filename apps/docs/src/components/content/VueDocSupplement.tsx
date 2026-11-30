'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Body, Card, CardBody } from '@hanui/react';
import { useFramework } from '../FrameworkTabs';
import { vueDocMode } from '@/lib/vue-availability.mjs';
import vueApi from '@/lib/vue-api.json';
import vueBlocks from '@/lib/vue-blocks.json';

type VueProp = {
  name: string;
  type: string;
  required: boolean;
  description: string;
  default: string | null;
};
type VueEmit = { name: string; payload: string; description: string };
type VueComponentApi = {
  component: string;
  install: string;
  description: string;
  props: VueProp[];
  emits: VueEmit[];
  slots: string[];
};

/**
 * 페이지 맨 위에 붙는 **안내문**. 읽기 전에 알아야 할 것만 적는다.
 *
 * - Vue 주소인데 Vue 버전이 없는 문서 → "이 컴포넌트는 Vue 버전이 없습니다"
 * - React 주소 → "React는 지금 유지보수를 쉬고 있습니다" (헤더 토글을 숨겼으므로)
 *
 * Vue가 있는 문서에는 아무것도 붙이지 않는다. props·이벤트·슬롯 표는 API
 * 레퍼런스 안의 `VueApiReference`가 맡는다 — 2026-11-30에 옮겼다.
 *
 * 공통 레이아웃 한 곳에서 처리한다. 페이지마다 넣으면 새 문서에서 빠뜨린다.
 */
export function VueDocSupplement({
  section = 'components',
}: {
  section?: 'components' | 'blocks';
}) {
  const { framework } = useFramework();
  const pathname = usePathname();
  const source = (section === 'blocks' ? vueBlocks : vueApi) as Record<
    string,
    VueComponentApi
  >;
  const result = vueDocMode(framework, pathname, source, section);

  // React 주소에서는 "왜 Vue로 바꿀 토글이 없나"를 설명한다.
  // 2026-11-30에 헤더 토글을 숨겼는데, React 문서에 아무 안내가 없으면
  // 방문자는 사이트가 고장난 줄 안다. 약속이 아니라 **상태 표시**로 적는다.
  if (result.mode === 'none') {
    if (framework !== 'react') return null;
    const segments = String(pathname ?? '')
      .split('/')
      .filter(Boolean);
    if (segments[0] !== section || segments.length < 2) return null;

    return (
      <Card variant="filled" className="mb-8">
        <CardBody>
          <Body>
            <strong>React 버전은 지금 유지보수를 쉬고 있습니다.</strong> 문서와
            코드는 그대로 두지만 새 작업은 Vue 쪽에서 하고 있습니다.
          </Body>
          <Body className="mt-3">
            KRDS 원본 마크업을 기준으로 다시 만들 예정입니다. 지금 최신은{' '}
            <a href="https://vue.hanui.io/components" className="underline">
              Vue 버전
            </a>
            입니다.
          </Body>
        </CardBody>
      </Card>
    );
  }

  if (result.mode === 'unsupported') {
    const isBlock = section === 'blocks';
    return (
      <Card variant="filled" className="mb-8">
        <CardBody>
          <Body>
            <strong>
              이 {isBlock ? '블록은' : '컴포넌트는'} Vue 버전이 없습니다.
            </strong>{' '}
            아래 예제는 React 기준이라 그대로 옮겨 쓸 수 없습니다.
          </Body>
          <Body className="mt-3">
            {isBlock ? (
              <>
                블록은 현재 React로만 제공됩니다. Vue에서는{' '}
                <Link href="/components" className="underline">
                  Vue 컴포넌트
                </Link>
                를 직접 엮어 같은 화면을 만드셔야 합니다 — 아래 React 예제가
                어떤 부품으로 짰는지는 참고가 됩니다.
              </>
            ) : (
              <>
                Vue 패키지는 KRDS 표준 부품을 기준으로 다시 만들어 React 쪽과
                구성이 다릅니다. 쓸 수 있는 Vue 컴포넌트는{' '}
                <Link href="/components" className="underline">
                  컴포넌트 목록
                </Link>
                에서 확인하세요.
              </>
            )}
          </Body>
        </CardBody>
      </Card>
    );
  }

  // 'api' — props·이벤트·슬롯 표는 2026-11-30부터 API 레퍼런스 안에서
  // VueApiReference가 그린다. 개요를 보러 온 사람에게 표부터 들이밀지 않는다.
  return null;
}
