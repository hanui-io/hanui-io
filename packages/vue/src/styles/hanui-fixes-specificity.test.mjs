/**
 * hanui 보완 규칙이 **컴포넌트별 CSS보다 세게** 걸리는지 본다.
 *
 * 실행: node --test packages/vue/src/styles/hanui-fixes-specificity.test.mjs
 *       (빌드 후에만 의미가 있다 — dist를 읽는다)
 *
 * **왜 필요한가** — `_hanui-fixes.scss`는 `base.css`에 들어가고, 컴포넌트별
 * CSS(`styles/<슬러그>.css`)는 쓰는 쪽이 그 **뒤에** import한다(예제와 문서가 전부
 * 그 순서다). KRDS가 같은 속성을 같은 명시도로 두고 있으면 **순서가 승패를 가르고
 * KRDS가 이긴다.** 2026-12-23에 Accordion에서 실제로 겪었다 — 보완을 넣었는데
 * `max-height: 667px`가 그대로 남아 긴 내용이 계속 잘렸다.
 *
 * 그래서 그런 규칙은 선택자를 두 번 적어 한 단계 올린다(6번 Select, 11번 Accordion).
 * 이 검사는 **그 두 단계를 끝에서** 확인한다 — SCSS를 읽지 않고 빌드 결과를 본다.
 * 중간에 무엇이 바뀌든 사용자가 받는 파일이 기준이다.
 *
 * **이 검사가 못 보는 것** — 새로 추가되는 보완이 같은 함정에 빠지는지는 못 본다.
 * 아래 EXPECTED에 손으로 적은 것만 본다. 일반 규칙으로 만드는 일은 이슈로 뒀다.
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const DIST = join(here, '../../dist/styles');

/**
 * 순서와 무관해야 하는 보완들. `선택자`가 base.css에 있어야 하고,
 * 그 선택자는 해당 컴포넌트 CSS의 대응 규칙보다 명시도가 높아야 한다.
 */
const EXPECTED = [
  {
    이름: 'Accordion 펼침 높이 (11번)',
    slug: 'accordion',
    base선택자:
      '.krds-accordion.krds-accordion .accordion-item .accordion-collapse',
    krds선택자: '.krds-accordion .accordion-item .accordion-collapse',
  },
  {
    이름: 'StepIndicator 죽은 여백 변수 (12번)',
    slug: 'step-indicator',
    base선택자: '.krds-step-wrap.krds-step-wrap > li > span',
    krds선택자: '.krds-step-wrap > li > span',
  },
  {
    이름: 'Tag 삭제 버튼 터치 영역 (13번)',
    slug: 'tag',
    base선택자: '.krds-tag-wrap.krds-tag-wrap .krds-btn-tag .btn-delete',
    krds선택자: '.krds-tag-wrap .krds-btn-tag .btn-delete',
  },
  {
    이름: 'Switch 전환 끄기 (14번)',
    slug: 'switch',
    base선택자:
      '.krds-form-toggle-switch.krds-form-toggle-switch [type=checkbox] ~ label .switch-toggle',
    krds선택자:
      '.krds-form-toggle-switch [type=checkbox] ~ label .switch-toggle',
  },
  {
    이름: 'Select 비활성 글자색 (6번)',
    slug: 'select',
    base선택자: '.krds-form-select.krds-form-select',
    krds선택자: '.krds-form-select',
  },
];

/**
 * 선택자가 **그 자리에서 끝나는지** 본다. `includes`만 쓰면 다른 선택자의 앞부분에
 * 걸려 통과한다 — 2026-12-23에 실제로 그랬다. 14번 보완의 선택자를 한 번만 적도록
 * 망가뜨렸는데도 검사가 통과했다. 같은 그룹의 두 번째 선택자
 * (`… .switch-toggle > i`)가 첫 번째를 통째로 품고 있었기 때문이다.
 */
const hasSelector = (css, selector) =>
  new RegExp(`${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*[,{]`).test(
    css
  );

