/** 실행: node --test apps/docs/src/lib/page-nav-active.test.mjs */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { activeHeadingId } from './page-nav-active.mjs';

const BAND_TOP = 80;

// 2026-12-08 실측값으로 만든 틀 — 띠 80~163px, 첫 h2가 408px.
// 이 간격이 #127의 원인이다. 첫 제목이 띠보다 아래라 맨 위에서는 아무것도 교차하지
// 않고, 교차 '사건'을 쌓는 방식이면 직전 값이 그대로 남는다.
const page = (scrollY) =>
  [
    { id: 'overview', docTop: 408 },
    { id: 'installation', docTop: 1200 },
    { id: 'usage', docTop: 2100 },
    { id: 'examples', docTop: 3000 },
    { id: 'accessibility', docTop: 4100 },
  ].map(({ id, docTop }) => ({ id, top: docTop - scrollY }));

describe('activeHeadingId (#127)', () => {
  it('맨 위에서는 첫 항목이다 — 첫 제목이 띠보다 아래에 있어도', () => {
    // 여기가 결함의 자리였다. 첫 제목 top=408 > 80이라 "지난" 제목이 하나도 없다.
    assert.equal(activeHeadingId(page(0), BAND_TOP), 'overview');
  });

  it('내려가면 경계를 지난 마지막 제목이다', () => {
    // installation(1200)이 80까지 오려면 1120px 내려야 한다.
    assert.equal(activeHeadingId(page(1120), BAND_TOP), 'installation');
    assert.equal(activeHeadingId(page(2020), BAND_TOP), 'usage');
    assert.equal(activeHeadingId(page(4020), BAND_TOP), 'accessibility');
  });

  it('맨 위로 되돌리면 다시 첫 항목이다 — 이것이 #127의 증상이었다', () => {
    // 같은 함수에 같은 위치를 주면 같은 답이 나온다. 되돌아온 것이 예외가 아니다.
    const down = activeHeadingId(page(4020), BAND_TOP);
    const backUp = activeHeadingId(page(0), BAND_TOP);
    assert.equal(down, 'accessibility');
    assert.equal(backUp, 'overview');
  });

  it('지나온 경로와 무관하게 위치만으로 정해진다', () => {
    // 상태를 쌓지 않는다는 것을 성질로 고정한다 — 순서를 섞어도 같은 답이다.
    const ys = [0, 4020, 1120, 0, 2020, 0];
    const first = ys.map((y) => activeHeadingId(page(y), BAND_TOP));
    const second = [...ys]
      .reverse()
      .map((y) => activeHeadingId(page(y), BAND_TOP));
    assert.deepEqual(first, [...second].reverse());
  });

  it('제목이 경계에 정확히 걸치면 지난 것으로 본다', () => {
    const at = [
      { id: 'a', top: 80 },
      { id: 'b', top: 500 },
    ];
    assert.equal(activeHeadingId(at, BAND_TOP), 'a');
    const just = [
      { id: 'a', top: 81 },
      { id: 'b', top: 500 },
    ];
    assert.equal(activeHeadingId(just, BAND_TOP), 'a'); // 하나도 안 지났으면 첫 항목
  });

  it('맨 아래로 내려 제목이 전부 화면 위로 나가도 마지막 항목이다', () => {
    const allAbove = [
      { id: 'a', top: -900 },
      { id: 'b', top: -400 },
      { id: 'c', top: -100 },
    ];
    assert.equal(activeHeadingId(allAbove, BAND_TOP), 'c');
  });

  it('제목이 없으면 빈 문자열 — 목차를 그리지 않는 쪽이다', () => {
    assert.equal(activeHeadingId([], BAND_TOP), '');
    assert.equal(activeHeadingId(undefined, BAND_TOP), '');
  });
});
