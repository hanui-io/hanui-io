'use client';

import {
  PageSection as Section,
  Heading,
  Subsection,
  Installation,
  VuePreview,
  CodeBlock,
} from '@/components/content';
import { Body, Card, CardBody, Code, List, ListItem } from '@hanui/react';

/**
 * `/components/file-upload`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function FileUploadVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          파일을 고르거나 끌어다 놓고, 올라간 목록을 보여줍니다.{' '}
          <strong>실제 전송은 이 컴포넌트가 하지 않습니다</strong> — 앱이{' '}
          <Code>add</Code> 이벤트를 받아 항목의 <Code>status</Code>를{' '}
          <Code>uploading</Code> → <Code>done</Code>/<Code>error</Code>로
          바꿉니다.
        </Body>
        <VuePreview
          slug="file-upload"
          title="FileUpload 컴포넌트 미리보기"
          minHeight={700}
        />
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="file-upload" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { ref } from 'vue';
import { FileUpload, type FileUploadItem } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/file-upload.css';
import '@hanui/vue/styles/button.css';

const files = ref<FileUploadItem[]>([]);

async function onAdd(items: FileUploadItem[]) {
  for (const item of items) {
    if (item.status === 'error') continue;   // 형식·크기 오류는 이미 걸러져 있다
    item.status = 'uploading';
    try {
      await upload(item.file!);
      item.status = 'done';
    } catch {
      item.status = 'error';
      item.error = '전송에 실패했습니다. 다시 시도해 주세요.';
    }
  }
}
</script>

<template>
  <FileUpload
    v-model="files"
    title="증빙서류"
    guide-text="hwp, pdf, jpg, png / 한 개 10MB까지 / 최대 5개"
    accept=".hwp,.pdf,.jpg,.png"
    :max-size="10 * 1024 * 1024"
    :max-files="5"
    @add="onAdd"
  />
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>형식·크기 오류와 개수 초과는 다르게 다룹니다.</strong>{' '}
              형식·크기가 어긋난 파일은 KRDS처럼 <strong>목록에 남기고</strong>{' '}
              <Code>is-error</Code>와 안내 문구를 붙입니다 — 무엇이 왜
              거절됐는지 보여야 고칠 수 있기 때문입니다. 개수를 넘긴 파일은{' '}
              <strong>아예 넣지 않고</strong> <Code>reject</Code> 이벤트로
              알립니다.
            </Body>
          </CardBody>
        </Card>
        <Body className="leading-relaxed mt-4">
          <Code>guide-text</Code>에{' '}
          <strong>받는 형식과 한도를 적으세요.</strong> <Code>accept</Code>만
          주면 파일 선택창이 걸러주지만, 끌어다 놓는 사람에게는 아무 안내가
          없습니다.
        </Body>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading
            level="h3"
            title="이미 올라간 목록 보여주기"
            description="서버에 있는 첨부를 v-model에 넣어 두면 수정 화면에서 그대로 보입니다. file 없이 id·name·size만 있으면 됩니다."
          />
          <CodeBlock
            language="vue"
            code={`const files = ref<FileUploadItem[]>([
  { id: 'f1', name: '위임장.hwp', size: 17408, status: 'done' },
  {
    id: 'f3',
    name: '통장사본.bmp',
    size: 4194304,
    status: 'error',
    error: 'bmp는 올릴 수 없습니다. hwp·pdf·jpg·png로 바꿔 주세요.',
  },
]);`}
          />
          <Body className="leading-relaxed mt-3">
            목록의 이름은 KRDS 표기를 따라 <Code>위임장 [hwp, 17KB]</Code>처럼
            보입니다 — 확장자와 크기를 함께 읽어, 잘못 올린 파일을 이름만으로
            가려낼 수 있습니다.
          </Body>
        </Subsection>
      </Section>

      {/* 5. 접근성 */}
      <Section level="h2">
        <Heading level="h2" id="accessibility" title="접근성" />
        <Card variant="filled">
          <CardBody>
            <List>
              <ListItem>
                추가·삭제·오류를 <strong>화면낭독기에 알립니다.</strong> 파일이
                목록에 붙는 것은 화면에서만 보이는 변화라, 알리지 않으면 아무
                일도 일어나지 않은 것처럼 들립니다.
              </ListItem>
              <ListItem>
                삭제하면 <strong>다음 항목으로 초점을 옮깁니다.</strong> 마지막
                항목이었으면 파일 선택 버튼으로 갑니다 — 사라진 버튼에 초점이
                남지 않게 합니다.
              </ListItem>
              <ListItem>
                오류는 색만이 아니라 <strong>글로도 말합니다</strong>(WCAG
                1.4.1).
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed mb-3">
                <strong>끌어다 놓기가 동작하지 않았습니다.</strong> KRDS{' '}
                <Code>ui-script.js</Code>의 <Code>krds_fileUpload</Code>는 드롭
                영역에 &lsquo;drag 임시&rsquo; 표시만 하고,{' '}
                <strong>떨어뜨린 파일로는 아무 일도 하지 않습니다.</strong>{' '}
                동작을 채웠습니다.
              </Body>
              <Body className="leading-relaxed">
                <strong>
                  <Code>&lt;label for&gt;</Code> 안의{' '}
                  <Code>&lt;button&gt;</Code> 중첩을 쓰지 않습니다.
                </strong>{' '}
                KRDS 원본 마크업은 레이블 안에 다른 컨트롤을 넣는데{' '}
                <strong>HTML 규칙 위반</strong>이고, 레이블을 누를 때 어느 쪽이
                반응할지 브라우저마다 다릅니다. 원본 JS가 하는 것처럼 버튼
                클릭으로 <Code>input</Code>을 엽니다.
              </Body>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
