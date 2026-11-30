import type { Metadata } from 'next';
import LayoutPage from './content';

export const metadata: Metadata = {
  title: 'Layout 레이아웃 시스템',
  description:
    'KRDS 레이아웃 가이드. 콘텐츠 폭 1200px, .inner 클래스, 브레이크포인트 다섯 개.',
  alternates: {
    canonical: '/docs/layout',
  },
};

export default function Page() {
  return <LayoutPage />;
}
