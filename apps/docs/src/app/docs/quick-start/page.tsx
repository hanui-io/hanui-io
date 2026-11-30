import type { Metadata } from 'next';
import QuickStartPage from './content';

export const metadata: Metadata = {
  title: '빠른 시작',
  description:
    '@hanui/vue 빠른 시작. 패키지 하나 설치하고 스타일시트 한 줄 불러오면 끝입니다.',
  alternates: {
    canonical: '/docs/quick-start',
  },
};

export default function Page() {
  return <QuickStartPage />;
}
