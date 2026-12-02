'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Vue 컴포넌트의 **실제 화면**을 iframe으로 싣는다. 예제는 `apps/vue-preview`에 있다.
 *
 * **왜 iframe인가** — `@hanui/vue`의 스타일은 KRDS 전역 CSS다(`html`·`body`·
 * `button`·`a`·`label` 같은 요소 선택자 포함). 이 페이지에 그대로 들이면 사이드바와
 * 본문까지 KRDS로 덮인다. React 안에 `createApp`으로 마운트하는 길이 막힌 이유이고,
 * 스토리북을 쓴다 해도 격리는 결국 iframe이 한다.
 *
 * **왜 React `ComponentPreview`를 쓰지 않는가** — 그건 `@hanui/react` 컴포넌트를
 * 그린다. Vue 주소에서 그걸 보여주면 화면과 코드가 다른 것을 가리킨다. 예를 들어
 * React Button에는 `ghost`·`outline`이 있고 Vue Button에는 없다.
 *
 * **다크 모드는 따라오지 않는다.** KRDS는 `.dark` 클래스가 아니라
 * `prefers-color-scheme`으로 어둡게 그린다(실측: `.dark` 0곳, prefers 55곳).
 * 그래서 이 틀은 **OS 설정**을 따르고, 문서 사이트의 테마 토글과 어긋날 수 있다.
 * 토글로 맞추려면 KRDS CSS에 클래스 기반 분기가 먼저 있어야 한다.
 */
export function VuePreview({
  /** `apps/vue-preview/src/examples/<slug>.vue` */
  slug,
  /** iframe의 접근성 이름. 스크린리더가 틀을 지나칠 때 읽는다 */
  title,
  /** 높이를 알려오기 전까지 쓸 값 */
  minHeight = 160,
  /**
   * 틀의 **가로 폭**(px). 좁히면 그 안에서 미디어 쿼리가 실제로 바뀐다 —
   * KRDS의 모바일 분기는 `max-width: 767px`다. iframe이라 가능한 일이고,
   * 같은 페이지에 React로 끼워 넣었다면 바깥 뷰포트에 묶여 못 한다.
   */
  width,
}: {
  slug: string;
  title: string;
  minHeight?: number;
  width?: number;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(minHeight);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      // 출처와 보낸 창을 둘 다 확인한다. 한쪽만 보면 페이지 안의 다른 iframe이나
      // 확장 프로그램이 보낸 메시지로 높이가 바뀐다.
      if (event.origin !== window.location.origin) return;
      if (event.source !== ref.current?.contentWindow) return;

      const data = event.data as { type?: string; height?: number } | null;
      if (data?.type !== 'hanui-preview-height') return;
      if (typeof data.height !== 'number' || !Number.isFinite(data.height))
        return;

      // 위쪽은 막아 둔다. 미리보기가 잘못 커지면 문서를 읽을 수 없게 된다.
      setHeight(Math.min(Math.max(data.height, minHeight), 1600));
    }

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [minHeight]);

  /**
   * 틀에게 높이를 **물어본다.** 틀이 보내오기만 기다리면 기본값에 멈춘다(실측) —
   * iframe이 먼저 뜨고 이 쪽 하이드레이션이 나중이면 첫 메시지를 받을 사람이 없다.
   * onLoad만으로도 부족할 수 있어(이미 로드를 끝낸 뒤 붙는 경우) 마운트 때도 한 번 묻는다.
   */
  function ask() {
    ref.current?.contentWindow?.postMessage(
      { type: 'hanui-preview-ask' },
      window.location.origin
    );
  }

  useEffect(() => {
    ask();
  }, []);

  return (
    <div
      className="relative overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800"
      // 폭을 지정해도 왼쪽에 붙인다. 가운데로 모으면 위아래 틀과 왼쪽 끝이
      // 어긋나, 같은 컴포넌트를 폭만 바꿔 비교하는 것이 눈에 안 들어온다.
      style={width ? { width } : undefined}
    >
      <iframe
        ref={ref}
        // `index.html`을 꼭 적는다. Next는 `public/`의 디렉터리 색인을 만들지
        // 않으므로 `/vue-preview/`는 `/vue-preview`로 308 되고 거기서 404다(실측).
        // 슬러그는 쿼리로 넘긴다 — 경로로 하면 Next가 자기 라우트로 본다.
        src={`/vue-preview/index.html?c=${encodeURIComponent(slug)}`}
        title={title}
        style={{ height }}
        className="block w-full border-0"
        onLoad={ask}
      />
    </div>
  );
}
