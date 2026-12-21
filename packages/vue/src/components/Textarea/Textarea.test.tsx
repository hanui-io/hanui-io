import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { axe } from '../../test/setup';
import Textarea from './Textarea.vue';
import FormField from '../FormField/FormField.vue';

describe('Textarea 구조 (KRDS textarea.html 기준)', () => {
  it('.textarea-wrap > textarea.krds-input 으로 렌더된다', () => {
    const wrapper = mount(Textarea, { attrs: { 'aria-label': '본문' } });
    expect(wrapper.classes()).toContain('textarea-wrap');
    expect(wrapper.find('textarea.krds-input').exists()).toBe(true);
  });

  it('maxlength가 있으면 .textarea-count(.count-now/.count-total)를 표시하고 describedby로 연결한다', () => {
    const wrapper = mount(Textarea, {
      props: { maxlength: 100, modelValue: '안녕' },
      attrs: { 'aria-label': '본문' },
    });
    const count = wrapper.find('p.textarea-count');
    expect(count.exists()).toBe(true);
    expect(count.find('.count-now').text()).toBe('2');
    expect(count.find('.count-total').text()).toBe('/100');
    expect(wrapper.find('textarea').attributes('maxlength')).toBe('100');
    expect(wrapper.find('textarea').attributes('aria-describedby')).toBe(
      count.attributes('id')
    );
  });

  it('maxlength가 없으면 카운트를 렌더하지 않는다', () => {
    const wrapper = mount(Textarea, { attrs: { 'aria-label': '본문' } });
    expect(wrapper.find('.textarea-count').exists()).toBe(false);
    expect(
      wrapper.find('textarea').attributes('aria-describedby')
    ).toBeUndefined();
  });

  // 이 묶음이 이슈 #120이다. **표시와 네이티브 maxlength가 같은 단위를 써야 한다.**
  // 어긋나면 "16/200"을 보면서 실제로는 182칸만 남아 있고, 이모지를 충분히 넣으면
  // 여유가 있다고 적혀 있는데 더 타이핑되지 않는다. 빌드도 린트도 통과한다.
  describe('글자수는 네이티브 maxlength와 같은 단위(UTF-16)로 센다 (#120)', () => {
    const count = (modelValue: string) =>
      mount(Textarea, {
        props: { maxlength: 200, modelValue },
        attrs: { 'aria-label': '본문' },
      })
        .find('.count-now')
        .text();

    // 2026-12-21 실측. 코드포인트 열은 2026-12-21까지 표시하던 값이다 —
    // 자소와도 UTF-16과도 맞지 않았다.
    it.each([
      // 값, 자소, 코드포인트, UTF-16(= 표시해야 하는 값)
      ['가나다', 3, 3, 3],
      ['abc', 3, 3, 3],
      ['가😀', 2, 2, 3],
      ['🇰🇷', 1, 2, 4],
      ['이모지도 한 자로 셉니다 🇰🇷', 15, 16, 18],
      ['👨‍👩‍👧‍👦', 1, 7, 11],
    ])('%s → %i자소 / %i코드포인트 / %iUTF-16', (value, _g, _cp, utf16) => {
      expect(count(value as string)).toBe(String(utf16));
    });

    it('표시가 브라우저가 세는 값(String.length)과 항상 같다', () => {
      // 위 표는 손으로 적은 값이라 표 자체가 틀릴 수 있다. 이 검사는 기준을
      // 직접 대조해서, 표를 잘못 적어도 어긋남이 드러나게 한다.
      for (const value of [
        '',
        'a',
        '가',
        '가나다라마바사',
        '🇰🇷🇰🇷🇰🇷',
        '😀 가 b 👨‍👩‍👧‍👦',
        'e\u0301',
      ]) {
        expect(count(value)).toBe(String(value.length));
      }
    });

    it('한글·영문만 쓰면 세 기준이 모두 같아 숫자가 달라지지 않는다', () => {
      // 이 결함이 1년 넘게 안 드러난 이유다. 공공 폼 입력의 대부분이 여기 있다.
      const plain = '민원 내용을 입력합니다 abc 123';
      expect(count(plain)).toBe(String(Array.from(plain).length));
      expect(count(plain)).toBe(String(plain.length));
    });
  });

  it('placeholder·name·readonly·disabled·required가 반영된다', () => {
    const wrapper = mount(Textarea, {
      props: {
        placeholder: '플레이스홀더',
        name: 'body',
        readonly: true,
        disabled: true,
        required: true,
      },
      attrs: { 'aria-label': '본문' },
    });
    const el = wrapper.find('textarea').element as HTMLTextAreaElement;
    expect(el.placeholder).toBe('플레이스홀더');
    expect(el.name).toBe('body');
    expect(el.readOnly).toBe(true);
    expect(el.disabled).toBe(true);
    expect(el.required).toBe(true);
  });
});

