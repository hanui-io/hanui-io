import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { axe } from '../../test/setup';
import TextList from './TextList.vue';
import type { TextListItem } from './TextList.vue';

const 안내: TextListItem[] = [
  { text: '신청 자격을 확인합니다' },
  { text: '구비 서류를 준비합니다' },
  { text: '접수처에 제출합니다' },
];

afterEach(() => {
  vi.restoreAllMocks();
});

describe('TextList 구조 (KRDS text_list.html 기준)', () => {
  it('기본은 ul.krds-info-list.decimal — 이름은 decimal이지만 점이다', () => {
    const wrapper = mount(TextList, { props: { items: 안내 } });
    const list = wrapper.element as HTMLElement;
    expect(list.tagName).toBe('UL');
    expect(list.className).toBe('krds-info-list decimal');
    expect(wrapper.findAll('li').map((li) => li.text())).toEqual([
      '신청 자격을 확인합니다',
      '구비 서류를 준비합니다',
      '접수처에 제출합니다',
    ]);
  });

  it('모양마다 KRDS 클래스가 다르다', () => {
    const cases = [
      ['dot', 'decimal', 'UL'],
      ['dash', 'dash', 'UL'],
      ['hollow', 'hollow', 'UL'],
      ['ordered', 'ordered', 'OL'],
    ] as const;
    for (const [marker, cls, tag] of cases) {
      const wrapper = mount(TextList, { props: { items: 안내, marker } });
      expect(wrapper.element.tagName).toBe(tag);
      expect((wrapper.element as HTMLElement).className).toBe(
        `krds-info-list ${cls}`
      );
    }
  });

  it('번호 목록만 ol로 낸다 — 순서가 없으면 ul이어야 한다', () => {
    expect(mount(TextList, { props: { items: 안내 } }).element.tagName).toBe(
      'UL'
    );
    expect(
      mount(TextList, { props: { items: 안내, marker: 'ordered' } }).element
        .tagName
    ).toBe('OL');
  });

  it('보조 설명을 p.info-txt로 낸다', () => {
    const wrapper = mount(TextList, {
      props: { items: [{ text: '방문 접수', note: '평일 9~18시' }] },
    });
    const note = wrapper.find('p.info-txt');
    expect(note.text()).toBe('평일 9~18시');
  });
});

describe('TextList 번호 — 원본은 손으로 적는다', () => {
  const ord = (items: TextListItem[], depth = 1) =>
    mount(TextList, { props: { items, marker: 'ordered', depth } });

  it('1단계는 1. 2. 3.', () => {
    expect(
      ord(안내)
        .findAll('.num')
        .map((s) => s.text())
    ).toEqual(['1.', '2.', '3.']);
  });

  it('2단계는 a. b. c.', () => {
    expect(
      ord(안내, 2)
        .findAll('.num')
        .map((s) => s.text())
    ).toEqual(['a.', 'b.', 'c.']);
  });

  it('3단계는 ① ② ③', () => {
    expect(
      ord(안내, 3)
        .findAll('.num')
        .map((s) => s.text())
    ).toEqual(['①', '②', '③']);
  });

  it('원 안 숫자는 ⑮까지만 있다 — 그 뒤는 숫자로 돌아간다', () => {
    const many = Array.from({ length: 16 }, (_, i) => ({ text: `${i}` }));
    const nums = ord(many, 3)
      .findAll('.num')
      .map((s) => s.text());
    expect(nums[14]).toBe('⑮');
    expect(nums[15]).toBe('16.');
  });

  it('항목을 중간에 끼워도 번호가 어긋나지 않는다 — 원본의 약점이다', async () => {
    const wrapper = ord(안내);
    await wrapper.setProps({
      items: [안내[0], { text: '수수료를 확인합니다' }, 안내[1], 안내[2]],
    });
    expect(wrapper.findAll('.num').map((s) => s.text())).toEqual([
      '1.',
      '2.',
      '3.',
      '4.',
    ]);
    expect(wrapper.findAll('li')[1].text()).toContain('수수료를 확인합니다');
  });

  it('번호가 아닌 목록에는 .num이 없다', () => {
    expect(
      mount(TextList, { props: { items: 안내 } }).findAll('.num')
    ).toHaveLength(0);
  });
});

describe('TextList 중첩', () => {
  const 중첩: TextListItem[] = [
    {
      text: '1단계',
      items: [{ text: '2단계', items: [{ text: '3단계' }] }],
    },
  ];

  it('단계마다 기본 모양이 다르다 — 점 → 하이픈 → 빈 원', () => {
    const wrapper = mount(TextList, { props: { items: 중첩 } });
    expect(
      wrapper.findAll('.krds-info-list').map((l) => l.classes().join(' '))
    ).toEqual([
      'krds-info-list decimal',
      'krds-info-list dash',
      'krds-info-list hollow',
    ]);
  });

  it('번호 목록 안은 번호 목록이 이어진다 — 원본 예제가 그렇다', () => {
    const wrapper = mount(TextList, {
      props: { items: 중첩, marker: 'ordered' },
    });
    expect(
      wrapper.findAll('.krds-info-list').map((l) => l.element.tagName)
    ).toEqual(['OL', 'OL', 'OL']);
    expect(wrapper.findAll('.num').map((s) => s.text())).toEqual([
      '1.',
      'a.',
      '①',
    ]);
  });

  it('항목마다 하위 목록 모양을 따로 정할 수 있다', () => {
    const wrapper = mount(TextList, {
      props: {
        items: [
          { text: '1단계', marker: 'ordered', items: [{ text: '2단계' }] },
        ],
      },
    });
    const lists = wrapper.findAll('.krds-info-list');
    expect(lists[1].element.tagName).toBe('OL');
    expect(lists[1].find('.num').text()).toBe('a.');
  });
});

describe('TextList 개발 중 경고', () => {
  it('items가 비면 경고한다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(TextList, { props: { items: [] } });
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('items가 비어 있습니다')
    );
  });

  it('4단계부터 경고한다 — 3단계와 모양이 같아 단계가 구분되지 않는다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(TextList, { props: { items: 안내, depth: 4 } });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('4단계입니다'));
  });

  it('3단계까지는 경고하지 않는다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount(TextList, { props: { items: 안내, depth: 3 } });
    expect(warn).not.toHaveBeenCalled();
  });
});

describe('TextList 접근성 자동 검사', () => {
  it('점 목록에서 위반이 없다', async () => {
    const wrapper = mount(TextList, {
      props: { items: 안내 },
      attachTo: document.body,
    });
    expect(await axe(wrapper.element)).toHaveNoViolations();
    wrapper.unmount();
  });

  it('중첩한 번호 목록에서 위반이 없다', async () => {
    const wrapper = mount(TextList, {
      props: {
        items: [{ text: '1단계', items: [{ text: '2단계' }] }],
        marker: 'ordered',
      },
      attachTo: document.body,
    });
    expect(await axe(wrapper.element)).toHaveNoViolations();
    wrapper.unmount();
  });
});
