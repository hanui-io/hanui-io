import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { axe } from '../../test/setup';
import Radio from './Radio.vue';
import CheckArea from '../CheckArea/CheckArea.vue';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Radio 구조 (KRDS radio_button.html 기준)', () => {
  it('Checkbox와 같은 마크업에 type만 radio다 — KRDS 원본이 그렇다', () => {
    const wrapper = mount(Radio, { props: { label: '기본', name: 'g' } });
    expect(wrapper.element.className).toBe('krds-form-check medium');
    expect(wrapper.get('input').attributes('type')).toBe('radio');
  });

  it('label[for]이 input[id]와 이어진다', () => {
    const wrapper = mount(Radio, { props: { label: 'A', name: 'g' } });
    const id = wrapper.get('input').attributes('id');
    expect(wrapper.get('label').attributes('for')).toBe(id);
  });

  it('description은 .krds-form-check-cnt > .krds-form-check-p', () => {
    const wrapper = mount(Radio, {
      props: { label: 'A', name: 'g', description: '설명' },
    });
    expect(wrapper.get('.krds-form-check-p').text()).toBe('설명');
  });

  it('chip이면 input.radio + label.krds-form-chip-outline', () => {
    const wrapper = mount(Radio, {
      props: { label: 'A', name: 'g', chip: true },
    });
    expect(wrapper.element.className).toBe('krds-form-chip');
    expect(wrapper.get('input').classes()).toContain('radio');
  });
});

describe('Radio 그룹 묶기 (name)', () => {
  it('고른 값과 같으면 체크된다', () => {
    const on = mount(Radio, {
      props: { label: 'A', name: 'g', value: 'a', modelValue: 'a' },
    });
    expect((on.get('input').element as HTMLInputElement).checked).toBe(true);
    const off = mount(Radio, {
      props: { label: 'A', name: 'g', value: 'a', modelValue: 'b' },
    });
    expect((off.get('input').element as HTMLInputElement).checked).toBe(false);
  });

  it('고르면 자기 value를 올린다', async () => {
    const wrapper = mount(Radio, {
      props: { label: 'A', name: 'g', value: 'a' },
    });
    await wrapper.get('input').setValue(true);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['a']);
  });

  it('CheckArea 안에서는 name을 물려받는다 — 항목마다 적지 않아도 된다', () => {
    const wrapper = mount(CheckArea, {
      props: { name: '배송', legend: '배송 방법' },
      slots: { default: '<div></div>' },
    });
    expect(wrapper.exists()).toBe(true);

    const group = mount({
      components: { CheckArea, Radio },
      template: `<CheckArea name="배송" legend="배송 방법">
        <Radio label="택배" value="parcel" />
        <Radio label="방문" value="visit" />
      </CheckArea>`,
    });
    const names = group.findAll('input').map((i) => i.attributes('name'));
    expect(names).toEqual(['배송', '배송']);
  });

  it('직접 준 name이 CheckArea의 name보다 우선한다', () => {
    const group = mount({
      components: { CheckArea, Radio },
      template: `<CheckArea name="그룹" legend="L">
        <Radio label="따로" name="직접" value="x" />
      </CheckArea>`,
    });
    expect(group.get('input').attributes('name')).toBe('직접');
  });

  it('name이 없으면 개발 중 경고한다 — 그룹이 묶이지 않는 건 화면으로 안 보인다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(Radio, { props: { label: 'A' } });
    expect(warn).toHaveBeenCalled();
  });
});

describe('Radio 접근성', () => {
  it('레이블이 없으면 개발 중 경고한다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(Radio, { props: { name: 'g' } });
    expect(warn).toHaveBeenCalled();
  });

  it('그룹 전체에 axe 위반이 없다', async () => {
    const group = mount(
      {
        components: { CheckArea, Radio },
        template: `<CheckArea name="pay" legend="결제 수단">
          <Radio label="카드" value="card" />
          <Radio label="계좌이체" value="bank" />
        </CheckArea>`,
      },
      { attachTo: document.body }
    );
    expect(await axe(group.element)).toHaveNoViolations();
    group.unmount();
  });
});

describe('Radio chip 포커스 (KRDS ui-script.js formChipFocus 기준)', () => {
  // Checkbox와 같은 이유다 — chip의 테두리는 `.krds-form-chip.focus`에만 있다.
  it('chip에 포커스가 들어오면 .focus가 붙고 나가면 떨어진다', async () => {
    const wrapper = mount(Radio, {
      props: { label: '복지', value: 'a', chip: true },
    });
    const input = wrapper.get('input');

    expect(wrapper.classes()).not.toContain('focus');

    await input.trigger('focus');
    expect(wrapper.classes()).toContain('focus');

    await input.trigger('focusout');
    expect(wrapper.classes()).not.toContain('focus');
  });

  it('보통 모양에는 .focus를 붙이지 않는다 — 순수 CSS로 처리된다', async () => {
    const wrapper = mount(Radio, { props: { label: '가', value: 'a' } });
    await wrapper.get('input').trigger('focus');
    expect(wrapper.classes()).not.toContain('focus');
  });
});
