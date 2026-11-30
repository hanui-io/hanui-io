'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@hanui/react';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { useFramework } from '@/components/FrameworkTabs';
import { filterByFramework, hideVueOnly } from '@/lib/vue-availability.mjs';
import {
  componentsNavigation,
  blocksNavigation,
} from '@/lib/docs-navigation.mjs';
import vueApi from '@/lib/vue-api.json';
import vueBlocks from '@/lib/vue-blocks.json';
import vueOnly from '@/lib/vue-only.json';

interface PageLink {
  title: string;
  href: string;
}

interface PageNavigationProps {
  /** 목록에서 계산되지 않는 구역(docs, typography 등)에서만 쓰는 값 */
  prev?: PageLink;
  next?: PageLink;
  className?: string;
}

/**
 * 페이지 아래 이전/다음 이동.
 *
 * `/components`·`/blocks`에서는 **사이드바와 같은 목록에서 계산**한다. 문서마다
 * 손으로 적어두면 Vue 주소에서 Vue에 없는 컴포넌트로 가는 화살표가 남는다 —
 * 사이드바에선 이미 감춘 항목인데 화살표로는 갈 수 있었다. 거른 뒤의 이웃을
 * 찾으므로 Vue·React 어느 주소에서도 목록에 보이는 곳으로만 간다.
 *
 * 컴포넌트가 늘거나 순서가 바뀌어도 문서를 고칠 일이 없다. 그 밖의 구역은
 * 목록 데이터가 없어서 prev/next를 그대로 쓴다.
 */
export function PageNavigation({ prev, next, className }: PageNavigationProps) {
  const pathname = usePathname();
  const { framework } = useFramework();

  const computed = neighbors(pathname, framework);
  const left = computed ? computed.prev : prev;
  const right = computed ? computed.next : next;

  if (!left && !right) return null;

  const navItems = [
    { item: left, label: '이전', Icon: ArrowLeftIcon, isNext: false },
    { item: right, label: '다음', Icon: ArrowRightIcon, isNext: true },
  ];

  return (
    <nav
      className={cn('flex items-center justify-between gap-4 mt-8', className)}
    >
      {navItems.map(({ item, label, Icon, isNext }) =>
        item ? (
          <Link
            key={label}
            href={item.href}
            className="flex items-center gap-1 px-3 py-2 rounded-md bg-krds-gray-5 hover:bg-krds-gray-10 transition-all"
          >
            <span className="sr-only">{label}</span>
            {!isNext && <Icon className="w-4 h-4" />}
            <span className="text-sm text-krds-gray-95">{item.title}</span>
            {isNext && <Icon className="w-4 h-4" />}
          </Link>
        ) : (
          <div key={label} className="flex-1" />
        )
      )}
    </nav>
  );
}

/**
 * 현재 주소의 앞뒤 문서를 거른 목록에서 찾는다.
 *
 * 목록 페이지(`/components`)와 목록 밖 주소에서는 null — 부르는 쪽이 넘긴
 * prev/next를 그대로 쓰라는 뜻이다.
 */
function neighbors(
  pathname: string | null,
  framework: string
): { prev?: PageLink; next?: PageLink } | null {
  const segments = String(pathname ?? '')
    .split('/')
    .filter(Boolean);
  if (segments.length < 2) return null;

  const section = segments[0];
  const config =
    section === 'components'
      ? { nav: componentsNavigation, available: vueApi }
      : section === 'blocks'
        ? { nav: blocksNavigation, available: vueBlocks }
        : null;
  if (!config) return null;

  const flat = (config.nav as { items: PageLink[] }[])
    .flatMap((group) =>
      hideVueOnly(
        filterByFramework(group.items, framework, config.available, section),
        framework,
        vueOnly
      )
    )
    // 'Overview'는 목록 페이지라 이동 흐름에서 뺀다
    .filter((item) => item.href !== `/${section}`);

  const i = flat.findIndex(
    (item) => item.href === `/${section}/${segments[1]}`
  );
  if (i === -1) return null;

  return { prev: flat[i - 1], next: flat[i + 1] };
}
