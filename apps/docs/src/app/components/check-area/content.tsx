'use client';

import { VueApiReference } from '@/components/content/VueApiReference';
import {
  PageSection as Section,
  Heading,
  Subsection,
} from '@/components/content';
import { CodeBlock } from '@/components/content/CodeBlock';
import { Body, Card, CardBody, Code, List, ListItem } from '@hanui/react';
import { VueOnlyNotice } from '@/components/content/VueOnlyNotice';

export default function CheckAreaPage() {
  return (
    <>
      <VueOnlyNotice name="CheckArea" />

      <Heading
        level="h1"
        title="CheckArea"
        description="KRDS 선택 묶음(.krds-check-area). 체크박스·라디오의 배치와 그룹 이름을 맡습니다."
      />

      <Section>
        <Heading level="h2" id="overview" title="개요" />
        <Body className="leading-relaxed">
          체크박스나 라디오 여러 개를 감싸 가로·세로 배치를 정하고, 라디오
          그룹의 <Code>name</Code>을 한 번에 내려줍니다.
        </Body>
      </Section>

      <Section>
        <Heading level="h2" id="krds-fix" title="KRDS 원본에서 보완한 것" />
        <Card variant="filled">
          <CardBody>
            <Body>
              <strong>
                KRDS 원본에는 진짜 <Code>&lt;fieldset&gt;</Code>도{' '}
                <Code>&lt;legend&gt;</Code>도 없습니다.
              </strong>
            </Body>
            <Body className="mt-3">
              원본 <Code>checkbox.html</Code>·<Code>radio_button.html</Code>은
              바깥을 <Code>&lt;div class=&quot;fieldset&quot;&gt;</Code>로만
              감쌉니다(2026-11-30 확인: 두 파일 모두 <Code>&lt;fieldset</Code>·
              <Code>&lt;legend</Code> 0건). 그래서 라디오 그룹에 접근 가능한
              이름이 없고, 스크린리더는 선택지만 읽고{' '}
              <em>무엇을 고르는 중인지</em>는 알려주지 못합니다.
            </Body>
            <Body className="mt-3">
              <Code>legend</Code>를 주면 진짜 <Code>fieldset</Code>·
              <Code>legend</Code>로 렌더합니다. 화면에 보이지 않아야 한다면{' '}
              <Code>legend-hidden</Code>을 함께 주세요 — 스크린리더에만
              남습니다.
            </Body>
          </CardBody>
        </Card>
      </Section>

      <Section>
        <Heading level="h2" id="usage" title="사용법" />

        <Subsection level="h3">
          <Heading level="h3" title="세로로 쌓기" />
          <CodeBlock
            language="vue"
            code={`<CheckArea legend="받을 알림" column>
  <Checkbox v-model="picked" value="notice" label="공지사항" />
  <Checkbox v-model="picked" value="comment" label="댓글 알림" />
</CheckArea>`}
          />
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="라디오 그룹 묶기" />
          <Body className="leading-relaxed mb-3">
            <Code>name</Code>을 주면 안쪽 Radio가 물려받습니다.
          </Body>
          <CodeBlock
            language="vue"
            code={`<CheckArea name="delivery" legend="배송 방법">
  <Radio v-model="method" value="parcel" label="택배" />
  <Radio v-model="method" value="visit" label="방문 수령" />
</CheckArea>`}
          />
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="이름을 화면에서 숨기기" />
          <Body className="leading-relaxed mb-3">
            표 안이나 이미 제목이 있는 자리처럼 화면에 또 쓰면 군더더기일 때
            씁니다. 이름 자체를 빼는 것과는 다릅니다.
          </Body>
          <CodeBlock
            language="vue"
            code={`<CheckArea name="sort" legend="정렬 기준" legend-hidden>
  <Radio v-model="sort" value="new" label="최신순" chip />
  <Radio v-model="sort" value="view" label="조회순" chip />
</CheckArea>`}
          />
        </Subsection>

        <Subsection level="h3">
          <Heading level="h3" title="chip 가로 배치" />
          <Body className="leading-relaxed mb-3">
            <Code>chip-wrap</Code>은 KRDS <Code>.chip-wrap</Code>으로 chip을
            가로로 균등하게 늘어놓습니다.
          </Body>
          <CodeBlock
            language="vue"
            code={`<CheckArea legend="관심 분야" chip-wrap>
  <Checkbox v-model="tags" value="public" label="공공" chip />
  <Checkbox v-model="tags" value="edu" label="교육" chip />
</CheckArea>`}
          />
        </Subsection>
      </Section>

      <Section>
        <Heading level="h2" id="accessibility" title="접근성" />
        <Card variant="filled">
          <CardBody>
            <List>
              <ListItem>
                <strong>legend가 없으면 fieldset을 만들지 않습니다.</strong>{' '}
                이름 없는 빈 그룹은 스크린리더에 군더더기만 늘립니다.
              </ListItem>
              <ListItem>
                <strong>name만 주고 legend가 없으면 경고합니다.</strong> 라디오
                그룹을 묶으면서 이름을 안 주는 건 거의 실수입니다.
              </ListItem>
            </List>
          </CardBody>
        </Card>
      </Section>
      <VueApiReference title="API 레퍼런스" note={false} />
    </>
  );
}
