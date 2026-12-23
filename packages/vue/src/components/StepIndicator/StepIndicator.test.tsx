import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { axe } from '../../test/setup';
import StepIndicator from './StepIndicator.vue';

const items = [
  { label: '유의 사항 확인' },
  { label: '신청인 정보' },
  { label: '이사 전 살던 곳' },
  { label: '이사 온 곳' },
  { label: '신청 내용 확인' },
];

const mountAt = (current: number, extra = {}) =>
  mount(StepIndicator, { props: { items, current, ...extra } });

afterEach(() => {
  vi.restoreAllMocks();
});

describe('StepIndicator 구조 (KRDS step_indicator.html 기준)', () => {
  it('ol.krds-step-wrap > li > span > i.step + span.step-tit 구조로 렌더한다', () => {
    const wrapper = mountAt(3);
    const ol = wrapper.element as HTMLElement;
    expect(ol.tagName).toBe('OL');
    expect(ol.className).toBe('krds-step-wrap');

    const lis = wrapper.findAll('ol.krds-step-wrap > li');
    expect(lis).toHaveLength(5);
    expect(lis.map((li) => li.find('span > i.step').text())).toEqual([
      '1단계',
      '2단계',
      '3단계',
      '4단계',
      '5단계',
    ]);
    expect(lis.map((li) => li.find('span > span.step-tit').text())).toEqual(
      items.map((i) => i.label)
    );
  });

  it('단계 번호 글자를 직접 줄 수 있다', () => {
    const wrapper = mount(StepIndicator, {
      props: { items: [{ label: '확인', step: '마지막' }], current: 1 },
    });
    expect(wrapper.find('i.step').text()).toBe('마지막');
  });

  it('완료·현재·남음을 KRDS 클래스로 가른다', () => {
    const wrapper = mountAt(3);
    expect(
      wrapper.findAll('li').map((li) => li.attributes('class') ?? '')
    ).toEqual(['done', 'done', 'active', '', '']);
  });

  it('첫 단계면 완료가 없고, 마지막 단계면 남은 것이 없다', () => {
    expect(
      mountAt(1)
        .findAll('li')
        .map((li) => li.attributes('class') ?? '')
    ).toEqual(['active', '', '', '', '']);
    expect(
      mountAt(5)
        .findAll('li')
        .map((li) => li.attributes('class') ?? '')
    ).toEqual(['done', 'done', 'done', 'done', 'active']);
  });
});

describe('StepIndicator 접근성 — KRDS 원본에 없는 것', () => {
  it('목록에 이름을 붙인다 — 원본은 "목록, 항목 5개"로만 읽힌다', () => {
    expect(mountAt(3).attributes('aria-label')).toBe('진행 단계');
    expect(
      mountAt(3, { label: '전입신고 진행 단계' }).attributes('aria-label')
    ).toBe('전입신고 진행 단계');
  });

  it('현재 단계에 aria-current="step"을 붙인다 — 원본에 없다', () => {
    const lis = mountAt(3).findAll('li');
    expect(lis.map((li) => li.attributes('aria-current'))).toEqual([
      undefined,
      undefined,
      'step',
      undefined,
      undefined,
    ]);
  });

  it('완료한 단계를 보조기술에 알린다 — 원본은 체크 아이콘이 CSS 배경이라 안 읽힌다', () => {
    const lis = mountAt(3).findAll('li');
    expect(lis[0].find('.sr-only').text()).toBe('완료');
    expect(lis[1].find('.sr-only').text()).toBe('완료');
    expect(lis[3].find('.sr-only').exists()).toBe(false);
    expect(lis[4].find('.sr-only').exists()).toBe(false);
  });

  it('현재단계 안내는 남기되 <em>이 아니라 <span>으로 낸다 — 상태이지 강조가 아니다', () => {
    const current = mountAt(3).findAll('li')[2];
    const sr = current.find('.sr-only');
    expect(sr.text()).toBe('현재단계');
    expect(sr.element.tagName).toBe('SPAN');
    expect(current.find('em').exists()).toBe(false);
  });

  it('완료와 현재 안내가 한 항목에 겹치지 않는다', () => {
    const lis = mountAt(3).findAll('li');
    expect(lis[2].findAll('.sr-only')).toHaveLength(1);
  });
});

describe('StepIndicator 개발 중 경고', () => {
  it('items가 비면 경고한다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(StepIndicator, { props: { items: [], current: 1 } });
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('items가 비어 있습니다')
    );
  });

  it('current가 범위를 벗어나면 경고한다 — 현재 단계가 어디에도 안 보인다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const wrapper = mountAt(9);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('current(9)'));
    // 경고만 하고 그대로 그린다 — 터지지 않는다
    expect(wrapper.findAll('li.active')).toHaveLength(0);
    expect(wrapper.findAll('li')).toHaveLength(5);
  });

  it('current가 0 이하여도 터지지 않는다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const wrapper = mountAt(0);
    expect(warn).toHaveBeenCalled();
    expect(
      wrapper.findAll('li').map((li) => li.attributes('class') ?? '')
    ).toEqual(['', '', '', '', '']);
  });
});

describe('StepIndicator 접근성 자동 검사', () => {
  it('중간 단계에서 위반이 없다', async () => {
    const wrapper = mountAt(3, { attachTo: document.body });
    expect(await axe(wrapper.element)).toHaveNoViolations();
    wrapper.unmount();
  });

  it('첫 단계에서 위반이 없다', async () => {
    const wrapper = mountAt(1, { attachTo: document.body });
    expect(await axe(wrapper.element)).toHaveNoViolations();
    wrapper.unmount();
  });

  it('마지막 단계에서 위반이 없다', async () => {
    const wrapper = mountAt(5, { attachTo: document.body });
    expect(await axe(wrapper.element)).toHaveNoViolations();
    wrapper.unmount();
  });
});
