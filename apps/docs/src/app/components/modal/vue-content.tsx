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
 * `/components/modal`의 **Vue 개요**. `WhenVueApi` 안에서만 그려진다.
 * 규격은 docs/component-doc-page.md.
 */
export function ModalVueContent() {
  return (
    <>
      {/* 1. 개요 */}
      <Section level="h2">
        <Heading level="h2" id="overview" title="개요" className="sr-only" />
        <Body className="leading-relaxed mb-4">
          화면을 덮고 하나만 묻는 대화상자입니다. 마크업·클래스 전환·첫 초점·
          중첩 z-index는 KRDS <Code>ui-script.js</Code>를 따르되,{' '}
          <strong>원본 JS의 결함 넷을 여기서 바로잡았습니다</strong>(아래
          &lsquo;보완한 것&rsquo; 참고).
        </Body>
        <VuePreview
          slug="modal"
          title="Modal 컴포넌트 미리보기"
          minHeight={330}
        />
        <div className="mt-4">
          <CodeBlock
            language="vue"
            code={`<Modal v-model:open="open" title="신청을 취소할까요?">
  <p>취소하면 지금까지 적은 내용이 모두 사라집니다.</p>

  <template #footer="{ close }">
    <button type="button" class="krds-btn medium secondary" @click="close">돌아가기</button>
    <button type="button" class="krds-btn medium primary" @click="close">취소하기</button>
  </template>
</Modal>`}
          />
        </div>
        <Body className="leading-relaxed mt-3">
          미리보기의 버튼을 눌러 보세요. 열리면{' '}
          <strong>초점이 안으로 들어가고 바깥은 막힙니다.</strong> Esc로
          닫힙니다.
        </Body>
      </Section>

      {/* 2. 설치 */}
      <Section level="h2">
        <Installation componentName="modal" />
      </Section>

      {/* 3. 사용법 */}
      <Section level="h2">
        <Heading level="h2" id="usage" title="사용법" />
        <CodeBlock
          language="vue"
          code={`<script setup lang="ts">
import { ref } from 'vue';
import { Modal } from '@hanui/vue';
import '@hanui/vue/styles/base.css';
import '@hanui/vue/styles/modal.css';
import '@hanui/vue/styles/button.css';  // 안쪽 버튼

const open = ref(false);
</script>

<template>
  <button type="button" class="krds-btn medium primary" @click="open = true">
    신청 취소하기
  </button>

  <Modal v-model:open="open" title="신청을 취소할까요?">
    <p>취소하면 지금까지 적은 내용이 모두 사라집니다.</p>
  </Modal>
</template>`}
        />
        <Card variant="filled" className="mt-4">
          <CardBody>
            <Body className="leading-relaxed">
              <strong>
                기본적으로 <Code>body</Code>로 옮겨 그립니다(
                <Code>teleport</Code>
                ).
              </strong>{' '}
              그래야 바깥 요소의 <Code>overflow</Code>나 <Code>transform</Code>
              에 갇히지 않습니다. 위 미리보기는 iframe 높이를 재야 해서{' '}
              <Code>:teleport=&quot;false&quot;</Code>로 껐습니다 —{' '}
              <strong>실제 앱에서는 기본값을 그대로 두세요.</strong>
            </Body>
          </CardBody>
        </Card>
        <Body className="leading-relaxed mt-4">
          <Code>type</Code>으로 모양을 바꿉니다 — <Code>full</Code>은 화면 전체,{' '}
          <Code>bottom-sheet</Code>는 아래에서 올라옵니다. 바깥을 눌러 닫으려면{' '}
          <Code>close-on-backdrop</Code>을 주세요.{' '}
          <strong>기본은 꺼져 있습니다</strong> — 긴 글을 적다가 실수로 바깥을
          눌러 잃는 일을 막기 위해서입니다.
        </Body>
      </Section>

      {/* 4. 예제 */}
      <Section level="h2">
        <Heading level="h2" id="examples" title="예제" />

        <Subsection level="h3">
          <Heading
            level="h3"
            title="바닥 버튼 줄"
            description="footer 슬롯에 넣은 것은 .modal-btn.btn-wrap으로 묶입니다. 슬롯은 close 함수를 넘겨주므로 바깥에서 open을 직접 다루지 않아도 됩니다."
          />
          <CodeBlock
            language="vue"
            code={`<template #footer="{ close }">
  <button type="button" class="krds-btn medium secondary" @click="close">돌아가기</button>
  <button type="button" class="krds-btn medium primary" @click="submit">제출</button>
</template>`}
          />
          <Body className="leading-relaxed mt-3">
            기본 슬롯도 같은 <Code>close</Code>를 받습니다 —{' '}
            <Code>
              &lt;template #default=&quot;{'{'} close {'}'}&quot;&gt;
            </Code>
            .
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
                <Code>role=&quot;dialog&quot;</Code>·<Code>aria-modal</Code>이
                붙고, <Code>aria-labelledby</Code>가 제목을 가리킵니다.
              </ListItem>
              <ListItem>
                열리면 안쪽 첫 요소로 초점이 가고,{' '}
                <strong>Tab이 모달 안에서만 돕니다.</strong> 바깥은{' '}
                <Code>inert</Code>로 막습니다.
              </ListItem>
              <ListItem>
                배경 스크롤을 잠급니다. 닫으면{' '}
                <strong>원래 상태로 되돌립니다</strong> — 원래부터{' '}
                <Code>inert</Code>였던 요소는 그대로 둡니다.
              </ListItem>
              <ListItem>
                닫기 버튼의 이름은 <Code>.sr-only</Code> 글자입니다. ✕
                아이콘에는 <Code>aria-hidden</Code>이 붙습니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
        <Subsection level="h3">
          <Heading level="h3" title="KRDS 원본에서 보완한 것" />
          <Card variant="filled">
            <CardBody>
              <Body className="leading-relaxed mb-3">
                KRDS <Code>ui-script.js</Code>의 <Code>krds_modal</Code>에서
                넷을 고쳤습니다.
              </Body>
              <List>
                <ListItem>
                  <strong>Esc가 한 번만 듣던 것.</strong> 리스너가{' '}
                  <Code>{'{ once: true }'}</Code>라{' '}
                  <strong>
                    다른 키를 먼저 누르면 Esc로 닫히지 않았습니다.
                  </strong>{' '}
                  이제 늘 듣습니다.
                </ListItem>
                <ListItem>
                  <strong>초점 가두기가 굳어 있던 것.</strong> 대상 목록을 열 때
                  한 번만 계산해, 모달 안에서 버튼이 생기거나 사라지면{' '}
                  <strong>초점이 바깥으로 샜습니다.</strong> Tab마다 다시
                  셉니다.
                </ListItem>
                <ListItem>
                  <strong>
                    <Code>#wrap</Code>과 <Code>body.scroll-no</Code>에 기대던
                    것.
                  </strong>{' '}
                  그 id가 없는 레이아웃에서는 바깥이 안 막혔고,{' '}
                  <Code>.scroll-no</Code>는{' '}
                  <strong>CSS가 아예 없었습니다.</strong> 바깥 전체를{' '}
                  <Code>inert</Code>로 막고 스크롤을 직접 잠급니다.
                </ListItem>
                <ListItem>
                  <strong>
                    <Code>aria-modal</Code>이 없던 것.
                  </strong>{' '}
                  더했습니다.
                </ListItem>
              </List>
            </CardBody>
          </Card>
        </Subsection>
      </Section>
    </>
  );
}
