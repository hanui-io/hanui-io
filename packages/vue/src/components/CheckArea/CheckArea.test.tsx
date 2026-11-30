import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { axe } from '../../test/setup';
import CheckArea from './CheckArea.vue';
import Checkbox from '../Checkbox/Checkbox.vue';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('CheckArea 구조 (KRDS .krds-check-area 기준)', () => {
  it('기본은 div.krds-check-area', () => {
    const wrapper = mount(CheckArea, { slots: { default: '<span>x</span>' } });
    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toContain('krds-check-area');
  });

  it('column이면 .chk-column이 붙는다 — KRDS 세로 배치 클래스', () => {
    const wrapper = mount(CheckArea, {
      props: { column: true },
      slots: { default: '<span>x</span>' },
    });
    expect(wrapper.classes()).toContain('chk-column');
  });

  it('chipWrap이면 안쪽을 .chip-wrap으로 감싼다', () => {
    const wrapper = mount(CheckArea, {
      props: { chipWrap: true },
      slots: { default: '<span>x</span>' },
    });
    expect(wrapper.find('.chip-wrap').exists()).toBe(true);
  });
});

describe('CheckArea — KRDS 원본에 없던 그룹 이름 보완', () => {
  it('legend를 주면 진짜 fieldset·legend로 렌더한다', () => {
    // KRDS 원본(checkbox.html·radio_button.html)은 div.fieldset만 쓰고
    // 진짜 <fieldset>·<legend>가 없다. 그래서 그룹에 이름이 없다.
    const wrapper = mount(CheckArea, {
      props: { legend: '관심 분야' },
      slots: { default: '<span>x</span>' },
    });
    expect(wrapper.element.tagName).toBe('FIELDSET');
    expect(wrapper.get('legend').text()).toBe('관심 분야');
    expect(wrapper.find('.krds-check-area').exists()).toBe(true);
  });

  it('legend가 없으면 fieldset을 만들지 않는다 — 이름 없는 빈 그룹을 만들지 않는다', () => {
    const wrapper = mount(CheckArea, { slots: { default: '<span>x</span>' } });
    expect(wrapper.find('fieldset').exists()).toBe(false);
  });

  it('legendHidden이면 .sr-only로 화면에서만 숨긴다', () => {
    const wrapper = mount(CheckArea, {
      props: { legend: '숨긴 이름', legendHidden: true },
      slots: { default: '<span>x</span>' },
    });
    expect(wrapper.get('legend').classes()).toContain('sr-only');
    expect(wrapper.get('legend').text()).toBe('숨긴 이름');
  });

  it('name만 주고 legend가 없으면 개발 중 경고한다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(CheckArea, {
      props: { name: 'g' },
      slots: { default: '<span>x</span>' },
    });
    expect(warn).toHaveBeenCalled();
  });
});

describe('CheckArea 접근성', () => {
  it('체크박스 묶음에 axe 위반이 없다', async () => {
    const group = mount(
      {
        components: { CheckArea, Checkbox },
        template: `<CheckArea legend="받을 알림" column>
          <Checkbox label="공지" value="notice" :model-value="[]" />
          <Checkbox label="댓글" value="comment" :model-value="[]" />
        </CheckArea>`,
      },
      { attachTo: document.body }
    );
    expect(await axe(group.element)).toHaveNoViolations();
    group.unmount();
  });
});
