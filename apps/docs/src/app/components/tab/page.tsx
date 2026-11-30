import type { Metadata } from 'next';
import TabPage from './content';

export const metadata: Metadata = {
  title: 'Tab 탭 (Vue)',
  description:
    'KRDS 기반 Tab 컴포넌트. 원본의 role=tab 위치, 방향키·Home·End, roving tabindex를 WAI-ARIA 권고대로 바로잡았습니다. React 버전은 아직 없습니다.',
  alternates: { canonical: '/components/tab' },
};

export default function Page() {
  return <TabPage />;
}
