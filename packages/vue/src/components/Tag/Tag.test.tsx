import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent, nextTick, ref } from 'vue';
import { axe } from '../../test/setup';
import Tag from './Tag.vue';
import type { TagItem } from './Tag.vue';

const items = [
  { label: '서울', value: 'seoul' },
  { label: '경기', value: 'gyeonggi' },
  { label: '인천', value: 'incheon' },
];

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Tag 구조 (KRDS tag.html 기준)', () => {
  it('div.krds-tag-wrap > span.krds-btn-tag 구조로 렌더한다', () => {
    const wrapper = mount(Tag, { props: { items } });
    const wrap = wrapper.find('.krds-tag-wrap');
    expect(wrap.element.tagName).toBe('DIV');
    expect(wrap.classes()).toContain('medium');
    expect(wrap.findAll('span.krds-btn-tag').map((s) => s.text())).toEqual([
      '서울',
      '경기',
      '인천',
    ]);
  });

  it('크기를 클래스로 낸다 — KRDS는 .small/.medium/.large로 가른다', () => {
    for (const size of ['small', 'medium', 'large'] as const) {
      const wrapper = mount(Tag, { props: { items, size } });
      expect(wrapper.find('.krds-tag-wrap').classes()).toContain(size);
    }
  });

  it('href가 있으면 a.krds-btn-tag.link로 낸다 (tag_link.html)', () => {
    const wrapper = mount(Tag, {
      props: { items: [{ label: '서울', href: '/tags/seoul' }] },
    });
    const a = wrapper.find('a.krds-btn-tag');
    expect(a.classes()).toContain('link');
    expect(a.attributes('href')).toBe('/tags/seoul');
    expect(wrapper.find('span.krds-btn-tag').exists()).toBe(false);
  });

  it('deletable이 아니면 삭제 버튼이 없다', () => {
    const wrapper = mount(Tag, { props: { items } });
    expect(wrapper.findAll('button.btn-delete')).toHaveLength(0);
  });

  it('링크 태그에는 삭제 버튼을 붙이지 않는다 — 어느 쪽이 눌리는지 알기 어렵다', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const wrapper = mount(Tag, {
      props: {
        items: [{ label: '서울', href: '/a' }, { label: '경기' }],
        deletable: true,
      },
    });
    expect(wrapper.findAll('button.btn-delete')).toHaveLength(1);
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('href가 있는 항목')
    );
  });
});

describe('Tag 접근성 — KRDS 원본에 없는 것', () => {
  it('삭제 버튼 이름에 태그 이름이 들어간다 — 원본은 전부 "삭제"다', () => {
    const wrapper = mount(Tag, { props: { items, deletable: true } });
    expect(wrapper.findAll('button.btn-delete').map((b) => b.text())).toEqual([
      '서울 삭제',
      '경기 삭제',
      '인천 삭제',
    ]);
  });

  it('삭제 버튼 이름을 직접 만들 수 있다', () => {
    const wrapper = mount(Tag, {
      props: {
        items,
        deletable: true,
        deleteLabel: (i: { label: string }) => `${i.label} 조건 빼기`,
      },
    });
    expect(wrapper.find('button.btn-delete').text()).toBe('서울 조건 빼기');
  });

  it('지우면 role=status에 무엇을 지웠는지 쓴다 — 원본은 아무 말도 하지 않는다', async () => {
    const wrapper = mount(Tag, { props: { items, deletable: true } });
    expect(wrapper.find('[role="status"]').text()).toBe('');
    await wrapper.findAll('button.btn-delete')[1].trigger('click');
    expect(wrapper.find('[role="status"]').text()).toBe(
      '경기 태그를 지웠습니다.'
    );
  });

  it('묶음 이름을 붙일 수 있다', () => {
    expect(
      mount(Tag, { props: { items, label: '선택한 지역' } })
        .find('.krds-tag-wrap')
        .attributes('aria-label')
    ).toBe('선택한 지역');
  });

  it('이름을 안 주면 aria-label을 비워 둔다 — 빈 이름은 소음이다', () => {
    expect(
      mount(Tag, { props: { items } })
        .find('.krds-tag-wrap')
        .attributes('aria-label')
    ).toBeUndefined();
  });
});

