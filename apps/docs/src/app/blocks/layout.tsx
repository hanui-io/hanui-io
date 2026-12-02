import type { ReactNode } from 'react';
import { DocsContentLayout } from '@/components/layout/DocsContentLayout';

/**
 * 안내 페이지(묘비) 한 장만 감싼다. `/kits`와 같은 모양이다.
 *
 * 전에 있던 `VueDocSupplement section="blocks"`는 뺐다 — 블록 문서 28개에
 * "이 블록은 Vue 버전이 없습니다"를 붙여주던 장치인데, 붙일 문서가 없다.
 */
export default function BlocksLayout({ children }: { children: ReactNode }) {
  return <DocsContentLayout>{children}</DocsContentLayout>;
}
