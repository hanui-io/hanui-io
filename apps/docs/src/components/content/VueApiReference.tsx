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
 * 설치 명령은 여기 없다 — 개요의 `Installation`이 주소에 맞춰 내놓는다.
 * 개요를 감춘 문서에서는 `VueOverviewPending`이 그 자리를 대신한다.
 *
 * 표에 쓰는 API는 `scripts/build-vue-docs-meta.mjs`가 `.vue` 소스에서 **생성**한다.
 * 손으로 적으면 컴포넌트가 바뀔 때 조용히 어긋난다(이 저장소에서 이미 두 번 겪었다).
 *
 * 다루는 구획(`components`/`blocks`)은 주소에서 읽는다. 87개 문서에 일괄로 넣는
 * 자리라 넘길 값이 적을수록 빠뜨릴 데가 없다.
 */

/**
 * 유니언 타입을 **맨 바깥 `|`에서만** 쪼갠다.
 *
 * 괄호·꺾쇠 안의 `|`은 건드리지 않는다. `=>`의 `>`는 닫는 괄호가 아니다 —
 * 이걸 빼먹으면 `string | ((row: TableRow) => string | number)`의 깊이가
 * 화살표에서 0으로 떨어져 안쪽 `|`까지 쪼개진다.
 */
function splitUnion(type: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let buf = '';
  let prev = '';

  for (const ch of type) {
    if (ch === '(' || ch === '<' || ch === '[' || ch === '{') depth += 1;
    else if (ch === ')' || ch === ']' || ch === '}') depth -= 1;
    else if (ch === '>' && prev !== '=') depth -= 1;

    if (ch === '|' && depth === 0) {
      parts.push(buf.trim());
      buf = '';
    } else {
      buf += ch;
    }
    prev = ch;
  }
  parts.push(buf.trim());

  return parts.filter(Boolean);
}

/**
 * 타입 한 칸.
 *
 * 전에는 칸에 `break-all`을 줬다. 글자 단위로 끊는 속성이라 `boolean`이
 * `boolea`/`n`으로 갈라지고, 칩의 테두리와 좌우 여백까지 두 조각이 났다.
 * 게다가 `break-all`은 칸의 최소 너비를 글자 하나로 만들어, 표가 이 칸을
 * 제일 먼저 짓눌렀다 — 짧은 `boolean`조차 줄바꿈된 건 그래서다.
 *
 * 그래서 유니언을 **멤버마다 따로 칩**으로 내놓는다. 칩 하나는 절대 안 쪼개지고,
 * 줄바꿈은 멤버 경계(`|`)에서만 일어난다.
 *
 * 다만 `(page: number) => string` 꼴은 한 멤버가 통째로 길다. 이것까지 안 쪼개면
 * 칸이 400px를 요구해 설명 칸을 밀어낸다. 그래서 **공백이 있는 멤버만** 보통
 * 줄바꿈을 허용한다 — 끊기더라도 글자 사이가 아니라 띄어쓰기에서 끊긴다.
 */
function TypeCell({ type }: { type: string }) {
  const parts = splitUnion(type);

  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      {parts.map((part, i) => (
        <span key={`${part}-${i}`} className="inline-flex items-center gap-1">
          {i > 0 && <span className="text-krds-gray-50">|</span>}
          <Code
            className={part.includes(' ') ? 'break-words' : 'whitespace-nowrap'}
          >
            {part}
          </Code>
        </span>
      ))}
    </span>
  );
}
export function VueApiReference({
  title = 'API 레퍼런스',
}: {
  /** 제목을 달리 쓸 때만 넘긴다 */
  title?: string;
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
      {/*
        화면에서는 감춘다 — 바로 위 탭 이름이 이미 "API 레퍼런스"라 같은 글자가
        두 번 나온다. 지우지는 않는다: 탭 이름은 `tab` 역할이지 제목이 아니라서,
        없애면 이 탭의 표들이 **제목 없는 영역**에 떠 있게 되고 화면낭독기의
        제목 목록에서 사라진다. 개요 탭의 `id="overview"`와 같은 처리다.
      */}
      <Heading level="h2" id="vue-api" title={title} className="sr-only" />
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
                  {/* 이름·기본값은 길어야 스무 글자다. 줄바꿈을 막아야
                      `legendHidden`이 `legendHidde`/`n`으로 갈라지지 않는다. */}
                  <TableCell className="whitespace-nowrap">
                    <Code>{p.name}</Code>
                    {p.required && (
                      <span className="ml-1 text-krds-danger-base">*</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <TypeCell type={p.type} />
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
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
                  <TableCell className="whitespace-nowrap">
                    <Code>{e.name}</Code>
                  </TableCell>
                  <TableCell>
                    {e.payload ? <TypeCell type={e.payload} /> : '—'}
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
