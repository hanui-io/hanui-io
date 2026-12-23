import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { Tag } from './index';

const 지역 = [
  { label: '서울', value: 'seoul' },
  { label: '경기', value: 'gyeonggi' },
  { label: '인천', value: 'incheon' },
];

/**
 * KRDS `div.krds-tag-wrap` 래퍼. 선택한 조건을 늘어놓고 하나씩 지우는 자리와,
 * 분류를 링크로 거는 자리(`tag_link.html`) 둘 다 쓴다.
 *
 * KRDS에는 **태그를 지우는 자바스크립트가 없다.** 지우는 동작, 지운 뒤 초점,
 * 지웠다는 알림을 전부 쓰는 쪽이 만들어야 했다.
 *
 * **원본에서 보완한 것** — 삭제 버튼 이름이 전부 '삭제'라 어느 태그인지 알 수 없던 것,
 * 지운 뒤 초점이 `<body>`로 떨어지던 것, 지웠다는 알림이 없던 것, 누를 수 있는
 * 영역이 16×16px뿐이던 것(모양은 그대로 두고 24×24로 넓혔다).
 */
const meta = {
  title: 'Components/Tag',
  component: Tag,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    deletable: { control: 'boolean' },
  },
  args: { items: 지역, size: 'medium', deletable: true },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = { args: { size: 'small' } };
export const Large: Story = { args: { size: 'large' } };

/** 지울 수 없는 표시용 태그 */
export const ReadOnly: Story = { args: { deletable: false } };

/** 링크 태그 — 삭제 버튼이 붙지 않는다 */
export const Links: Story = {
  args: {
    deletable: false,
    items: [
      { label: '복지', href: '/tags/welfare' },
      { label: '교육', href: '/tags/education' },
      { label: '주택', href: '/tags/housing' },
    ],
  },
};
