'use client';

import { usePathname } from 'next/navigation';
import {
  Body,
  Code,
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from '@hanui/react';
import { useFramework } from '../FrameworkTabs';
import { Heading } from './Heading';
import { CodeBlock } from './CodeBlock';
import { vueDocMode } from '@/lib/vue-availability.mjs';
import vueApi from '@/lib/vue-api.json';
import vueBlocks from '@/lib/vue-blocks.json';

type VueProp = {
  name: string;
  type: string;
  required: boolean;
  description: string;
  default: string | null;
};
type VueEmit = { name: string; payload: string; description: string };
type VueComponentApi = {
  component: string;
  install: string;
  description: string;
  props: VueProp[];
  emits: VueEmit[];
  slots: string[];
};

/**
 * Vue 컴포넌트의 props·이벤트·슬롯 표. **API 레퍼런스 안**에 들어간다.
 *
 * 전에는 이 내용이 페이지 맨 위 회색 상자(`VueDocSupplement`)에 있었다. 개요를
 * 보러 온 사람에게 표부터 들이미는 자리라 2026-11-30에 옮겼다 — props는 API
 * 레퍼런스의 일부지, 페이지 머리말이 아니다.
 *
 * 표에 쓰는 API는 `scripts/build-vue-docs-meta.mjs`가 `.vue` 소스에서 **생성**한다.
 * 손으로 적으면 컴포넌트가 바뀔 때 조용히 어긋난다(이 저장소에서 이미 두 번 겪었다).
 *
 * 다루는 구획(`components`/`blocks`)은 주소에서 읽는다. 87개 문서에 일괄로 넣는
 * 자리라 넘길 값이 적을수록 빠뜨릴 데가 없다.
 */
export function VueApiReference({
  title = 'API 레퍼런스',
  note = true,
}: {
  /** 제목을 달리 쓸 때만 넘긴다 */
  title?: string;
  /** 같은 페이지의 나머지가 React 기준이라는 한 줄 안내 */
  note?: boolean;
}) {
  const { framework } = useFramework();
  const pathname = usePathname();
  const section =
    String(pathname ?? '')
      .split('/')
      .filter(Boolean)[0] === 'blocks'
      ? 'blocks'
      : 'components';
  const source = (section === 'blocks' ? vueBlocks : vueApi) as Record<
    string,
    VueComponentApi
  >;
  const result = vueDocMode(framework, pathname, source, section);

  // React 주소이거나 Vue 버전이 없는 문서에는 아무것도 붙이지 않는다.
  // "Vue 버전이 없다"는 안내는 페이지 머리의 VueDocSupplement가 맡는다.
  if (result.mode !== 'api') return null;

  const api = source[result.slug];

  return (
    <div className="mt-8">
      <Heading level="h2" id="vue-api" title={title} />
      {api.description && (
        <Body className="mt-2 text-krds-gray-70">{api.description}</Body>
      )}
      {note && (
        <Body className="mt-2 text-krds-gray-70">
          이 페이지의 나머지 예제와 코드는 <strong>React 기준</strong>입니다.
          Vue에서는 아래 표를 보세요.
        </Body>
      )}

      <Heading level="h3" id="vue-api-install" title="설치" />
      <CodeBlock
        code={`npx hanui add ${api.install} --framework vue`}
        language="bash"
        showLineNumbers={false}
      />

      {api.props.length > 0 && (
        <>
          <Heading level="h3" id="vue-api-props" title="Props" />
          <Table>
            {/* TableHeader가 <thead>, TableHead가 <th>다. 뒤집어 쓰면
                머리글이 한 줄이 아니라 세로로 쌓인다. */}
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead>타입</TableHead>
                <TableHead>기본값</TableHead>
                <TableHead>설명</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {api.props.map((p) => (
                <TableRow key={p.name}>
                  <TableCell>
                    <Code>{p.name}</Code>
                    {p.required && (
                      <span className="ml-1 text-krds-danger-base">*</span>
                    )}
                  </TableCell>
                  <TableCell className="break-all">
                    <Code>{p.type}</Code>
                  </TableCell>
                  <TableCell>
                    {p.default ? <Code>{p.default}</Code> : '—'}
                  </TableCell>
                  <TableCell>{p.description || '—'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}

      {api.emits.length > 0 && (
        <>
          <Heading level="h3" id="vue-api-emits" title="이벤트" />
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead>페이로드</TableHead>
                <TableHead>설명</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {api.emits.map((e) => (
                <TableRow key={e.name}>
                  <TableCell>
                    <Code>{e.name}</Code>
                  </TableCell>
                  <TableCell>
                    <Code>{e.payload || '—'}</Code>
                  </TableCell>
                  <TableCell>{e.description || '—'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}

      {api.slots.length > 0 && (
        <>
          <Heading level="h3" id="vue-api-slots" title="슬롯" />
          <Body>
            {api.slots.map((s, i) => (
              <span key={s}>
                {i > 0 && ', '}
                <Code>{s}</Code>
              </span>
            ))}
          </Body>
        </>
      )}
    </div>
  );
}
