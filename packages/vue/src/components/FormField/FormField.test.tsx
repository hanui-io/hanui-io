import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { createSSRApp, h, nextTick, ref } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { axe } from '../../test/setup';
import FormField from './FormField.vue';
import Input from '../Input/Input.vue';
import Select from '../Select/Select.vue';
import Textarea from '../Textarea/Textarea.vue';

const mountField = (
  props: Record<string, unknown>,
  inputProps: Record<string, unknown> = {}
) =>
  mount(FormField, {
    props: { label: '레이블', ...props },
    slots: { default: () => [<Input {...inputProps} />] },
    attachTo: document.body,
  });

describe('FormField 구조 (KRDS text_input.html 기준)', () => {
  it('.form-group > .form-tit > label + .form-conts + .form-hint 구조로 렌더된다', () => {
    const wrapper = mountField({ hint: '도움말' });
    expect(wrapper.classes()).toContain('form-group');
    expect(wrapper.find('.form-tit > label').text()).toBe('레이블');
    expect(wrapper.find('.form-conts > input.krds-input').exists()).toBe(true);
    expect(wrapper.find('p.form-hint').text()).toBe('도움말');
    wrapper.unmount();
  });

  it('label[for]와 input[id]가 자동으로 연결된다', () => {
    const wrapper = mountField({});
    const forAttr = wrapper.find('label').attributes('for');
    expect(forAttr).toBeTruthy();
    expect(wrapper.find('input').attributes('id')).toBe(forAttr);
    wrapper.unmount();
  });

  it('id를 지정하면 그 id를 쓴다', () => {
    const wrapper = mountField({ id: 'consult_name' });
    expect(wrapper.find('label').attributes('for')).toBe('consult_name');
    expect(wrapper.find('input').attributes('id')).toBe('consult_name');
    wrapper.unmount();
  });

  it('hint가 있으면 input의 aria-describedby로 연결된다', () => {
    const wrapper = mountField({ hint: '도움말' });
    const hintId = wrapper.find('p.form-hint').attributes('id');
    expect(wrapper.find('input').attributes('aria-describedby')).toBe(hintId);
    wrapper.unmount();
  });
});

describe('FormField 상태 (text_input_state.html 기준)', () => {
  it.each([
    ['error', 'is-error', 'form-hint-invalid'],
    ['success', 'is-success', 'form-hint-success'],
    ['information', 'is-information', 'form-hint-information'],
  ] as const)(
    'status=%s → .form-conts.%s + p.%s',
    (status, contsClass, msgClass) => {
      const wrapper = mountField({ status, message: '메시지' });
      expect(wrapper.find('.form-conts').classes()).toContain(contsClass);
      expect(wrapper.find(`p.${msgClass}`).text()).toBe('메시지');
      wrapper.unmount();
    }
  );

  it('error면 input에 aria-invalid, 메시지에 role=alert, describedby에 hint+message', () => {
    const wrapper = mountField({
      hint: '도움말',
      status: 'error',
      message: '에러',
    });
    const input = wrapper.find('input');
    expect(input.attributes('aria-invalid')).toBe('true');
    const msg = wrapper.find('p.form-hint-invalid');
    expect(msg.attributes('role')).toBe('alert');
    expect(input.attributes('aria-describedby')).toBe(
      `${wrapper.find('p.form-hint').attributes('id')} ${msg.attributes('id')}`
    );
    wrapper.unmount();
  });

  it('status 없이 message만 있으면 메시지를 렌더하지 않는다', () => {
    const wrapper = mountField({ message: '메시지' });
    expect(wrapper.find('[class^=form-hint-]').exists()).toBe(false);
    wrapper.unmount();
  });

  it('required면 레이블에 보이는 필수 표시를 붙인다 (낭독은 aria-required로, 표시는 aria-hidden)', () => {
    const wrapper = mountField({ required: true });
    const mark = wrapper.find('label .hanui-required');
    expect(mark.exists()).toBe(true);
    expect(mark.text()).toBe('(필수)');
    expect(mark.attributes('aria-hidden')).toBe('true');
    expect(mountField({}).find('.hanui-required').exists()).toBe(false);
  });

  it('required·disabled가 input으로 전달된다', () => {
    const wrapper = mountField({ required: true, disabled: true });
    const el = wrapper.find('input').element as HTMLInputElement;
    expect(el.required).toBe(true);
    expect(el.disabled).toBe(true);
    wrapper.unmount();
  });
});

