import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { axe } from '../../test/setup';
import Tab from './Tab.vue';

const items = [
  { label: '타이틀 1', value: 'a' },
  { label: '타이틀 2', value: 'b' },
  { label: '타이틀 3', value: 'c' },
];

const make = (props = {}, opts = {}) =>
  mount(Tab, {
    props: { items, modelValue: 'a', label: '편집 방식', ...props },
    ...opts,
  });

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Tab 구조 (KRDS tab.html 기준)', () => {
  it('.krds-tab-area > .tab.line > ul[role=tablist] + .tab-conts-wrap', () => {
    const w = make();
    expect(w.classes()).toContain('krds-tab-area');
    expect(w.get('.tab').classes()).toContain('line');
    expect(w.get('ul').attributes('role')).toBe('tablist');
    expect(w.find('.tab-conts-wrap').exists()).toBe(true);
  });

  it('패널은 section.tab-conts이고 선택된 것만 .active', () => {
    const w = make();
    const panels = w.findAll('.tab-conts');
    expect(panels).toHaveLength(3);
    expect(panels[0].classes()).toContain('active');
    expect(panels[1].classes()).not.toContain('active');
  });

  it('li에도 .active가 붙는다 — KRDS CSS가 이걸로 그린다', () => {
    const w = make();
    expect(w.findAll('li')[0].classes()).toContain('active');
  });

  it('full·layer 클래스가 KRDS 이름과 같다', () => {
    const w = make({ full: true, layer: true });
    expect(w.classes()).toContain('layer');
    expect(w.get('.tab').classes()).toContain('full');
  });

  // KRDS 원본 HTML은 `tab line full` 한 조합만 쓴다. 탭 전체를 가로지르는
  // 회색 기준선이 `.tab.line.full .btn-tab`의 border-bottom에서만 나오므로,
  // 기본값이 full이 아니면 원본에 없는 모양이 기본이 된다.
  // 기본값은 눈에 안 보이는 약속이라 검사로 묶어 둔다.
  it('아무 것도 안 주면 KRDS 기준 조합(tab line full)이다', () => {
    const w = make();
    const classes = w.get('.tab').classes();
    expect(classes).toContain('line');
    expect(classes).toContain('full');
  });

  it('full을 끌 수 있다 — 탭이 많고 화면이 좁을 때 쓴다', () => {
    const w = make({ full: false });
    expect(w.get('.tab').classes()).not.toContain('full');
    expect(w.get('.tab').classes()).toContain('line');
  });

  // 이슈 #124. KRDS는 **선택된 탭을 구별하는 `.active` 규칙을 `.line`과 `.fill`
  // 안에만** 둔다(`_tab.scss:125-131`, `:176-183`). 둘 중 하나도 안 붙으면
  // 고른 탭이 나머지와 똑같이 보이는데, **마크업도 테스트도 멀쩡해 보인다** —
  // 클래스 하나가 빠졌을 뿐이라 렌더도 ARIA도 통과한다.
  describe('모양(variant) — .line / .fill 중 하나는 항상 붙는다 (#124)', () => {
    it('variant="fill"이면 .fill이 붙고 .line은 안 붙는다', () => {
      const classes = make({ variant: 'fill' }).get('.tab').classes();
      expect(classes).toContain('fill');
      expect(classes).not.toContain('line');
    });

    it('fill도 full과 조합된다 — KRDS가 li 모서리 처리를 .fill.full에 둔다', () => {
      // `_tab.scss:133-160`이 first/last-of-type 모서리와 border-left:none을 그린다.
      const classes = make({ variant: 'fill', full: true })
        .get('.tab')
        .classes();
      expect(classes).toContain('fill');
      expect(classes).toContain('full');
    });

    it.each([['line'], ['fill']] as const)(
      'variant="%s"에서도 고른 탭에 .active가 그대로 붙는다',
      (variant) => {
        const w = make({ variant, modelValue: 'b' });
        const items = w.findAll('ul[role=tablist] > li');
        expect(items[1].classes()).toContain('active');
        expect(items[0].classes()).not.toContain('active');
      }
    );

    it('어떤 조합으로도 .line/.fill 없는 탭은 나오지 않는다', () => {
      // 선택 표시가 통째로 사라지는 상태를 못 만들게 막는 검사다.
      for (const p of [
        {},
        { full: false },
        { layer: true },
        { line: false },
        { line: true },
        { variant: 'line' as const },
        { variant: 'fill' as const, full: false },
      ]) {
        const classes = make(p).get('.tab').classes();
        expect(
          classes.includes('line') || classes.includes('fill'),
          `${JSON.stringify(p)} → ${classes.join(' ')}`
        ).toBe(true);
      }
    });

    it('line은 받아주되 화면을 바꾸지 않는다 — line:false도 .line이 그대로 붙는다', () => {
      // 예전엔 여기서 `.tab.full`만 남아 선택 표시가 사라졌다.
      expect(make({ line: false }).get('.tab').classes()).toContain('line');
      expect(
        make({ line: false, variant: 'fill' }).get('.tab').classes()
      ).toContain('fill');
    });

    it('line을 주면 개발 중 경고가 뜬다 — 조용히 무시하면 모양이 바뀐 걸 모른다', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      make({ line: false });
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('line은 더 이상')
      );
      warn.mockClear();
      make({ variant: 'fill' });
      expect(warn).not.toHaveBeenCalled();
      warn.mockRestore();
    });
  });
});

