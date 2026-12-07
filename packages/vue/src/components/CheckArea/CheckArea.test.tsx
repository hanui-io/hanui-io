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

  it('chipWrap이면 틀이 .chip-wrap으로 바뀐다', () => {
    const wrapper = mount(CheckArea, {
      props: { chipWrap: true },
      slots: { default: '<span>x</span>' },
    });
    expect(wrapper.classes()).toContain('chip-wrap');
  });

  /**
   * 왜 "없다"를 검사하나 —
   * 전에는 `.krds-check-area` 안에 `.chip-wrap`을 한 겹 더 뒀다. 두 클래스가 다
   * 있으니 "chip-wrap이 존재한다"는 검사는 **통과했다.** 그런데 바깥이
   * `display: flex`라 안쪽 `.chip-wrap`이 flex 항목으로 줄어들어, 칩이 한 줄을
   * 못 채웠다(2026-12-08 실측: 바깥 852px / 안쪽 326px).
   *
   * 둘은 바꿔 쓰는 틀이지 겹쳐 쓰는 틀이 아니다. 겹치지 **않는다**를 검사해야
   * 그때의 구조로 되돌아가는 것을 막는다.
   */
  it('chipWrap일 때 .krds-check-area와 겹쳐 쓰지 않는다', () => {
    const wrapper = mount(CheckArea, {
      props: { chipWrap: true },
      slots: { default: '<span>x</span>' },
    });
    expect(wrapper.find('.krds-check-area').exists()).toBe(false);
  });

  it('legend가 있어도 마찬가지다 — 안쪽 틀 하나만 쓴다', () => {
    const wrapper = mount(CheckArea, {
      props: { chipWrap: true, legend: '관심 분야' },
      slots: { default: '<span>x</span>' },
    });
    expect(wrapper.element.tagName).toBe('FIELDSET');
    expect(wrapper.find('.chip-wrap').exists()).toBe(true);
    expect(wrapper.find('.krds-check-area').exists()).toBe(false);
    // 칩 틀이 한 겹만 있어야 한다
    expect(wrapper.findAll('.chip-wrap')).toHaveLength(1);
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

  /**
   * 전에는 `legendHidden`이 `.sr-only`를 붙였고, 이 자리의 검사는 그 **클래스가
   * 붙었는지**만 봤다. 그래서 통과했지만 아무것도 바뀌지 않았다 — KRDS reset이
   * `.sr-only, legend, caption`을 한 규칙에 묶어 `!important`로 감추기 때문에,
   * legend는 클래스가 있든 없든 똑같이 1×1px로 잘려 있다(2026-12-08 실측).
   *
   * prop을 지웠으니 이제는 **아무 클래스도 붙지 않는 것**을 검사한다. 클래스를
   * 다시 붙이는 코드가 들어오면 "화면에서 숨길 수 있다"는 없는 선택지를 또
   * 약속하는 셈이라 여기서 막는다.
   */
  it('legend에는 클래스를 붙이지 않는다 — KRDS reset이 이미 감춘다', () => {
    const wrapper = mount(CheckArea, {
      props: { legend: '정렬 기준' },
      slots: { default: '<span>x</span>' },
    });
    expect(wrapper.get('legend').classes()).toEqual([]);
    expect(wrapper.get('legend').text()).toBe('정렬 기준');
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