describe('Textarea v-model', () => {
  it('입력하면 update:modelValue를 emit하고 카운트가 바뀐다', async () => {
    const wrapper = mount(Textarea, {
      props: { modelValue: '', maxlength: 100 },
      attrs: { 'aria-label': '본문' },
    });
    await wrapper.find('textarea').setValue('본문 내용');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['본문 내용']);
    await wrapper.setProps({ modelValue: '본문 내용' });
    expect(wrapper.find('.count-now').text()).toBe('5');
  });
});

describe('Textarea + FormField', () => {
  const mountInField = (
    fieldProps: Record<string, unknown>,
    textareaProps: Record<string, unknown> = {}
  ) =>
    mount(FormField, {
      props: { label: '본문', ...fieldProps },
      slots: { default: () => [<Textarea {...textareaProps} />] },
      attachTo: document.body,
    });

  it('label[for]·id·hint describedby가 자동 연결된다', () => {
    const wrapper = mountInField({ hint: '도움말' }, { maxlength: 100 });
    const ta = wrapper.find('textarea');
    expect(ta.attributes('id')).toBe(wrapper.find('label').attributes('for'));
    const hintId = wrapper.find('p.form-hint').attributes('id');
    const countId = wrapper.find('p.textarea-count').attributes('id');
    expect(ta.attributes('aria-describedby')).toBe(`${hintId} ${countId}`);
    wrapper.unmount();
  });

  it('status=error면 aria-invalid, .form-conts.is-error (카운트가 빨강으로 바뀌는 KRDS 셀렉터)', () => {
    const wrapper = mountInField(
      { status: 'error', message: '본문을 입력하세요' },
      { maxlength: 100 }
    );
    expect(wrapper.find('textarea').attributes('aria-invalid')).toBe('true');
    expect(
      wrapper.find('.form-conts.is-error .textarea-count .count-now').exists()
    ).toBe(true);
    wrapper.unmount();
  });

  it('required·disabled가 전달된다', () => {
    const wrapper = mountInField({ required: true, disabled: true });
    const el = wrapper.find('textarea').element as HTMLTextAreaElement;
    expect(el.required).toBe(true);
    expect(el.disabled).toBe(true);
    wrapper.unmount();
  });
});

describe('Textarea 접근성', () => {
  it.each([
    ['단독', {}],
    ['카운트', { maxlength: 100, modelValue: 'abc' }],
  ])('%s Textarea는 접근성 위반이 없다', async (_n, props) => {
    const wrapper = mount(Textarea, {
      props,
      attrs: { 'aria-label': '본문' },
      attachTo: document.body,
    });
    expect(await axe(wrapper.element)).toHaveNoViolations();
    wrapper.unmount();
  });

  it('FormField + error + 카운트 조합도 접근성 위반이 없다', async () => {
    const wrapper = mount(FormField, {
      props: {
        label: '본문',
        required: true,
        status: 'error',
        message: '본문을 입력하세요',
      },
      slots: { default: () => [<Textarea maxlength={2000} modelValue="" />] },
      attachTo: document.body,
    });
    expect(await axe(wrapper.element)).toHaveNoViolations();
    wrapper.unmount();
  });
});

describe('Textarea의 aria-invalid (2026-12-08 접근성 리뷰 4번)', () => {
  it('밖에서 준 aria-invalid를 지우지 않는다', () => {
    const wrapper = mount(Textarea, { attrs: { 'aria-invalid': 'true' } });
    expect(wrapper.find('textarea').attributes('aria-invalid')).toBe('true');
  });

  it("aria-invalid='false'도 그대로 둔다", () => {
    const wrapper = mount(Textarea, { attrs: { 'aria-invalid': 'false' } });
    expect(wrapper.find('textarea').attributes('aria-invalid')).toBe('false');
  });

  it('FormField가 error면 밖에서 준 값보다 그쪽이 이긴다', () => {
    const wrapper = mount(FormField, {
      props: { label: 'L', status: 'error', message: '오류' },
      slots: { default: () => [<Textarea aria-invalid="false" />] },
    });
    expect(wrapper.find('textarea').attributes('aria-invalid')).toBe('true');
  });

  it('아무도 안 주면 속성이 없다', () => {
    const wrapper = mount(Textarea);
    expect(wrapper.find('textarea').attributes('aria-invalid')).toBeUndefined();
  });
});