describe('Tag 삭제 — 눌린 버튼이 사라진 뒤 초점', () => {
  /**
   * 실제 쓰는 모양으로 띄운다 — 부모가 delete를 받아 그 자리에서 목록을 줄인다.
   * 처음엔 테스트에서 지운 뒤에 props를 바꿨는데, 그러면 초점을 옮긴 **다음에**
   * 버튼이 사라져 body로 떨어진다. 검사가 아니라 검사 쪽이 틀린 것이었다.
   */
  const mountHost = (initial = items) => {
    const H = defineComponent({
      components: { Tag },
      setup() {
        const live = ref([...initial]);
        return {
          live,
          onDelete: (_i: TagItem, index: number) => live.value.splice(index, 1),
        };
      },
      template: '<Tag :items="live" deletable @delete="onDelete" />',
    });
    return mount(H, { attachTo: document.body });
  };

  const focusText = () => document.activeElement?.textContent?.trim();

  it('delete 이벤트에 항목과 순번을 함께 낸다', async () => {
    const wrapper = mount(Tag, {
      props: { items, deletable: true },
      attachTo: document.body,
    });
    await wrapper.findAll('button.btn-delete')[1].trigger('click');
    expect(wrapper.emitted('delete')?.[0]).toEqual([items[1], 1]);
    wrapper.unmount();
  });

  it('지운 자리의 다음 태그로 초점을 옮긴다', async () => {
    const wrapper = mountHost();
    await wrapper.findAll('button.btn-delete')[0].trigger('click');
    await nextTick();
    expect(focusText()).toBe('경기 삭제');
    expect(wrapper.findAll('button.btn-delete')).toHaveLength(2);
    wrapper.unmount();
  });

  it('마지막을 지우면 이전 태그로 간다 — body로 떨어지지 않는다', async () => {
    const wrapper = mountHost();
    await wrapper.findAll('button.btn-delete')[2].trigger('click');
    await nextTick();
    expect(focusText()).toBe('경기 삭제');
    expect(document.activeElement).not.toBe(document.body);
    wrapper.unmount();
  });

  it('다 지우면 래퍼로 간다 — 래퍼는 Tab 순서에 끼지 않는다', async () => {
    const wrapper = mountHost([items[0]]);
    await wrapper.find('button.btn-delete').trigger('click');
    await nextTick();
    const wrap = wrapper.find('.krds-tag-wrap').element;
    expect(document.activeElement).toBe(wrap);
    expect(wrap.getAttribute('tabindex')).toBe('-1');
    wrapper.unmount();
  });

  it('가운데를 연달아 지워도 초점이 계속 목록 안에 머문다', async () => {
    const wrapper = mountHost();
    await wrapper.findAll('button.btn-delete')[1].trigger('click');
    await nextTick();
    expect(focusText()).toBe('인천 삭제');
    (document.activeElement as HTMLButtonElement).click();
    await nextTick();
    expect(focusText()).toBe('서울 삭제');
    wrapper.unmount();
  });
});

describe('Tag 접근성 자동 검사', () => {
  it('지울 수 있는 태그에서 위반이 없다', async () => {
    const wrapper = mount(Tag, {
      props: { items, deletable: true },
      attachTo: document.body,
    });
    expect(await axe(wrapper.element)).toHaveNoViolations();
    wrapper.unmount();
  });

  it('링크 태그에서 위반이 없다', async () => {
    const wrapper = mount(Tag, {
      props: {
        items: [
          { label: '서울', href: '/a' },
          { label: '경기', href: '/b' },
        ],
      },
      attachTo: document.body,
    });
    expect(await axe(wrapper.element)).toHaveNoViolations();
    wrapper.unmount();
  });
});
