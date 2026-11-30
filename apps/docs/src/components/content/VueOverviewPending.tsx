'use client';

import { usePathname } from 'next/navigation';
import { Body, Card, CardBody } from '@hanui/react';
import { Installation } from './Installation';
import { useFramework } from '../FrameworkTabs';
import { vueDocMode } from '@/lib/vue-availability.mjs';
import vueApi from '@/lib/vue-api.json';

/**
 * Vue 주소에서 **개요 자리에 들어가는 안내**.
 *
 * 왜 — 컴포넌트 문서 22개는 React 기준으로 쓰여 있다. Vue 주소에서 그 예제를
 * 그대로 보여주면 `import { NumberBadge }` 같은, Vue에 없는 이름을 따라 쓰게
 * 된다. 한 페이지에 두 프레임워크를 섞지 않기로 했으므로 개요는 감추고
 * (`UnlessVueApi`) 그 자리에 이 안내를 둔다.
 *
 * 빈 칸으로 두지 않는 이유 — API 레퍼런스는 `.vue` 소스에서 생성돼 이미
 * 정확하다. 어디를 보면 되는지와, 화면 구성만 볼 거라면 React 문서가 어디
 * 있는지를 알려준다.
 *
 * 이 안내는 Vue 문서를 쓰는 대로 하나씩 사라진다 — Vue 전용으로 다시 쓴
 * 문서(tab, check-area 등)는 애초에 이 자리를 거치지 않는다.
 */
export function VueOverviewPending() {
  const { framework } = useFramework();
  const pathname = usePathname();
  const result = vueDocMode(framework, pathname, vueApi, 'components');

  if (result.mode !== 'api') return null;

  return (
    <>
      <Card variant="filled" className="mb-8">
        <CardBody>
          <Body>
            <strong>Vue 예제 문서는 준비 중입니다.</strong> props·이벤트·슬롯은{' '}
            <strong>API 레퍼런스</strong> 탭에 모두 있습니다 — 컴포넌트 소스에서
            만들어내므로 항상 최신입니다.
          </Body>
          <Body className="mt-3 text-krds-gray-70">
            화면 구성만 참고하려면{' '}
            <a
              href={`https://react.hanui.io/components/${result.slug}`}
              className="underline"
            >
              React 문서
            </a>
            를 보세요. 다만 React 버전은 KRDS 원본이 아니라 별도 구현이라{' '}
            <strong>이름과 props가 다릅니다.</strong> 코드를 그대로 옮겨 쓸 수는
            없습니다.
          </Body>
        </CardBody>
      </Card>

      {/* 개요가 통째로 감춰지면 설치 명령까지 같이 사라진다. 여기서 되살린다. */}
      <Installation componentName={result.slug} />
    </>
  );
}
