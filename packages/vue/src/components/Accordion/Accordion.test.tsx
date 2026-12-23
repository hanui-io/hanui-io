import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { axe } from '../../test/setup';
import Accordion from './Accordion.vue';

const items = [
  { title: '신청 방법', value: 'a' },
  { title: '구비 서류', value: 'b' },
  { title: '처리 기간', value: 'c' },
];

const make = (props = {}, opts = {}) =>
  mount(Accordion, { props: { items, ...props }, ...opts });

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Accordion 구조 (KRDS accordion.html 기준)', () => {
  it('.krds-accordion > .accordion-item > .accordion-header > button.btn-accordion', () => {
    const w = make();
    expect(w.classes()).toContain('krds-accordion');
    const first = w.findAll('.accordion-item')[0];
    expect(first.find('.accordion-header').exists()).toBe(true);
    expect(first.get('.accordion-header button').classes()).toContain(
      'btn-accordion'
    );
  });

  it('패널은 .accordion-collapse.collapse > .accordion-body', () => {
    const w = make();
    const panel = w.get('.accordion-collapse');
    expect(panel.classes()).toContain('collapse');
    expect(panel.find('.accordion-body').exists()).toBe(true);
  });

  it('항목 수만큼 그린다', () => {
    expect(make().findAll('.accordion-item')).toHaveLength(3);
  });

  it('펼친 항목은 item과 button 양쪽에 .active — KRDS CSS가 둘 다 쓴다', () => {
    // _accordion.scss:69(.btn-accordion.active), :94(.accordion-item.active)
    const w = make({ modelValue: 'b' });
    const items_ = w.findAll('.accordion-item');
    expect(items_[1].classes()).toContain('active');
    expect(items_[1].get('button').classes()).toContain('active');
    expect(items_[0].classes()).not.toContain('active');
    expect(items_[0].get('button').classes()).not.toContain('active');
  });

  it("variant='line'이면 .type-line (accordion_line.html)", () => {
    expect(make({ variant: 'line' }).classes()).toContain('type-line');
    expect(make().classes()).not.toContain('type-line');
  });
});

describe('aria-expanded — 원본 HTML에 없던 것 (결함 ②)', () => {
  it('접힌 항목은 false, 펼친 항목은 true', () => {
    const w = make({ modelValue: 'a' });
    const buttons = w.findAll('.btn-accordion');
    expect(buttons[0].attributes('aria-expanded')).toBe('true');
    expect(buttons[1].attributes('aria-expanded')).toBe('false');
  });

  it('눌러서 펼치면 aria-expanded가 따라간다', async () => {
    const w = make();
    const button = w.findAll('.btn-accordion')[1];
    expect(button.attributes('aria-expanded')).toBe('false');
    await button.trigger('click');
    expect(button.attributes('aria-expanded')).toBe('true');
  });

  it('모든 항목이 aria-expanded를 갖는다 — 하나라도 빠지면 상태가 안 읽힌다', () => {
    const w = make();
    for (const button of w.findAll('.btn-accordion')) {
      expect(button.attributes('aria-expanded')).toMatch(/^(true|false)$/);
    }
  });
});

describe('id 연결 — 원본 스크립트가 덮어쓰던 것 (결함 ③)', () => {
  it('button.aria-controls가 자기 패널 id를 가리킨다', () => {
    const w = make();
    const buttons = w.findAll('.btn-accordion');
    const panels = w.findAll('.accordion-collapse');
    buttons.forEach((button, i) => {
      expect(button.attributes('aria-controls')).toBe(
        panels[i].attributes('id')
      );
    });
  });

  it('패널.aria-labelledby가 자기 버튼 id를 가리킨다', () => {
    const w = make();
    const buttons = w.findAll('.btn-accordion');
    const panels = w.findAll('.accordion-collapse');
    panels.forEach((panel, i) => {
      expect(panel.attributes('aria-labelledby')).toBe(
        buttons[i].attributes('id')
      );
    });
  });

  it('id는 항목마다 다르다', () => {
    const w = make();
    const ids = w.findAll('.btn-accordion').map((b) => b.attributes('id'));
    expect(new Set(ids).size).toBe(3);
  });

  it('펼쳤다 접어도 id가 바뀌지 않는다 — 원본은 재초기화 때 난수로 다시 매겼다', async () => {
    const w = make();
    const before = w.get('.btn-accordion').attributes('id');
    await w.get('.btn-accordion').trigger('click');
    await w.get('.btn-accordion').trigger('click');
    expect(w.get('.btn-accordion').attributes('id')).toBe(before);
  });

  it('패널에 role=region이 있다', () => {
    expect(make().get('.accordion-collapse').attributes('role')).toBe('region');
  });
});

