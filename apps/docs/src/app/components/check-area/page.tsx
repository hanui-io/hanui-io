import type { Metadata } from 'next';
import CheckAreaPage from './content';

export const metadata: Metadata = {
  title: 'CheckArea 선택 묶음 (Vue)',
  description:
    'KRDS 기반 CheckArea 컴포넌트. 체크박스·라디오 묶음의 배치와 그룹 이름을 맡습니다. KRDS 원본에 없던 fieldset·legend를 보완했습니다. React 버전은 아직 없습니다.',
  alternates: { canonical: '/components/check-area' },
};

export default function Page() {
  return <CheckAreaPage />;
}
