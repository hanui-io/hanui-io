import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { axe } from '../../test/setup';
import Checkbox from './Checkbox.vue';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Checkbox 구조 (KRDS checkbox.html 기준)', () => {
  it('div.krds-form-check.medium > input[type=checkbox] + label', () => {
    const wrapper = mount(Checkbox, { props: { label: '기본' } });
    expect(wrapper.element.className).toBe('krds-form-check medium');
    const input = wrapper.get('input');
    expect(input.attributes('type')).toBe('checkbox');
    expect(wrapper.get('label').text()).toBe('기본');
  });

  it('label[for]이 input[id]와 이어진다 — 레이블을 눌러도 선택된다', () => {
    const wrapper = mount(Checkbox, { props: { label: '동의' } });
    const id = wrapper.get('input').attributes('id');
    expect(id).toBeTruthy();
    expect(wrapper.get('label').attributes('for')).toBe(id);
  });

  it.each(['medium', 'large'] as const)(
    'size=%s 클래스가 KRDS 이름과 같다',
    (size) => {
      const wrapper = mount(Checkbox, { props: { label: 'L', size } });
      expect(wrapper.classes()).toContain(size);
    }
  );

  it('description은 .krds-form-check-cnt > .krds-form-check-p로 렌더된다', () => {
    const wrapper = mount(Checkbox, {
      props: { label: '체크박스', description: '부가적인 설명이 들어갑니다.' },
    });
    const cnt = wrapper.get('.krds-form-check-cnt');
    expect(cnt.get('.krds-form-check-p').text()).toBe(
      '부가적인 설명이 들어갑니다.'
    );
  });

  it('기본 슬롯이 label prop보다 우선한다', () => {
    const wrapper = mount(Checkbox, {
      props: { label: 'prop' },
      slots: { default: '슬롯' },
    });
    expect(wrapper.get('label').text()).toBe('슬롯');
  });
});

describe('Checkbox chip (KRDS checkbox_chip.html 기준)', () => {
  it('chip이면 .krds-form-chip > input.checkbox + label.krds-form-chip-outline', () => {
    const wrapper = mount(Checkbox, { props: { label: 'chip', chip: true } });
    expect(wrapper.element.className).toBe('krds-form-chip');
    expect(wrapper.get('input').classes()).toContain('checkbox');
    expect(wrapper.get('label').classes()).toContain('krds-form-chip-outline');
  });

  it('chip에는 크기 클래스를 붙이지 않는다 — KRDS chip에는 크기 변형이 없다', () => {
    const wrapper = mount(Checkbox, {
      props: { label: 'c', chip: true, size: 'large' },
    });
    expect(wrapper.classes()).not.toContain('large');
  });

  it('chip에는 description을 렌더하지 않고 개발 중 경고한다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const wrapper = mount(Checkbox, {
      props: { label: 'c', chip: true, description: '설명' },
    });
    expect(wrapper.find('.krds-form-check-cnt').exists()).toBe(false);
    expect(warn).toHaveBeenCalled();
  });
});

describe('Checkbox v-model', () => {
  it('boolean v-model — 토글한 값을 올린다', async () => {
    const wrapper = mount(Checkbox, {
      props: { label: 'A', modelValue: false },
    });
    await wrapper.get('input').setValue(true);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true]);
  });

  it('배열 v-model — 고르면 value가 들어간다', async () => {
    const wrapper = mount(Checkbox, {
      props: { label: 'A', modelValue: ['b'], value: 'a' },
    });
    await wrapper.get('input').setValue(true);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['b', 'a']]);
  });

  it('배열 v-model — 해제하면 value가 빠진다', async () => {
    const wrapper = mount(Checkbox, {
      props: { label: 'A', modelValue: ['a', 'b'], value: 'a' },
    });
    await wrapper.get('input').setValue(false);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['b']]);
  });

  it('배열 v-model — 원본 배열을 바꾸지 않는다', async () => {
    const list = ['a'];
    const wrapper = mount(Checkbox, {
      props: { label: 'A', modelValue: list, value: 'b' },
    });
    await wrapper.get('input').setValue(true);
    expect(list).toEqual(['a']);
  });

  it('배열에 들어 있으면 체크된 상태로 그려진다', () => {
    // "이미 있는데 또 체크"는 화면에서 일어날 수 없다 — 이미 체크돼 있어
    // change가 발생하지 않는다. 그래서 중복 추가가 아니라 '표시 상태'를 확인한다.
    const on = mount(Checkbox, {
      props: { label: 'A', modelValue: ['a'], value: 'a' },
    });
    expect((on.get('input').element as HTMLInputElement).checked).toBe(true);

    const off = mount(Checkbox, {
      props: { label: 'A', modelValue: ['b'], value: 'a' },
    });
    expect((off.get('input').element as HTMLInputElement).checked).toBe(false);
  });

  it('change 이벤트에 네이티브 이벤트를 그대로 넘긴다', async () => {
    const wrapper = mount(Checkbox, { props: { label: 'A' } });
    await wrapper.get('input').setValue(true);
    expect(wrapper.emitted('change')?.[0][0]).toBeInstanceOf(Event);
  });
});

describe('Checkbox 접근성', () => {
  it('레이블이 없으면 개발 중 경고한다 — 이름 없는 체크박스는 읽을 수 없다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(Checkbox);
    expect(warn).toHaveBeenCalled();
  });

  it('disabled가 input에 실린다', () => {
    const wrapper = mount(Checkbox, { props: { label: 'A', disabled: true } });
    expect(wrapper.get('input').attributes('disabled')).toBeDefined();
  });

  it('axe 위반이 없다', async () => {
    const wrapper = mount(Checkbox, {
      props: { label: '약관에 동의합니다', description: '필수 항목입니다' },
      attachTo: document.body,
    });
    expect(await axe(wrapper.element)).toHaveNoViolations();
    wrapper.unmount();
  });
});

describe('Checkbox chip 포커스 (KRDS ui-script.js formChipFocus 기준)', () => {
  // chip의 포커스 테두리는 `.krds-form-chip.focus`에만 걸려 있다
  // (_form_chip.scss:168). 클래스가 없으면 탭으로 들어가도 화면에 아무 표시가
  // 나지 않는다 — 보이지 않을 뿐 포커스는 들어가 있어서 더 나쁘다.
  it('chip에 포커스가 들어오면 .focus가 붙고 나가면 떨어진다', async () => {
    const wrapper = mount(Checkbox, { props: { label: '복지', chip: true } });
    const input = wrapper.get('input');

    expect(wrapper.classes()).not.toContain('focus');

    await input.trigger('focus');
    expect(wrapper.classes()).toContain('focus');

    await input.trigger('focusout');
    expect(wrapper.classes()).not.toContain('focus');
  });

  it('보통 모양에는 .focus를 붙이지 않는다 — 순수 CSS로 처리된다', async () => {
    const wrapper = mount(Checkbox, { props: { label: '동의' } });
    await wrapper.get('input').trigger('focus');
    expect(wrapper.classes()).not.toContain('focus');
  });

  it('chip의 input은 숨겨져도 탭 순서에 남는다 — sr-only는 clip 방식이다', () => {
    const wrapper = mount(Checkbox, { props: { label: '복지', chip: true } });
    const input = wrapper.get('input');
    // display:none / hidden / tabindex=-1 중 하나라도 있으면 포커스가 안 들어간다
    expect(input.attributes('hidden')).toBeUndefined();
    expect(input.attributes('tabindex')).toBeUndefined();
    expect(input.attributes('type')).toBe('checkbox');
  });
});
