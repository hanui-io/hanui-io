import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { Accordion } from './index';

const faqItems = [
  { title: '신청은 어떻게 하나요?', value: 'apply' },
  { title: '구비 서류가 무엇인가요?', value: 'docs' },
  { title: '처리 기간은 얼마나 걸리나요?', value: 'period' },
];

const panels = `
  <template #panel-0><p>정부24에서 온라인으로, 또는 주소지 관할 주민센터를 방문해 신청합니다.</p></template>
  <template #panel-1><p>신분증과 신청서가 필요합니다. 대리 신청은 위임장을 함께 냅니다.</p></template>
  <template #panel-2><p>접수일로부터 영업일 기준 3일 이내에 처리됩니다.</p></template>
`;

/**
 * KRDS `.krds-accordion` 래퍼. 제목은 진짜 제목 태그(`headingLevel`) 안의 버튼이고,
 * 펼침 상태는 `aria-expanded`로 전달된다.
 *
 * **원본에서 보완한 것** — 펼친 내용이 `max-height: 100vh`에서 잘리던 것(실측:
 * 375×667에서 3102px 중 2435px), HTML에 없던 `aria-expanded`, 초기화 때마다 id를
 * 난수로 덮어쓰던 것, `<h5>`로 박힌 제목 단계, 없던 방향키·Home·End.
 *
 * 원본 예제: reference/krds-uiux/html/code/accordion.html, accordion_line.html
 */
const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'line'] },
    multiple: { control: 'boolean' },
    headingLevel: { control: 'inline-radio', options: [2, 3, 4, 5, 6] },
  },
  args: {
    items: faqItems,
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 기본 — 한 번에 하나만 펼친다 (KRDS singleOpen) */
export const Default: Story = {
  render: (args) => ({
    components: { Accordion },
    setup: () => ({ args }),
    template: `<Accordion v-bind="args">${panels}</Accordion>`,
  }),
};

/** 선형 — accordion_line.html의 `.type-line` */
export const Line: Story = {
  args: { variant: 'line' },
  render: Default.render,
};

/** 여러 항목을 동시에 펼친다 (KRDS multiOpen). v-model은 배열이다 */
export const Multiple: Story = {
  args: { multiple: true, modelValue: ['apply', 'period'] },
  render: Default.render,
};

/** 펼칠 수 없는 항목 — 눌러도 열리지 않고 방향키도 건너뛴다 */
export const WithDisabled: Story = {
  args: {
    items: [
      faqItems[0]!,
      { title: '안내 준비 중', value: 'soon', disabled: true },
      faqItems[2]!,
    ],
  },
  render: Default.render,
};

/**
 * 긴 내용 — 원본은 화면보다 길면 넘는 부분을 볼 수 없었다
 * (`max-height: 100vh` + `overflow: hidden`). 여기서는 다 보인다.
 */
export const LongContent: Story = {
  args: { modelValue: 'apply' },
  render: (args) => ({
    components: { Accordion },
    setup: () => ({ args }),
    template: `
      <Accordion v-bind="args">
        <template #panel-0>
          <p v-for="n in 40" :key="n">{{ n }}. 긴 안내 문단입니다. 화면 높이를 넘어도 잘리지 않습니다.</p>
        </template>
        <template #panel-1><p>두 번째 항목.</p></template>
        <template #panel-2><p>세 번째 항목.</p></template>
      </Accordion>`,
  }),
};
