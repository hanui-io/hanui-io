import type { Metadata } from 'next';
import IntroductionPage from './content';

export const metadata: Metadata = {
  title: '소개',
  description:
    'HANUI는 KRDS 원본 마크업과 CSS를 그대로 쓰는 공공 웹용 Vue 3 컴포넌트 라이브러리입니다. 의존성은 Vue 하나, 접근성 결함은 고쳐서 넣었습니다.',
  alternates: {
    canonical: '/docs/introduction',
  },
};

export default function Page() {
  return <IntroductionPage />;
}
