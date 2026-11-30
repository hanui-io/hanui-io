'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useFramework } from '../FrameworkTabs';
import { vueDocMode } from '@/lib/vue-availability.mjs';
import vueApi from '@/lib/vue-api.json';

/**
 * Vue API가 **있는** 문서에서는 감싼 내용을 숨긴다.
 *
 * 왜 — 이 사이트는 주소로 프레임워크를 고른다(vue.hanui.io / react.hanui.io).
 * 사이드바와 컴포넌트 목록은 이미 주소에 맞게 걸러지는데, API 레퍼런스만
 * React·Vue를 나란히 쌓아 보여줬다. 한 화면에 두 벌의 props 표가 있으면
 * 어느 쪽을 쓰는지 헷갈린다. 주소에 맞는 것 하나만 둔다.
 *
 * 왜 "React면 숨김"이 아닌가 — Vue 버전이 **없는** 컴포넌트는 Vue 주소에서도
 * React 문서라도 보여주는 편이 낫다. 숨기면 API 레퍼런스가 빈 칸이 된다.
 * 그래서 판단 기준은 프레임워크가 아니라 "이 문서에 Vue API가 있는가"다.
 *
 * React 주소에서는 vueDocMode가 'none'이라 늘 보인다.
 */
export function UnlessVueApi({ children }: { children: ReactNode }) {
  const { framework } = useFramework();
  const pathname = usePathname();
  const result = vueDocMode(framework, pathname, vueApi, 'components');

  if (result.mode === 'api') return null;
  return <>{children}</>;
}
