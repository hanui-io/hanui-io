import fs from 'fs-extra';
import {
  parse as parseJsonc,
  modify,
  applyEdits,
  type ParseError,
  type JSONPath,
} from 'jsonc-parser';

/**
 * 주석이 허용되는 JSON(JSONC) 파일을 읽고 고치는 도구.
 *
 * 왜 정규식으로 주석을 깎지 않는가 — 0.4.0까지는 이렇게 했다:
 *
 *   JSON.parse(content.replace(/\/\*[\s\S]*?\*\/|\/\/.*\/g, ''))
 *
 * 이 정규식은 문자열 리터럴 안을 구분하지 못한다. 그래서
 * `"include": ["src/**\/*.ts"]` 의 `/**\/` 를 블록 주석으로 보고 지워
 * `"src*.ts"` 로 만들었고, 그 결과를 writeJSON으로 되쓰는 바람에
 * 사용자의 tsconfig가 영구히 깨졌다 — `npm run build`가
 * `TS18003: No inputs were found` 로 실패한다.
 * `//.*` 쪽도 `"$schema": "https://..."` 의 `//` 를 먹는다.
 *
 * jsonc-parser는 TypeScript·VS Code가 tsconfig를 읽는 데 쓰는 파서다.
 * 토큰 단위로 읽으므로 문자열 안의 `/**\/` 를 주석으로 보지 않는다.
 */

/** JSONC를 파싱한다. 주석·트레일링 콤마 허용. 파싱 불가면 null. */
export async function readJsonc<T = unknown>(
  filePath: string
): Promise<T | null> {
  const text = await fs.readFile(filePath, 'utf-8');
  const errors: ParseError[] = [];
  const value = parseJsonc(text, errors, {
    allowTrailingComma: true,
    disallowComments: false,
  });

  if (value === undefined) return null;
  return value as T;
}

export interface JsoncEdit {
  /** 고칠 자리. 예: ['compilerOptions', 'paths'] */
  path: JSONPath;
  /** 넣을 값. undefined면 그 키를 지운다. */
  value: unknown;
}

/**
 * JSONC 파일의 지정한 자리만 고친다.
 *
 * 파일 전체를 다시 쓰지 않고 바뀐 구간에만 편집을 적용하므로
 * **주석과 기존 서식이 그대로 남는다.** 손대지 않은 키는 건드리지 않는다.
 *
 * @returns 실제로 내용이 바뀌었으면 true
 */
export async function updateJsonc(
  filePath: string,
  edits: JsoncEdit[]
): Promise<boolean> {
  const original = await fs.readFile(filePath, 'utf-8');

  let text = original;
  for (const edit of edits) {
    const changes = modify(text, edit.path, edit.value, {
      formattingOptions: { insertSpaces: true, tabSize: 2 },
    });
    text = applyEdits(text, changes);
  }

  if (text === original) return false;

  await fs.writeFile(filePath, text, 'utf-8');
  return true;
}