describe('FormField 접근성', () => {
  it.each([
    ['기본', {}],
    ['hint', { hint: '도움말' }],
    ['error', { status: 'error', message: '에러' }],
    ['required', { required: true }],
  ])('%s 상태는 접근성 위반이 없다', async (_n, props) => {
    const wrapper = mountField(props);
    expect(await axe(wrapper.element)).toHaveNoViolations();
    wrapper.unmount();
  });
});

describe('자식 컨트롤이 자기 id를 가질 때 레이블 연결 (2026-12-08 접근성 리뷰 3번)', () => {
  it.each([
    ['Input', Input],
    ['Select', Select],
    ['Textarea', Textarea],
  ])('%s에 id를 주면 label[for]가 그 id를 가리킨다', async (_name, Control) => {
    const wrapper = mount(FormField, {
      props: { label: '이메일', hint: '도움말' },
      slots: { default: () => [<Control id="email" />] },
      attachTo: document.body,
    });
    await nextTick();
    const label = wrapper.find('label').element as HTMLLabelElement;
    const control = wrapper.find('input,select,textarea')
      .element as HTMLInputElement;

    expect(control.id).toBe('email');
    expect(label.getAttribute('for')).toBe('email');
    expect(label.control).toBe(control);

    // 도움말 연결은 FormField의 id에 그대로 매달려 있어야 한다
    const describedBy = control.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    expect(wrapper.find('.form-hint').attributes('id')).toBe(describedBy);
    wrapper.unmount();
  });

  it('id를 안 주면 FormField가 만든 id를 쓴다', async () => {
    const wrapper = mountField({});
    await nextTick();
    const label = wrapper.find('label').element as HTMLLabelElement;
    const input = wrapper.find('input').element as HTMLInputElement;
    expect(input.id).toMatch(/^hanui-field-/);
    expect(label.getAttribute('for')).toBe(input.id);
    wrapper.unmount();
  });

  it('컨트롤이 사라지면 label[for]가 FormField의 id로 되돌아간다', async () => {
    const show = ref(true);
    const wrapper = mount(FormField, {
      props: { label: '이메일' },
      slots: { default: () => (show.value ? [<Input id="email" />] : []) },
      attachTo: document.body,
    });
    await nextTick();
    expect(wrapper.find('label').attributes('for')).toBe('email');

    show.value = false;
    await nextTick();
    expect(wrapper.find('label').attributes('for')).toMatch(/^hanui-field-/);
    wrapper.unmount();
  });
});

describe('서버 렌더링의 레이블 연결 (2026-12-08 재리뷰 2번)', () => {
  const ssr = (
    fieldProps: Record<string, unknown>,
    controlProps: Record<string, unknown> = {}
  ) =>
    renderToString(
      createSSRApp({
        render: () =>
          h(
            FormField,
            { label: '이메일', ...fieldProps },
            {
              default: () => h(Input, controlProps),
            }
          ),
      })
    );

  it('FormField에 id를 주면 첫 HTML에서 for와 id가 같다', async () => {
    const html = await ssr({ id: 'email' });
    expect(/<label[^>]*for="email"/.test(html)).toBe(true);
    expect(/<input[^>]*id="email"/.test(html)).toBe(true);
  });

  // 자식에 id를 주면 for는 물을 준 뒤에야 맞는다(레이블이 슬롯보다 먼저
  // 그려진다). 그동안 이름이 비지 않도록 aria-labelledby로 레이블을 가리킨다.
  it('자식에 id를 주면 첫 HTML에서 aria-labelledby로 이름이 선다', async () => {
    const html = await ssr({}, { id: 'email' });
    const labelId = /<label[^>]*id="([^"]*)"/.exec(html)?.[1];
    const labelledBy = /<input[^>]*aria-labelledby="([^"]*)"/.exec(html)?.[1];
    expect(labelId).toBeTruthy();
    expect(labelledBy).toBe(labelId);
  });

  it('자식에 id가 없으면 aria-labelledby를 붙이지 않는다 (for로 충분하다)', async () => {
    const html = await ssr({});
    expect(html).not.toContain('aria-labelledby');
  });

  it('쓰는 쪽이 이름을 직접 주면 건드리지 않는다', async () => {
    const html = await ssr({}, { id: 'email', 'aria-label': '직접 준 이름' });
    expect(html).not.toContain('aria-labelledby');
    expect(html).toContain('aria-label="직접 준 이름"');
  });
});