describe('Tab — 원본 결함 ①②: role=tab을 초점 받는 요소로', () => {
  it('role=tab이 button에 있다 (원본은 li에 뒀다)', () => {
    const w = make();
    const btn = w.get('button.btn-tab');
    expect(btn.attributes('role')).toBe('tab');
    expect(w.findAll('li')[0].attributes('role')).toBe('presentation');
  });

  it('aria-selected·aria-controls도 button에 있다', () => {
    const w = make();
    const btns = w.findAll('button.btn-tab');
    expect(btns[0].attributes('aria-selected')).toBe('true');
    expect(btns[1].attributes('aria-selected')).toBe('false');
    expect(btns[0].attributes('aria-controls')).toBe(
      w.findAll('.tab-conts')[0].attributes('id')
    );
  });

  it('숨긴 "선택됨" 글자를 끼워 넣지 않는다 — aria-selected가 그대로 읽힌다', () => {
    // 원본은 초점이 button이라 aria-selected가 안 읽혀 i.sr-only "선택됨"을 넣는다.
    // 역할을 바로잡았으므로 그 우회가 필요 없다.
    const w = make();
    expect(w.get('button.btn-tab').text()).toBe('타이틀 1');
    expect(w.find('.btn-tab .sr-only').exists()).toBe(false);
  });

  it('패널이 aria-labelledby로 탭과 이어진다', () => {
    const w = make();
    const tabId = w.findAll('button.btn-tab')[1].attributes('id');
    expect(w.findAll('.tab-conts')[1].attributes('aria-labelledby')).toBe(
      tabId
    );
  });
});

describe('Tab — 원본 결함 ③: 방향키·Home·End·순환', () => {
  it('ArrowRight로 다음 탭', async () => {
    const w = make();
    await w
      .findAll('button.btn-tab')[0]
      .trigger('keydown', { key: 'ArrowRight' });
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['b']);
  });

  it('ArrowLeft로 이전 탭 — 원본은 preventDefault가 빠져 있었다', async () => {
    const w = make({ modelValue: 'b' });
    await w
      .findAll('button.btn-tab')[1]
      .trigger('keydown', { key: 'ArrowLeft' });
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['a']);
  });

  it('끝에서 ArrowRight면 처음으로 돈다 — 원본엔 순환이 없다', async () => {
    const w = make({ modelValue: 'c' });
    await w
      .findAll('button.btn-tab')[2]
      .trigger('keydown', { key: 'ArrowRight' });
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['a']);
  });

  it('처음에서 ArrowLeft면 끝으로 돈다', async () => {
    const w = make();
    await w
      .findAll('button.btn-tab')[0]
      .trigger('keydown', { key: 'ArrowLeft' });
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['c']);
  });

  it('Home·End가 동작한다 — 원본엔 없다', async () => {
    const w = make({ modelValue: 'b' });
    await w.findAll('button.btn-tab')[1].trigger('keydown', { key: 'Home' });
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['a']);

    const w2 = make({ modelValue: 'b' });
    await w2.findAll('button.btn-tab')[1].trigger('keydown', { key: 'End' });
    expect(w2.emitted('update:modelValue')?.[0]).toEqual(['c']);
  });

  it('비활성 탭은 건너뛴다', async () => {
    const w = mount(Tab, {
      props: {
        label: 'L',
        modelValue: 'a',
        items: [
          { label: '1', value: 'a' },
          { label: '2', value: 'b', disabled: true },
          { label: '3', value: 'c' },
        ],
      },
    });
    await w
      .findAll('button.btn-tab')[0]
      .trigger('keydown', { key: 'ArrowRight' });
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['c']);
  });

  it('다른 키는 가로채지 않는다', async () => {
    const w = make();
    await w.findAll('button.btn-tab')[0].trigger('keydown', { key: 'a' });
    expect(w.emitted('update:modelValue')).toBeUndefined();
  });
});

describe('Tab — 원본 결함 ④: roving tabindex', () => {
  it('선택된 탭만 tabindex=0, 나머지는 -1', () => {
    const w = make({ modelValue: 'b' });
    const tabindexes = w
      .findAll('button.btn-tab')
      .map((b) => b.attributes('tabindex'));
    expect(tabindexes).toEqual(['-1', '0', '-1']);
  });
});