describe('제목 단계 (결함 ④ — 원본은 h5로 박혀 있다)', () => {
  it('기본은 h3', () => {
    expect(make().findAll('h3.accordion-header')).toHaveLength(3);
  });

  it.each([2, 4, 5, 6] as const)('headingLevel=%i이면 h%i', (level) => {
    const w = make({ headingLevel: level });
    expect(w.findAll(`h${level}.accordion-header`)).toHaveLength(3);
  });

  it('단계를 바꿔도 .accordion-header 클래스는 그대로다 — 모양이 여기 걸려 있다', () => {
    const w = make({ headingLevel: 6 });
    expect(w.get('.accordion-header').element.tagName).toBe('H6');
    expect(w.get('.accordion-header').classes()).toContain('accordion-header');
  });
});

describe('펼침 동작', () => {
  it('기본은 하나만 펼쳐진다 (KRDS singleOpen)', async () => {
    const w = make();
    const buttons = w.findAll('.btn-accordion');
    await buttons[0].trigger('click');
    await buttons[1].trigger('click');
    const open = w
      .findAll('.accordion-item')
      .map((item) => item.classes().includes('active'));
    expect(open).toEqual([false, true, false]);
  });

  it('multiple이면 여럿이 함께 펼쳐진다 (KRDS multiOpen)', async () => {
    const w = make({ multiple: true });
    const buttons = w.findAll('.btn-accordion');
    await buttons[0].trigger('click');
    await buttons[2].trigger('click');
    const open = w
      .findAll('.accordion-item')
      .map((item) => item.classes().includes('active'));
    expect(open).toEqual([true, false, true]);
  });

  it('펼친 항목을 다시 누르면 접힌다', async () => {
    const w = make();
    const button = w.get('.btn-accordion');
    await button.trigger('click');
    expect(w.get('.accordion-item').classes()).toContain('active');
    await button.trigger('click');
    expect(w.get('.accordion-item').classes()).not.toContain('active');
  });

  it('v-model 없이도 펼쳐진다 — 내부 상태가 받는다', async () => {
    const w = make();
    await w.get('.btn-accordion').trigger('click');
    expect(w.get('.accordion-item').classes()).toContain('active');
  });

  it('단일 모드는 값 하나를, multiple은 배열을 내보낸다', async () => {
    const single = make();
    await single.findAll('.btn-accordion')[1].trigger('click');
    expect(single.emitted('update:modelValue')?.at(-1)).toEqual(['b']);

    const multi = make({ multiple: true });
    await multi.findAll('.btn-accordion')[1].trigger('click');
    expect(multi.emitted('update:modelValue')?.at(-1)).toEqual([['b']]);
  });

  it('단일 모드에서 전부 접으면 null을 내보낸다', async () => {
    const w = make({ modelValue: 'a' });
    await w.get('.btn-accordion').trigger('click');
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([null]);
  });

  it('배열을 주면 단일 모드에서도 배열로 읽는다', () => {
    const w = make({ modelValue: ['a', 'c'] });
    const open = w
      .findAll('.accordion-item')
      .map((item) => item.classes().includes('active'));
    expect(open).toEqual([true, false, true]);
  });

  it('value가 없으면 순번을 값으로 쓴다', async () => {
    const w = mount(Accordion, {
      props: { items: [{ title: '하나' }, { title: '둘' }] },
    });
    await w.findAll('.btn-accordion')[1].trigger('click');
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([1]);
  });

  it('disabled 항목은 눌러도 안 펼쳐지고 button도 disabled다', async () => {
    const w = make({
      items: [items[0], { title: '안내 준비 중', value: 'x', disabled: true }],
    });
    const button = w.findAll('.btn-accordion')[1];
    expect(button.attributes('disabled')).toBeDefined();
    await button.trigger('click');
    expect(w.findAll('.accordion-item')[1].classes()).not.toContain('active');
  });
});

