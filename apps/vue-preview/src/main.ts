/**
 * 미리보기 한 칸을 그린다. 문서 페이지의 iframe이 `?c=<슬러그>`로 들어온다.
 *
 * 예제를 **lazy**로 받는 이유 — 정적 import로 모으면 번들 하나에 27개 컴포넌트의
 * CSS가 들어가, 버튼 하나를 보려고 KRDS 전체를 받는다. `import.meta.glob`의
 * 기본(lazy)은 예제마다 JS·CSS 청크를 따로 뽑는다.
 */
import { createApp, type Component } from 'vue';

// 미리보기 틀의 공통 여백. 예제마다 적지 않는다 — preview.css 주석 참고
import './preview.css';

const examples = import.meta.glob<{ default: Component }>('./examples/*.vue');

const slug = new URLSearchParams(location.search).get('c') ?? '';
const key = `./examples/${slug}.vue`;
const el = document.getElementById('app');

/**
 * 바깥 문서에 높이를 알린다. iframe은 내용 높이를 스스로 못 맞춘다 —
 * 고정 높이로 두면 탭을 눌러 내용이 길어질 때 잘린다.
 *
 * **`documentElement.scrollHeight`를 쓰지 않는다.** 그 값은 viewport보다 작아지지
 * 않아서, iframe이 이미 가진 높이를 그대로 되돌려준다. 그러면 높이가 처음 값에
 * 영원히 멈춘다(실측: 내용 153px인데 469를 보고했고, iframe 안에서는 160을 보고했다).
 * 내용 요소만 재고 body 바깥 여백을 더한다.
 *
 * targetOrigin을 `'*'`로 두지 않는다. 이 틀은 docs의 `public/`에서 나가므로
 * 부모와 같은 출처다. 좁혀 두면 다른 사이트가 이 틀을 감싸도 치수가 새지 않는다.
 */
function reportHeight() {
  if (!el) return;
  const style = getComputedStyle(document.body);
  const margins =
    (parseFloat(style.marginTop) || 0) + (parseFloat(style.marginBottom) || 0);
  const height = Math.ceil(el.getBoundingClientRect().height + margins);
  parent.postMessage(
    { type: 'hanui-preview-height', slug, height },
    location.origin
  );
}

function watchHeight() {
  // 탭 전환·아코디언처럼 높이가 바뀌는 컴포넌트가 있다. 한 번만 재면 잘린다.
  // documentElement가 아니라 내용 요소를 본다 — 위 reportHeight와 같은 이유다.
  new ResizeObserver(reportHeight).observe(el as Element);

  // 부모가 물어보면 다시 답한다. **이게 없으면 높이가 기본값에 멈춘다(실측)** —
  // 이 틀이 먼저 뜨고 부모의 React가 나중에 하이드레이션되면, 처음 보낸 치수를
  // 받을 리스너가 아직 없다. ResizeObserver는 크기가 다시 바뀔 때까지 안 울린다.
  addEventListener('message', (event) => {
    if (event.origin !== location.origin) return;
    if ((event.data as { type?: string } | null)?.type !== 'hanui-preview-ask')
      return;
    reportHeight();
  });

  reportHeight();
}

if (!el) {
  throw new Error('#app이 없습니다. index.html을 확인하세요.');
} else if (!examples[key]) {
  // 문서에서 아직 예제를 안 만든 슬러그를 가리킨 경우. 조용히 빈 칸으로 두면
  // 왜 비었는지 알 수 없어 디버깅이 길어진다.
  el.textContent = slug
    ? `미리보기 예제가 없습니다: src/examples/${slug}.vue`
    : '미리보기 대상이 지정되지 않았습니다 (?c=<슬러그>).';
  el.setAttribute(
    'style',
    'margin:0;padding:16px;font:14px/1.6 system-ui,sans-serif;color:#767676'
  );
  watchHeight();
} else {
  examples[key]().then((mod) => {
    createApp(mod.default).mount(el);
    watchHeight();
  });
}
