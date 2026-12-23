import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { StepIndicator } from './index';

const 전입신고 = [
  { label: '유의 사항 확인' },
  { label: '신청인 정보' },
  { label: '이사 전 살던 곳' },
  { label: '이사 온 곳' },
  { label: '신청 내용 확인' },
];

/**
 * KRDS `ol.krds-step-wrap` 래퍼. 민원 신청처럼 여러 쪽에 걸친 흐름에서
 * "지금 몇 단계인지"를 보여 준다. JS 동작이 없고 현재 단계는 `current`로 받는다.
 *
 * **원본에서 보완한 것** — 완료한 단계가 보조기술에 전혀 전달되지 않던 것(체크
 * 아이콘이 CSS 배경이다), 목록에 없던 이름, 없던 `aria-current="step"`,
 * 죽어 있던 `--krds-step--padding-txt-right`(모바일 실측 0px 의도 → 20px),
 * 긴 단계명이 만들던 가로 스크롤(768px 실측 105px).
 *
 * **767px 이하에서는 단계 이름이 보이지 않는다** — KRDS가 그렇게 설계했다.
 * 쪽 제목에 단계명을 같이 적는 것을 권한다.
 *
 * 원본 예제: reference/krds-uiux/html/code/step_indicator.html
 */
const meta = {
  title: 'Components/StepIndicator',
  component: StepIndicator,
  tags: ['autodocs'],
  argTypes: {
    current: { control: { type: 'number', min: 1, max: 5 } },
    label: { control: 'text' },
  },
  args: { items: 전입신고, current: 3, label: '전입신고 진행 단계' },
} satisfies Meta<typeof StepIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** 첫 단계 — 완료한 것이 없다 */
export const First: Story = { args: { current: 1 } };

/** 마지막 단계 — 남은 것이 없다 */
export const Last: Story = { args: { current: 5 } };

/** 단계 번호 글자를 직접 준 경우 */
export const CustomStepText: Story = {
  args: {
    items: [
      { label: '약관 동의', step: '1' },
      { label: '본인 확인', step: '2' },
      { label: '신청서 작성', step: '3' },
    ],
    current: 2,
  },
};

/** 긴 단계명 — 768~1023px에서 줄바꿈된다(원본은 가로 스크롤이 생긴다) */
export const LongLabels: Story = {
  args: {
    items: [
      { label: '유의 사항 및 구비서류 확인' },
      { label: '신청인 기본 정보 입력' },
      { label: '이사 전 살던 곳 주소 확인' },
      { label: '이사 온 곳 주소 입력' },
      { label: '신청 내용 확인 및 제출' },
    ],
    current: 3,
  },
};
