#!/usr/bin/env node
/**
 * 개발 서버 포트를 계산한다 — `기준 포트 + 워크트리 오프셋`.
 *
 * 왜 있나 — 워크트리를 갈라도 **포트는 기계 하나에서 공유된다.** 문서 사이트를
 * 두 워크트리에서 띄우면 4000이 충돌한다. `PORT` 환경변수 하나로는 못 푼다.
 * 한 워크트리에서 문서(4000)와 샌드박스(4100)를 같이 띄우면 `PORT`는 둘에게
 * **같은 값**을 줘서 서로 충돌하기 때문이다. 앱별 간격은 지키고 워크트리끼리만
 * 밀어야 한다.
 *
 * 쓰는 법 (package.json에서):
 *   "dev": "next dev -p $(node ../../scripts/port.mjs docs)"
 *
 * 오프셋을 정하는 순서:
 *   1. `PORT` 환경변수 — 있으면 그 값을 그대로 쓴다(계산하지 않는다).
 *   2. `HANUI_PORT_OFFSET` 환경변수
 *   3. 저장소 루트의 `.worktree-port` 파일 (gitignore. new-worktree.sh가 써 둔다)
 *   4. 없으면 0
 *
 * 오프셋은 0~99만 받는다. 100이면 문서(4000+100)가 샌드박스(4100)와 겹친다.
 * 범위를 벗어나면 **0으로 되돌리지 않고 멈춘다** — 조용히 0이 되면 이 스크립트가
 * 막으려는 충돌이 그대로 돌아온다.
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** 앱별 기준 포트. 서로 100 이상 떨어뜨린다(오프셋 최대 99를 더해도 안 겹치게). */
export const BASE_PORTS = {
  docs: 4000, // apps/docs       (Next.js)
  sandbox: 4100, // apps/vue-sandbox (Vite)
  storybook: 6006, // packages/vue
};

export const MAX_OFFSET = 99;

/** 오프셋을 읽어 검사한다. `env`와 `readFile`을 받아 테스트할 수 있게 한다. */
export function resolveOffset(env, readFile) {
  const raw = env.HANUI_PORT_OFFSET ?? readFile();
  if (raw === undefined || raw === null || String(raw).trim() === '') return 0;

  const text = String(raw).trim();
  if (!/^\d+$/.test(text)) {
    throw new Error(
      `포트 오프셋이 숫자가 아니다: ${JSON.stringify(text)}\n` +
        `.worktree-port 또는 HANUI_PORT_OFFSET을 0~${MAX_OFFSET} 사이 정수로 둔다.`
    );
  }
  const n = Number(text);
  if (n > MAX_OFFSET) {
    throw new Error(
      `포트 오프셋이 너무 크다: ${n} (최대 ${MAX_OFFSET})\n` +
        `100을 넘으면 문서(${BASE_PORTS.docs}+오프셋)가 샌드박스(${BASE_PORTS.sandbox})와 겹친다.`
    );
  }
  return n;
}

export function resolvePort(app, env, readFile) {
  // `PORT`는 사람이 직접 지정한 것이다. 계산하지 않고 그대로 따른다.
  if (env.PORT && String(env.PORT).trim() !== '') {
    const text = String(env.PORT).trim();
    if (!/^\d+$/.test(text))
      throw new Error(`PORT가 숫자가 아니다: ${JSON.stringify(text)}`);
    return Number(text);
  }

  const base = BASE_PORTS[app];
  if (base === undefined) {
    throw new Error(
      `모르는 앱 이름: ${JSON.stringify(app)}\n` +
        `쓸 수 있는 것: ${Object.keys(BASE_PORTS).join(', ')}`
    );
  }
  return base + resolveOffset(env, readFile);
}

/** 저장소 루트의 `.worktree-port`. 없으면 undefined. */
export function readWorktreePortFile(
  root = join(dirname(fileURLToPath(import.meta.url)), '..')
) {
  try {
    return readFileSync(join(root, '.worktree-port'), 'utf8');
  } catch {
    return undefined;
  }
}

// 직접 실행했을 때만 출력한다(import하면 아무 일도 안 한다).
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    process.stdout.write(
      String(
        resolvePort(process.argv[2], process.env, () => readWorktreePortFile())
      )
    );
  } catch (err) {
    process.stderr.write(`[port.mjs] ${err.message}\n`);
    process.exit(1);
  }
}