const read = (file) => {
  const path = join(DIST, file);
  if (!existsSync(path)) return null;
  return readFileSync(path, 'utf8');
};

describe('hanui 보완이 컴포넌트 CSS보다 세다 (빌드 후에만 확인)', () => {
  const base = read('base.css');

  test('base.css가 있다 — 없으면 아래 검사가 조용히 비어버린다', () => {
    assert.ok(
      base,
      'dist/styles/base.css가 없다. pnpm --filter @hanui/vue build 먼저.'
    );
    assert.ok(base.length > 10_000, `base.css가 ${base?.length}바이트뿐이다`);
  });

  test('확인할 항목이 있다', () => {
    assert.ok(EXPECTED.length >= 2);
  });

  for (const { 이름, slug, base선택자, krds선택자 } of EXPECTED) {
    test(`${이름} — base.css에 올린 명시도로 들어 있다`, () => {
      assert.ok(base, 'base.css 없음');
      assert.ok(
        hasSelector(base, base선택자),
        `base.css에 ${base선택자}가 없다 — 선택자를 두 번 적은 것이 풀렸는지 확인한다`
      );
    });

    test(`${이름} — 컴포넌트 CSS는 올리지 않은 선택자를 쓴다 (덮일 대상이 실재한다)`, () => {
      const component = read(`${slug}.css`);
      assert.ok(component, `dist/styles/${slug}.css가 없다`);
      assert.ok(
        hasSelector(component, krds선택자),
        `${slug}.css에 ${krds선택자}가 없다 — KRDS 쪽 선택자가 바뀌었다면 보완도 다시 본다`
      );
      assert.ok(
        !hasSelector(component, base선택자),
        `${slug}.css가 보완 선택자를 들고 있다 — 보완이 컴포넌트 CSS로 샜다`
      );
    });
  }

  /**
   * 규칙 **하나하나** 를 본다. 영역 전체에서 `max-height: none`을 찾으면
   * 둘 중 하나만 남아도 통과한다 — 처음에 그렇게 썼다가 변이가 안 잡혔다.
   */
  const ruleBody = (css, selector) => {
    const at = css.indexOf(`${selector} {`);
    assert.notEqual(at, -1, `${selector} 규칙이 없다`);
    const open = css.indexOf('{', at);
    const close = css.indexOf('}', open);
    return css.slice(open + 1, close);
  };

  test('접힌 쪽 규칙이 max-height를 풀고 grid로 연다', () => {
    assert.ok(base, 'base.css 없음');
    const body = ruleBody(
      base,
      '.krds-accordion.krds-accordion .accordion-item .accordion-collapse'
    );
    assert.match(
      body,
      /max-height:\s*none/,
      'max-height: none이 없다 — KRDS의 max-height: 0이 살아난다'
    );
    assert.match(body, /grid-template-rows:\s*0fr/, '접힌 쪽 0fr이 없다');
  });

  test('펼친 쪽 규칙도 max-height를 푼다 — 여기가 100vh로 잘리던 자리다', () => {
    assert.ok(base, 'base.css 없음');
    const body = ruleBody(
      base,
      '.krds-accordion.krds-accordion .accordion-item.active .accordion-collapse'
    );
    assert.match(
      body,
      /max-height:\s*none/,
      'max-height: none이 없다 — KRDS의 max-height: 100vh가 살아나 긴 내용이 잘린다'
    );
    assert.match(body, /grid-template-rows:\s*1fr/, '펼친 쪽 1fr이 없다');
  });

  test('단계 표시기의 padding-right가 제 변수를 읽는다 (12번)', () => {
    assert.ok(base, 'base.css 없음');
    const body = ruleBody(base, '.krds-step-wrap.krds-step-wrap > li > span');
    assert.match(
      body,
      /padding-right:\s*var\(--krds-step--padding-txt-right\)/,
      'padding-right가 제 변수를 안 읽는다 — KRDS는 위쪽 여백 변수를 읽어 모바일에서 20px가 남는다'
    );
  });

  test('긴 단계명이 1023px 이하에서 줄바꿈한다 — 가로 스크롤을 막는 자리다', () => {
    assert.ok(base, 'base.css 없음');
    const body = ruleBody(
      base,
      '.krds-step-wrap.krds-step-wrap > li .step-tit'
    );
    assert.match(
      body,
      /white-space:\s*normal/,
      'white-space: normal이 없다 — KRDS의 nowrap이 살아나 칸이 글자만큼 벌어진다'
    );
    assert.match(body, /word-break:\s*keep-all/, '한국어 단어가 잘린다');
  });

  test('태그 삭제 버튼의 터치 영역이 24px이다 (13번)', () => {
    assert.ok(base, 'base.css 없음');
    const body = ruleBody(
      base,
      '.krds-tag-wrap.krds-tag-wrap .krds-btn-tag .btn-delete::after'
    );
    assert.match(
      body,
      /width:\s*2\.4rem/,
      '넓힌 영역의 가로가 24px이 아니다 — 버튼 상자는 16px뿐이다'
    );
    assert.match(body, /height:\s*2\.4rem/, '넓힌 영역의 세로가 24px이 아니다');
    assert.match(
      body,
      /position:\s*absolute/,
      'absolute가 아니면 상자를 넘어 넓어지지 않는다'
    );
  });

  test('토글 스위치의 포커스 테두리가 CSS로 난다 (14번)', () => {
    assert.ok(base, 'base.css 없음');
    const body = ruleBody(
      base,
      '.krds-form-toggle-switch.krds-form-toggle-switch [type=checkbox]:focus-visible ~ label'
    );
    assert.match(
      body,
      /box-shadow:\s*var\(--krds-box-shadow-outline-inset\)/,
      '포커스 테두리가 없다 — KRDS는 JS가 붙이는 .focus 클래스에만 걸어 둬서 탭으로 들어가도 표시가 안 난다'
    );
  });

  test('움직임을 줄여 달라면 스위치 전환을 끈다 (14번)', () => {
    assert.ok(base, 'base.css 없음');
    const at = base.indexOf('@media (prefers-reduced-motion: reduce)');
    assert.notEqual(at, -1, 'prefers-reduced-motion 블록이 없다');
    const 스위치블록 = base
      .slice(at)
      .match(
        /@media \(prefers-reduced-motion: reduce\) \{[^@]*?krds-form-toggle-switch[^@]*?\n\}/s
      );
    assert.ok(
      스위치블록,
      '스위치를 다루는 prefers-reduced-motion 블록이 없다 — 0.4s 전환이 그대로 돈다'
    );
    assert.match(
      스위치블록[0],
      /transition:\s*none/,
      'transition: none이 없다'
    );
    // 선택자가 둘(트랙, 손잡이)이고 **둘 다** 올라가 있어야 한다.
    // 하나만 올리면 나머지는 switch.css의 0.4s에 순서로 진다.
    const 올린선택자 = 스위치블록[0].match(
      /\.krds-form-toggle-switch\.krds-form-toggle-switch/g
    );
    assert.equal(
      올린선택자?.length,
      2,
      '트랙과 손잡이 중 한쪽만 선택자를 두 번 적었다 — 나머지는 컴포넌트 CSS에 순서로 진다'
    );
  });

  test('접힌 쪽은 아래 여백도 0이다 — 안 그러면 항목마다 빈 칸이 남는다', () => {
    assert.ok(base, 'base.css 없음');
    const body = ruleBody(
      base,
      '.krds-accordion.krds-accordion .accordion-item .accordion-collapse > *'
    );
    assert.match(body, /padding-bottom:\s*0/, 'padding-bottom: 0이 없다');
    assert.match(
      body,
      /min-height:\s*0/,
      'min-height: 0이 없다 — 0fr로 안 접힌다'
    );
  });
});
