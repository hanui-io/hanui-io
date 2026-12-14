/**
 * **React 주소에만 있어야 할** 컴포넌트 문서 슬러그를 추린다.
 *
 * 왜 필요한가 — 사이드바는 이미 `filterByFramework`로 걸러져서 vue.hanui.io에는
 * Vue 27개만 뜬다. 그런데 **주소를 직접 치면 나머지 40쪽이 그대로 열린다.**
 * 검색엔진·외부 링크·사이트맵이 그리로 들어온다. 2026-12-14 실측:
 * `vue.hanui.io/components/sidebar`는 `import { Sidebar } from '@hanui/react'`와
 * `lucide-react`를, `/components/code`는 `import { useState } from 'react'`를
 * **Vue 주소에서 그대로** 보여줬다. 나머지 38쪽은 "Vue 버전이 없습니다" 배너를
 * 달고도 React 예제를 끝까지 보여준다.
 *
 * 그래서 Vue 주소에서는 이 슬러그들을 react.hanui.io로 보낸다
 * (`next.config.ts`의 리다이렉트). 문서를 지우는 게 아니라 **주소를 맞추는** 것이다.
 *
 * 목록을 손으로 적지 않는 이유 — Vue 컴포넌트를 새로 만들면 `vue-api.json`에
 * 자동으로 들어온다. 목록이 손으로 적힌 것이면 그때 같이 고쳐야 하고, 빠뜨리면
 * **다 만들어 놓고도 Vue 주소에서 React 쪽으로 쫓겨난다.** 그래서 매번 계산한다.
 *
 * @param {string} docsRoot apps/docs 경로
 * @returns {string[]} 정렬된 슬러그
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export function reactOnlyComponentSlugs(docsRoot) {
  const vueApi = JSON.parse(
    readFileSync(join(docsRoot, 'src/lib/vue-api.json'), 'utf8')
  );
  const all = readdirSync(join(docsRoot, 'src/app/components'), {
    withFileTypes: true,
  })
    .filter((e) => e.isDirectory())
    .map((e) => e.name);

  // 빈 목록은 리다이렉트를 통째로 없애는 것과 같고, 조용히 통과한다.
  // 경로가 바뀌면 여기서 멈춘다.
  if (all.length < 40) {
    throw new Error(
      `컴포넌트 문서 폴더가 ${all.length}개뿐이다 — 경로가 바뀌었는지 확인한다`
    );
  }

  return all.filter((slug) => !(slug in vueApi)).sort();
}
