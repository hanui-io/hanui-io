'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useFramework } from '../FrameworkTabs';
import { vueDocMode } from '@/lib/vue-availability.mjs';
import vueApi from '@/lib/vue-api.json';

/**
 * Vue API가 **있는** 문서에서만 감싼 내용을 보여준다. `UnlessVueApi`의 반대쪽이다.
 *
 * 왜 필요한가 — 지금까지 Vue 주소에서 개요 자리에 들어가던 것은
 * `VueOverviewPending`("Vue 예제 문서는 준비 중입니다") 하나뿐이었다. 그 안내를
 * 실제 Vue 문서로 바꾸려면 **Vue일 때만 켜지는 자리**가 필요하다.
 * `UnlessVueApi`로는 안 된다 — 그건 React 내용을 감추는 쪽이고, 감춘 자리에
 * 무엇을 넣을지는 정하지 못한다.
 *
 * 왜 프레임워크만 보지 않는가 — `UnlessVueApi`와 **같은 기준**이어야 둘이 짝이
 * 된다. "Vue 주소인가"로 판단하면 Vue 버전이 없는 컴포넌트에서 React 내용은
 * 감춰지지 않는데(기준이 달라서) 이쪽은 켜져, 두 벌이 쌓인다.
 *
 * React 주소에서는 vueDocMode가 'none'이라 아무것도 그리지 않는다.
 */
export function WhenVueApi({ children }: { children: ReactNode }) {
  const { framework } = useFramework();
  const pathname = usePathname();
  const result = vueDocMode(framework, pathname, vueApi, 'components');

  if (result.mode !== 'api') return null;
  return <>{children}</>;
}
