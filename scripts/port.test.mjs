import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BASE_PORTS, MAX_OFFSET, resolveOffset, resolvePort } from './port.mjs';

const none = () => undefined;

test('오프셋이 없으면 기준 포트를 그대로 쓴다', () => {
  assert.equal(resolvePort('docs', {}, none), 4000);
  assert.equal(resolvePort('sandbox', {}, none), 4100);
  assert.equal(resolvePort('storybook', {}, none), 6006);
});

test('환경변수 오프셋을 더한다', () => {
  assert.equal(resolvePort('docs', { HANUI_PORT_OFFSET: '10' }, none), 4010);
  assert.equal(resolvePort('sandbox', { HANUI_PORT_OFFSET: '10' }, none), 4110);
});

test('파일 오프셋을 더하고, 줄바꿈·공백을 무시한다', () => {
  assert.equal(
    resolvePort('docs', {}, () => '20\n'),
    4020
  );
  assert.equal(
    resolvePort('docs', {}, () => '  20  '),
    4020
  );
});

test('환경변수가 파일을 덮는다', () => {
  assert.equal(
    resolvePort('docs', { HANUI_PORT_OFFSET: '30' }, () => '20'),
    4030
  );
});

test('PORT는 계산하지 않고 그대로 쓴다 — 사람이 직접 지정한 것이다', () => {
  assert.equal(
    resolvePort('docs', { PORT: '9999', HANUI_PORT_OFFSET: '10' }, () => '20'),
    9999
  );
});

test('빈 값은 오프셋 없음으로 본다 — 빈 PORT로 0번 포트를 열면 안 된다', () => {
  assert.equal(resolvePort('docs', { PORT: '' }, none), 4000);
  assert.equal(resolvePort('docs', { HANUI_PORT_OFFSET: '' }, none), 4000);
  assert.equal(
    resolveOffset({}, () => ''),
    0
  );
  assert.equal(
    resolveOffset({}, () => '\n'),
    0
  );
});

test('숫자가 아니면 멈춘다 — 조용히 0이 되면 충돌이 돌아온다', () => {
  assert.throws(() => resolvePort('docs', {}, () => 'abc'), /숫자가 아니다/);
  assert.throws(
    () => resolvePort('docs', { PORT: 'abc' }, none),
    /PORT가 숫자가 아니다/
  );
});

test(`오프셋 ${MAX_OFFSET} 초과는 멈춘다 — docs가 sandbox와 겹친다`, () => {
  assert.equal(
    resolvePort('docs', { HANUI_PORT_OFFSET: String(MAX_OFFSET) }, none),
    4099
  );
  assert.throws(
    () => resolvePort('docs', { HANUI_PORT_OFFSET: '100' }, none),
    /너무 크다/
  );
});

test('모르는 앱 이름은 멈춘다 — NaN 포트를 넘기면 안 된다', () => {
  assert.throws(() => resolvePort('nope', {}, none), /모르는 앱 이름/);
  assert.throws(() => resolvePort(undefined, {}, none), /모르는 앱 이름/);
});

test('기준 포트는 서로 최대 오프셋보다 멀다 — 안 그러면 앱끼리 겹친다', () => {
  const ports = Object.values(BASE_PORTS).sort((a, b) => a - b);
  for (let i = 1; i < ports.length; i += 1) {
    assert.ok(
      ports[i] - ports[i - 1] > MAX_OFFSET,
      `${ports[i - 1]}와 ${ports[i]}의 간격이 ${MAX_OFFSET} 이하다`
    );
  }
});