describe('키보드 (결함 ⑤ — 원본에 없다)', () => {
  it.each([
    ['ArrowDown', 0, 1],
    ['ArrowDown', 2, 0],
    ['ArrowUp', 1, 0],
    ['ArrowUp', 0, 2],
    ['Home', 2, 0],
    ['End', 0, 2],
  ])('%s: %i번에서 %i번으로 옮긴다', async (key, from, to) => {
    const w = mount(Accordion, {
      props: { items },
      attachTo: document.body,
    });
    const buttons = w.findAll('.btn-accordion');
    await buttons[from].trigger('keydown', { key });
    await w.vm.$nextTick();
    expect(document.activeElement).toBe(buttons[to].element);
    w.unmount();
  });

  it('방향키는 펼치지 않는다 — 이동만 한다', async () => {
    const w = make({ attachTo: document.body });
    await w
      .findAll('.btn-accordion')[0]
      .trigger('keydown', { key: 'ArrowDown' });
    await w.vm.$nextTick();
    expect(
      w.findAll('.accordion-item').some((i) => i.classes().includes('active'))
    ).toBe(false);
    w.unmount();
  });

  it('disabled 항목은 건너뛴다', async () => {
    const w = mount(Accordion, {
      props: {
        items: [
          items[0],
          { title: '건너뜀', value: 'x', disabled: true },
          items[2],
        ],
      },
      attachTo: document.body,
    });
    const buttons = w.findAll('.btn-accordion');
    await buttons[0].trigger('keydown', { key: 'ArrowDown' });
    await w.vm.$nextTick();
    expect(document.activeElement).toBe(buttons[2].element);
    w.unmount();
  });

  it('다른 키는 가로채지 않는다', async () => {
    const w = make();
    const event = { key: 'ArrowRight' };
    await w.get('.btn-accordion').trigger('keydown', event);
    // 아무 일도 없어야 한다 — 펼쳐지지도, 오류도 없다
    expect(
      w.findAll('.accordion-item').some((i) => i.classes().includes('active'))
    ).toBe(false);
  });
});

describe('개발 중 경고', () => {
  it('items가 비면 알린다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(Accordion, { props: { items: [] } });
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('items가 비어 있습니다')
    );
  });

  it('value가 겹치면 알린다 — 같이 펼쳐진다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(Accordion, {
      props: {
        items: [
          { title: '하나', value: 'same' },
          { title: '둘', value: 'same' },
        ],
      },
    });
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('value가 겹칩니다')
    );
  });
});

describe('접근성 자동 검사', () => {
  it('접힌 상태에서 위반 없음', async () => {
    const w = make({ attachTo: document.body });
    expect(await axe(w.element)).toHaveNoViolations();
    w.unmount();
  });

  it('펼친 상태에서 위반 없음', async () => {
    const w = make({ modelValue: 'b', attachTo: document.body });
    expect(await axe(w.element)).toHaveNoViolations();
    w.unmount();
  });

  it('multiple로 여럿 펼친 상태에서 위반 없음', async () => {
    const w = make({
      multiple: true,
      modelValue: ['a', 'c'],
      attachTo: document.body,
    });
    expect(await axe(w.element)).toHaveNoViolations();
    w.unmount();
  });
});
