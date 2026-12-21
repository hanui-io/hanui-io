'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useFramework } from '@/components/FrameworkTabs';
import { activeHeadingId } from '@/lib/page-nav-active.mjs';

interface NavItem {
  id: string;
  title: string;
  level: number;
}

export function PageNav() {
  const pathname = usePathname();
  // 프레임워크가 바뀌면 본문 h2가 달라진다(Vue에 없는 묶음은 통째로 사라진다).
  // 마운트 때 한 번만 훑으면 **없어진 묶음이 목차에 남아 죽은 링크가 된다** —
  // FrameworkProvider가 주소를 보고 값을 맞추는 건 첫 렌더 '뒤'라 반드시 걸린다.
  const { framework } = useFramework();
  const [headings, setHeadings] = useState<NavItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    // Extract headings immediately
    const elements = document.querySelectorAll('h2[id]');
    const items: NavItem[] = Array.from(elements).map((element) => ({
      id: element.id,
      title: element.textContent || '',
      level: parseInt(element.tagName.substring(1)),
    }));

    // **쪽이 바뀌면 활성 표시도 되돌린다.** 안 되돌리면 이전 쪽에서 고른 항목이
    // 그대로 남는다 — 컴포넌트 문서는 h2 id가 전부 같아서(overview/installation/
    // usage/examples/accessibility) 새 쪽에서도 맞아떨어지기 때문이다.
    //
    // 아래 관찰자가 바로잡아 주지 않는다. 관찰 띠가 화면 위 80px~20%인데 첫 h2는
    // 그보다 아래에 있어(2026-12-08 실측: 띠 80~163px, 첫 h2 408px) **맨 위에서는
    // 아무것도 교차하지 않아 한 번도 울리지 않는다.** 그래서 여기서 정해 준다.
    //
    // 주소에 조각(#)이 있으면 그쪽이 맞다 — 목차 링크나 외부 링크로 들어온 경우다.
    const fromHash = decodeURIComponent(window.location.hash.slice(1));
    const initialActive = items.some((item) => item.id === fromHash)
      ? fromHash
      : (items[0]?.id ?? '');

    // Update headings state in a separate microtask to avoid cascading renders
    // 0개여도 반영한다. 안 그러면 거르기 전 목차가 그대로 남는다.
    // 활성 표시도 **같이** 미룬다 — effect 본문에서 바로 부르면
    // `react-hooks/set-state-in-effect`에 걸린다.
    Promise.resolve().then(() => {
      setHeadings(items);
      setActiveId(initialActive);
    });

    // **활성 항목은 위치에서 다시 계산한다 — 교차 '사건'을 쌓지 않는다.**
    //
    // 2026-12-21까지는 `entry.isIntersecting`인 항목을 그대로 켰다. 그러면 관찰자가
    // 울리지 않는 구간에서 **마지막에 켜진 값이 그대로 남는다.** 관찰 띠가 화면 위
    // 80px~20%인데 첫 h2는 그보다 아래라(2026-12-08 실측: 띠 80~163px, 첫 h2 408px),
    // 아래로 내렸다가 **맨 위로 되돌리면 아무것도 교차하지 않아 직전 항목이 켜진 채로
    // 있었다**(이슈 #127).
    //
    // 그래서 "무엇이 교차했나"가 아니라 **"지금 어디에 있나"**를 묻는다 — 띠 아래쪽
    // 경계보다 위에 있는 마지막 제목이 활성이고, 하나도 없으면(= 첫 제목보다 위에
    // 있으면) 첫 항목이다. 이러면 되돌아온 경우가 **따로 다룰 예외가 아니게 된다.**
    const BAND_TOP = 80;

    // 규칙 자체는 `activeHeadingId`에 있다 — 순수 함수라 테스트로 고정돼 있다
    // (`page-nav-active.test.mjs`). 여기서는 위치를 읽어 넘기기만 한다.
    const activeFromPosition = () =>
      activeHeadingId(
        Array.from(elements, (element) => ({
          id: element.id,
          top: element.getBoundingClientRect().top,
        })),
        BAND_TOP
      );

    if (elements.length > 0) {
      let frame = 0;
      const update = () => {
        frame = 0;
        setActiveId(activeFromPosition());
      };
      // 스크롤마다 레이아웃을 읽으면 비싸다. 프레임당 한 번으로 묶는다.
      const schedule = () => {
        if (frame) return;
        frame = requestAnimationFrame(update);
      };

      // 관찰자는 그대로 둔다 — 띠를 지날 때 확실히 한 번 울려 주는 역할이다.
      // 다만 **무엇이 울렸는지는 쓰지 않고** 다시 계산만 시킨다.
      const observer = new IntersectionObserver(schedule, {
        rootMargin: `-${BAND_TOP}px 0px -80% 0px`,
      });
      elements.forEach((element) => observer.observe(element));

      // 관찰자가 울리지 않는 구간(띠보다 위)을 메운다. passive라 스크롤을 막지 않고,
      // rAF로 묶여 있어 한 프레임에 한 번만 레이아웃을 읽는다.
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule, { passive: true });

      return () => {
        observer.disconnect();
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        if (frame) cancelAnimationFrame(frame);
      };
    }
  }, [pathname, framework]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav className="hidden xl:block w-48 flex-shrink-0">
      <div className="sticky top-24">
        <h4 className="font-semibold text-sm text-krds-gray-95 mb-4">
          이 페이지의 구성
        </h4>
        <ul className="space-y-1.5 text-sm">
          {headings.map((heading) => {
            const isActive = activeId === heading.id;
            return (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  className={`block py-1 transition-colors ${
                    isActive
                      ? 'border-krds-primary-base text-krds-primary-base font-medium'
                      : 'border-krds-gray-20 text-krds-gray-70 hover:text-krds-gray-95 hover:border-krds-gray-40'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(heading.id)?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    });
                  }}
                >
                  {heading.title}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