describe('Tab 선택', () => {
  it('클릭하면 값을 올린다', async () => {
    const w = make();
    await w.findAll('button.btn-tab')[2].trigger('click');
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['c']);
  });

  it('비활성 탭은 클릭해도 올리지 않는다', async () => {
    const w = mount(Tab, {
      props: {
        label: 'L',
        modelValue: 'a',
        items: [
          { label: '1', value: 'a' },
          { label: '2', value: 'b', disabled: true },
        ],
      },
    });
    await w.findAll('button.btn-tab')[1].trigger('click');
    expect(w.emitted('update:modelValue')).toBeUndefined();
  });

  it('value가 없으면 순번을 값으로 쓴다', async () => {
    const w = mount(Tab, {
      props: {
        label: 'L',
        items: [{ label: '1' }, { label: '2' }],
        modelValue: 0,
      },
    });
    await w.findAll('button.btn-tab')[1].trigger('click');
    expect(w.emitted('update:modelValue')?.[0]).toEqual([1]);
  });

  it('modelValue가 목록에 없으면 비활성 아닌 첫 탭을 고른다', () => {
    const w = make({ modelValue: '없는값' });
    expect(w.findAll('button.btn-tab')[0].attributes('aria-selected')).toBe(
      'true'
    );
  });
});

describe('Tab 접근성', () => {
  it('선택되지 않은 패널은 hidden이다', () => {
    const w = make();
    const panels = w.findAll('.tab-conts');
    expect(panels[0].attributes('hidden')).toBeUndefined();
    expect(panels[1].attributes('hidden')).toBeDefined();
  });

  it('items가 비면 개발 중 경고한다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(Tab, { props: { items: [], label: 'L' } });
    expect(warn).toHaveBeenCalled();
  });

  it('axe 위반이 없다', async () => {
    const w = make(
      {},
      { attachTo: document.body, slots: { panel: '<p>내용</p>' } }
    );
    expect(await axe(w.element)).toHaveNoViolations();
    w.unmount();
  });
});

describe('Tab line 끄기 (2026-12-08 KRDS 대조에서 찾음)', () => {
  // KRDS는 선택된 탭의 `.active` 규칙을 `.tab.line`과 `.tab.fill` 안에만 둔다
  // (_tab.scss:125-131, :176-183). 이 컴포넌트는 .fill을 내지 않으므로
  // line을 끄면 `.tab.full`만 남고 고른 탭이 나머지와 똑같이 보인다.
  it('line을 끄면 개발 중 경고한다 — 선택 표시가 사라진다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(Tab, {
      props: {
        items: [{ label: '하나' }, { label: '둘' }],
        label: 'L',
        line: false,
      },
    });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('line을 끄면'));
  });

  it('기본값(line 켜짐)에는 경고하지 않는다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(Tab, {
      props: { items: [{ label: '하나' }, { label: '둘' }], label: 'L' },
    });
    expect(warn).not.toHaveBeenCalled();
  });

  it('full만 꺼도 경고하지 않는다 — KRDS에 있는 조합이다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(Tab, {
      props: {
        items: [{ label: '하나' }, { label: '둘' }],
        label: 'L',
        full: false,
      },
    });
    expect(warn).not.toHaveBeenCalled();
  });
});

describe('v-model 없이 쓸 때 (2026-12-08 접근성 리뷰 7번)', () => {
  const mountBare = () =>
    mount(Tab, { props: { items }, attachTo: document.body });

  it('ArrowRight면 선택과 tabindex가 함께 따라온다', async () => {
    const wrapper = mountBare();
    const tabs = wrapper.findAll('[role="tab"]');
    await tabs[0]!.trigger('keydown', { key: 'ArrowRight' });

    expect(tabs[1]!.attributes('aria-selected')).toBe('true');
    expect(tabs[0]!.attributes('aria-selected')).toBe('false');
    expect(tabs[1]!.attributes('tabindex')).toBe('0');
    expect(tabs[0]!.attributes('tabindex')).toBe('-1');
    wrapper.unmount();
  });

  it('패널도 함께 바뀐다', async () => {
    const wrapper = mountBare();
    const tabs = wrapper.findAll('[role="tab"]');
    await tabs[0]!.trigger('keydown', { key: 'ArrowRight' });

    const shown = wrapper
      .findAll('[role="tabpanel"]')
      // hidden은 있으면 빈 문자열("")이라 !p.attributes(...)로는 못 거른다
      .filter((p) => p.attributes('hidden') === undefined);
    expect(shown).toHaveLength(1);
    expect(shown[0]!.attributes('id')).toBe(
      tabs[1]!.attributes('aria-controls')
    );
    wrapper.unmount();
  });

  it('클릭으로도 선택이 남는다', async () => {
    const wrapper = mountBare();
    const tabs = wrapper.findAll('[role="tab"]');
    await tabs[1]!.trigger('click');
    expect(tabs[1]!.attributes('aria-selected')).toBe('true');
    wrapper.unmount();
  });

  it('밖에서 v-model을 주면 그쪽이 이긴다', async () => {
    const wrapper = mount(Tab, {
      props: { items, modelValue: 'a' },
      attachTo: document.body,
    });
    const tabs = wrapper.findAll('[role="tab"]');
    await tabs[0]!.trigger('keydown', { key: 'ArrowRight' });
    // emit은 보내지만 modelValue가 안 바뀌었으니 선택은 그대로다
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b']);
    expect(tabs[0]!.attributes('aria-selected')).toBe('true');
    wrapper.unmount();
  });
});
