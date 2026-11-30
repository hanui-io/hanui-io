'use client';

import { useFramework } from '@/components/FrameworkTabs';
import { filterByFramework, hideVueOnly } from '@/lib/vue-availability.mjs';
import vueApi from '@/lib/vue-api.json';
import vueBlocks from '@/lib/vue-blocks.json';
import vueOnly from '@/lib/vue-only.json';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useRef } from 'react';
import {
  getStartedNavigation,
  designSystemNavigation,
  componentsNavigation,
  blocksNavigation,
  templatesNavigation,
} from '@/lib/docs-navigation.mjs';

// Navigation by section

type NavigationItem = {
  title: string;
  href: string;
  isNew?: boolean;
  isComingSoon?: boolean;
};

type NavigationSection = {
  title: string;
  items: NavigationItem[];
};

function SidebarSection({
  section,
  onActiveRef,
  onNavigate,
}: {
  section: NavigationSection;
  onActiveRef?: (el: HTMLAnchorElement | null) => void;
  /** 링크 클릭 시 호출 (모바일 드로어 닫기) */
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div>
      <h3 className="px-2 text-xs text-krds-gray-50 mb-3">{section.title}</h3>
      <ul className="space-y-1">
        {section.items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href}>
              {item.isComingSoon ? (
                <span
                  className="flex items-center gap-1.5 py-1 px-2 rounded-md transition-colors text-sm text-krds-gray-40 cursor-not-allowed"
                  aria-disabled="true"
                >
                  {item.title}
                  <span className="text-xs text-krds-gray-40">Soon</span>
                </span>
              ) : (
                <Link
                  href={item.href}
                  ref={isActive ? onActiveRef : undefined}
                  onClick={onNavigate}
                  className={`flex items-center gap-1.5 py-1 px-2 rounded-md transition-colors text-sm ${
                    isActive
                      ? 'bg-krds-primary-base text-white font-medium'
                      : 'text-krds-gray-70 hover:bg-krds-gray-5 hover:text-krds-gray-95'
                  }`}
                >
                  {item.title}
                  {item.isNew && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? 'bg-white' : 'bg-krds-primary-base'
                      }`}
                      aria-label="새로운 컴포넌트"
                    />
                  )}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export interface SidebarProps {
  /** 모바일 드로어 열림 상태 (md 미만에서만 적용) */
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const navRef = useRef<HTMLElement>(null);
  const activeRef = useRef<HTMLAnchorElement | null>(null);
  const pathname = usePathname();

  const { framework } = useFramework();

  const getNavigation = () => {
    if (pathname?.startsWith('/docs')) return getStartedNavigation;
    if (pathname?.startsWith('/design-system')) return designSystemNavigation;
    // Vue 주소에서는 Vue에 있는 것만 남긴다. 거르지 않으면 컴포넌트 63개가 뜨는데
    // 그중 42개는 Vue에 없어서, 눌러서 들어가야 없다는 걸 알게 된다.
    //
    // 항목이 다 빠진 묶음은 **제목까지 지운다.** 안 그러면 "인증 / 결제·폼 / …"
    // 제목만 줄줄이 남아 뭔가 접혀 있는 것처럼 보인다.
    const narrow = (
      sections: NavigationSection[],
      available: Record<string, unknown>,
      section: string
    ): NavigationSection[] =>
      sections
        .map((s) => ({
          ...s,
          items: hideVueOnly(
            filterByFramework(s.items, framework, available, section),
            framework,
            vueOnly
          ),
        }))
        .filter((s) => s.items.length > 0);

    if (pathname?.startsWith('/components'))
      return narrow(componentsNavigation, vueApi, 'components');
    if (pathname?.startsWith('/blocks'))
      return narrow(blocksNavigation, vueBlocks, 'blocks');
    if (pathname?.startsWith('/templates')) return templatesNavigation;
    return componentsNavigation;
  };

  const navigation = getNavigation();

  const handleActiveRef = (el: HTMLAnchorElement | null) => {
    activeRef.current = el;
  };

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const handleClick = () => {
      sessionStorage.setItem('sidebar-scroll', nav.scrollTop.toString());
    };
    nav.addEventListener('click', handleClick);
    return () => nav.removeEventListener('click', handleClick);
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const savedScroll = sessionStorage.getItem('sidebar-scroll');
    if (savedScroll) {
      const id = setTimeout(() => {
        nav.scrollTop = parseInt(savedScroll, 10);
      }, 0);
      return () => clearTimeout(id);
    } else if (activeRef.current) {
      const id = setTimeout(() => {
        activeRef.current?.scrollIntoView({
          block: 'center',
          behavior: 'instant',
        });
      }, 0);
      return () => clearTimeout(id);
    }
  }, [pathname]);

  // 모바일에서 링크 클릭 시 드로어 닫기
  return (
    <>
      {/* KRDS medium(768px) 미만: 배경 딤 */}
      <div
        className={`fixed inset-0 z-30 bg-black/40 md:hidden transition-opacity duration-300 ${
          isOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
        onClick={onClose}
      />

      {/* 사이드바
          mobile: fixed overlay (KRDS small ~767px) - 드로어
          md+(768px~): 인라인 static 사이드바 (KRDS medium~) */}
      <aside
        className={[
          // 모바일: fixed 드로어
          'fixed top-14 left-0 bottom-0 z-40 w-64 bg-krds-white',
          'transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          // KRDS medium(768px)+: 인라인 배치, 드로어 해제
          'md:relative md:top-auto md:bottom-auto md:z-auto md:bg-transparent',
          'md:translate-x-0 md:flex-shrink-0 md:w-52',
          'lg:w-64',
          'border-r border-krds-gray-5',
        ].join(' ')}
      >
        <nav
          ref={navRef}
          className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto p-4 md:p-6 pb-20 scrollbar-hide"
        >
          <div className="space-y-8">
            {navigation.map((section) => (
              <SidebarSection
                key={section.title}
                section={section}
                onActiveRef={handleActiveRef}
                onNavigate={onClose}
              />
            ))}
          </div>
        </nav>
      </aside>
    </>
  );
}
