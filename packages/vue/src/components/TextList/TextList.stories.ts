import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { TextList } from './index';
import type { TextListItem } from './TextList.vue';

const 안내: TextListItem[] = [
  {
    text: '신청 자격을 확인합니다',
    note: '만 19세 이상 세대주만 신청할 수 있습니다.',
    items: [
      { text: '주민등록상 세대주' },
      {
        text: '소득 기준 충족',
        items: [{ text: '중위소득 150% 이하' }, { text: '재산 3억 원 이하' }],
      },
    ],
  },
  { text: '구비 서류를 준비합니다' },
  { text: '접수처에 제출합니다' },
];

/**
 * KRDS `ul/ol.krds-info-list` 래퍼. 공공기관 안내문의 "유의 사항", "구비 서류"
 * 같은 목록이다. 3단계까지 중첩한다.
 *
 * **원본에서 보완한 것** — `<ol>`인데 번호를 `<span class="num">1. </span>`으로
 * 손으로 적던 것(데이터에서 자동으로 매긴다), `.decimal`이라는 이름이 숫자가 아니라
 * 6px 점을 내던 것(API에서는 `dot`으로 부른다), 4단계부터 단계가 구분되지 않는 것
 * (개발 중 경고).
 */
const meta = {
  title: 'Components/TextList',
  component: TextList,
  tags: ['autodocs'],
  argTypes: {
    marker: {
      control: 'inline-radio',
      options: ['dot', 'dash', 'hollow', 'ordered'],
    },
  },
  args: { items: 안내 },
} satisfies Meta<typeof TextList>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 기본 — 단계마다 점 → 하이픈 → 빈 원 */
export const Default: Story = {};

/** 번호 목록 — 1. → a. → ① */
export const Ordered: Story = { args: { marker: 'ordered' } };

export const Dash: Story = { args: { marker: 'dash' } };
export const Hollow: Story = { args: { marker: 'hollow' } };

/** 항목마다 하위 목록 모양을 따로 정한 경우 */
export const MixedMarkers: Story = {
  args: {
    items: [
      {
        text: '제출 서류',
        marker: 'ordered',
        items: [{ text: '신분증' }, { text: '주민등록등본' }],
      },
      { text: '문의: 1533-3713' },
    ],
  },
};
