import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent, ref } from 'vue';
import { axe } from '../../test/setup';
import Switch from './Switch.vue';
import FormField from '../FormField/FormField.vue';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Switch 구조 (KRDS toggle_switch.html 기준)', () => {
  it('div.krds-form-toggle-switch > input + label 구조로 렌더한다', () => {
    const wrapper = mount(Switch, { props: { label: '알림 받기' } });
    const wrap = wrapper.find('.krds-form-toggle-switch');
    expect(wrap.element.tagName).toBe('DIV');
    const input = wrap.find('input');
    expect(input.attributes('type')).toBe('checkbox');
    const label = wrap.find('label');
    expect(label.attributes('for')).toBe(input.attributes('id'));
    expect(label.text()).toBe('알림 받기');
  });

  it('손잡이 마크업(span.switch-toggle > i)을 레이블 안에 낸다', () => {
    const wrapper = mount(Switch, { props: { label: '알림' } });
    const toggle = wrapper.find('label > span.switch-toggle');
    expect(toggle.exists()).toBe(true);
    expect(toggle.find('i').exists()).toBe(true);
  });

  it('크기 기본값은 large다 — 원본 SCSS 기본 블록을 따른다', () => {
    const wrapper = mount(Switch, { props: { label: '알림' } });
    expect(wrapper.find('.krds-form-toggle-switch').classes()).toContain(
      'large'
    );
  });

  it('medium도 클래스로 낸다', () => {
    const wrapper = mount(Switch, { props: { label: '알림', size: 'medium' } });
    expect(wrapper.find('.krds-form-toggle-switch').classes()).toContain(
      'medium'
    );
  });

  it('기본 슬롯이 label보다 앞선다', () => {
    const wrapper = mount(Switch, {
      props: { label: '프롭' },
      slots: { default: '슬롯' },
    });
    expect(wrapper.find('label').text()).toBe('슬롯');
  });
});

describe('Switch 역할 (원본은 체크박스로 읽힌다)', () => {
  it('role="switch"를 붙여 켬/끔으로 읽히게 한다', () => {
    const wrapper = mount(Switch, { props: { label: '알림' } });
    expect(wrapper.find('input').attributes('role')).toBe('switch');
  });
});

describe('Switch 동작', () => {
  it('modelValue로 켜진 상태를 낸다', () => {
    const wrapper = mount(Switch, {
      props: { label: '알림', modelValue: true },
    });
    expect((wrapper.find('input').element as HTMLInputElement).checked).toBe(
      true
    );
  });

  it('바뀌면 update:modelValue와 change를 둘 다 낸다', async () => {
    const wrapper = mount(Switch, { props: { label: '알림' } });
    const input = wrapper.find('input');
    await input.setValue(true);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true]);
    expect(wrapper.emitted('change')).toHaveLength(1);
  });

  it('v-model로 양방향이 돈다', async () => {
    // `Switch`가 아니라 `HanuiSwitch`로 등록한다. SVG에 `<switch>` 요소가 있어
    // `vue/no-reserved-component-names`가 이 이름의 등록을 막는다 — 내보내는
    // 이름(`Switch`)은 그대로다. 등록 이름은 쓰는 쪽이 정한다.
    const Host = defineComponent({
      components: { HanuiSwitch: Switch },
      setup() {
        const on = ref(false);
        return { on };
      },
      template: '<HanuiSwitch v-model="on" label="알림" />',
    });
    const wrapper = mount(Host);
    await wrapper.find('input').setValue(true);
    expect(wrapper.vm.on).toBe(true);
  });

  it('disabled면 입력이 막힌다', () => {
    const wrapper = mount(Switch, { props: { label: '알림', disabled: true } });
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
  });

  it('name을 그대로 넘긴다', () => {
    const wrapper = mount(Switch, { props: { label: '알림', name: 'alarm' } });
    expect(wrapper.find('input').attributes('name')).toBe('alarm');
  });

  it('id를 주면 그 id를 쓰고 label[for]이 따라간다', () => {
    const wrapper = mount(Switch, {
      props: { label: '알림', id: 'my-switch' },
    });
    expect(wrapper.find('input').attributes('id')).toBe('my-switch');
    expect(wrapper.find('label').attributes('for')).toBe('my-switch');
  });
});

describe('Switch와 FormField', () => {
  it('FormField의 disabled는 잇는다', () => {
    const wrapper = mount(FormField, {
      props: { label: '설정', disabled: true },
      slots: { default: '<Switch label="알림" />' },
      global: { components: { Switch } },
    });
    expect(wrapper.find('input[type=checkbox]').attributes('disabled')).toBe(
      ''
    );
  });

  it('FormField의 id는 가져오지 않는다 — 여럿이면 겹친다', () => {
    const wrapper = mount(FormField, {
      props: { label: '설정', id: 'field-id' },
      slots: { default: '<Switch label="알림" /><Switch label="소리" />' },
      global: { components: { Switch } },
    });
    const ids = wrapper
      .findAll('input[type=checkbox]')
      .map((i) => i.attributes('id'));
    expect(ids[0]).not.toBe('field-id');
    expect(ids[0]).not.toBe(ids[1]);
  });
});

describe('Switch 개발 중 경고', () => {
  it('레이블이 없으면 경고한다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(Switch);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('Switch'));
  });

  it('레이블이 있으면 경고하지 않는다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(Switch, { props: { label: '알림' } });
    expect(warn).not.toHaveBeenCalled();
  });
});

describe('Switch 접근성 자동 검사', () => {
  it('꺼진 스위치에 위반이 없다', async () => {
    const wrapper = mount(Switch, {
      props: { label: '알림 받기' },
      attachTo: document.body,
    });
    expect(await axe(wrapper.element)).toHaveNoViolations();
    wrapper.unmount();
  });

  it('켜진 스위치에 위반이 없다', async () => {
    const wrapper = mount(Switch, {
      props: { label: '알림 받기', modelValue: true },
      attachTo: document.body,
    });
    expect(await axe(wrapper.element)).toHaveNoViolations();
    wrapper.unmount();
  });
});
