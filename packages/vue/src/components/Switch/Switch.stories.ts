import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { Switch } from './index';

/**
 * KRDS `.krds-form-toggle-switch` 래퍼. **켜는 즉시 적용되는 설정**에 쓴다 —
 * 저장 버튼을 눌러야 반영되는 값이라면 Checkbox가 맞다.
 *
 * **원본에서 보완한 것** — 체크박스로 읽히던 것(`role="switch"`), 포커스 표시가
 * KRDS JS에 달려 있던 것, 움직임을 줄여 달라는 설정을 무시하던 0.4s 전환.
 */
const meta = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['medium', 'large'] },
  },
  args: { label: '야간 알림 받기' },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 기본 — 크기는 large(KRDS 기본값) */
export const Default: Story = {};

export const On: Story = { args: { modelValue: true } };
export const Medium: Story = { args: { size: 'medium' } };
export const Disabled: Story = { args: { disabled: true } };
export const DisabledOn: Story = { args: { disabled: true, modelValue: true } };
