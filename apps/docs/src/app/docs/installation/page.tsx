import type { Metadata } from 'next';
import InstallationPage from './content';

export const metadata: Metadata = {
  title: '설치 가이드',
  description:
    '@hanui/vue 설치 방법. 패키지 설치와 스타일시트 연결, Vite·Nuxt 설정, 소스 복사 설치.',
  alternates: {
    canonical: '/docs/installation',
  },
};

export default function Page() {
  return <InstallationPage />;
}
