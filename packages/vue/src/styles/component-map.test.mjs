import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { baseStyles, componentStyles, allPartials } from './component-map.mjs';

/**
 * 컴포넌트별 CSS 매핑을 지킨다.
 *
 * 왜 — 매핑이 어긋나면 **빌드는 통과하고 그 컴포넌트의 스타일만 조용히 빠진다.**
 * 새 컴포넌트를 만들고 매핑을 빠뜨리거나, KRDS 갱신으로 partial 이름이 바뀌거나,
 * 컴포넌트가 다른 KRDS 컴포넌트를 안에 그리기 시작할 때 생긴다.
 *
 * 이 저장소는 손으로 맞춘 목록이 조용히 어긋나는 일을 여러 번 겪었다.
 */

const here = dirname(fileURLToPath(import.meta.url));
const pkg = join(here, '../..');
const SCSS = join(pkg, 'vendor/krds-uiux/resources/scss');
const COMPONENTS = join(pkg, 'src/components');

const componentDirs = readdirSync(COMPONENTS, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .filter((name) =>
    readdirSync(join(COMPONENTS, name)).some((f) => f.endsWith('.vue'))
  );

describe('컴포넌트와 스타일 매핑은 세트다', () => {
  test('컴포넌트를 하나라도 읽었다 — 경로가 바뀌면 이 검사가 조용히 비어버린다', () => {
    assert.ok(
      componentDirs.length >= 20,
      `컴포넌트를 ${componentDirs.length}개만 읽었다. 경로가 바뀌었나?`
    );
  });

  test('모든 컴포넌트가 매핑에 있다', () => {
    const missing = componentDirs.filter((c) => !componentStyles[c]);
    assert.deepEqual(
      missing,
      [],
      `매핑에 없는 컴포넌트: ${missing.join(', ')}`
    );
  });

  test('매핑에만 있고 컴포넌트가 없는 항목이 없다', () => {
    const ghosts = Object.keys(componentStyles).filter(
      (c) => !componentDirs.includes(c)
    );
    assert.deepEqual(ghosts, [], `컴포넌트가 없는 매핑: ${ghosts.join(', ')}`);
  });

  test('슬러그가 겹치지 않는다', () => {
    const seen = new Map();
    const dupes = [];
    for (const [name, { slug }] of Object.entries(componentStyles)) {
      // Checkbox·Radio처럼 같은 partial을 쓰는 것은 괜찮지만 슬러그는 달라야 한다 —
      // 같으면 한쪽 CSS 파일이 다른 쪽을 덮어쓴다.
      if (seen.has(slug)) dupes.push(`${slug}: ${seen.get(slug)} / ${name}`);
      seen.set(slug, name);
    }
    assert.deepEqual(dupes, [], `슬러그 중복: ${dupes.join(', ')}`);
  });
});

describe('매핑이 가리키는 partial이 실제로 있다', () => {
  const exists = (p) =>
    existsSync(join(SCSS, `${dirname(p)}/_${p.split('/').pop()}.scss`));

  test('기반 partial이 모두 있다', () => {
    const missing = baseStyles.filter((p) => !exists(p));
    assert.deepEqual(missing, [], `없는 기반 partial: ${missing.join(', ')}`);
  });

  test('컴포넌트 partial이 모두 있다', () => {
    const missing = [];
    for (const [name, { partials }] of Object.entries(componentStyles))
      for (const p of partials) if (!exists(p)) missing.push(`${name} → ${p}`);
    assert.deepEqual(missing, [], `없는 partial: ${missing.join(', ')}`);
  });
});

describe('컴포넌트가 쓰는 KRDS 클래스가 매핑으로 덮인다', () => {
  // 각 partial이 **소유하는** krds- 루트 클래스를 모은다.
  // `small`·`medium` 같은 수정자는 여러 partial 안에 중첩돼 있어 쓰지 않는다 —
  // krds- 접두사 클래스만 컴포넌트 루트를 가린다.
  //
  // "언급"이 아니라 "소유"를 봐야 한다 — `_form_check.scss`는 `.chip-wrap` 안에서
  // `.krds-form-chip`을 **참조**하지만 그 모양을 정의하는 것은 `_form_chip.scss`다.
  // 언급으로 세면 Checkbox가 form_check만 선언해도 통과하고, chip 변형을 쓰는
  // 화면에서 모양이 깨진다 — 실제로 그렇게 놓쳤고 샌드박스가 잡았다(2026-12-01).
  const defines = new Map();
  for (const dir of ['common', 'component']) {
    for (const f of readdirSync(join(SCSS, dir))) {
      if (!f.startsWith('_')) continue;
      const key = `${dir}/${f.replace(/^_|\.scss$/g, '')}`;
      // 소유 = 들여쓰기 0에서 선택자가 그 클래스로 시작한다.
      const owned = new Set();
      for (const line of readFileSync(join(SCSS, dir, f), 'utf8').split('\n')) {
        const m = line.match(/^\.(krds-[\w-]+)/);
        if (m) owned.add(m[1]);
      }
      defines.set(key, owned);
    }
  }

  test('partial 목록을 읽었다', () => {
    assert.ok(defines.size >= 30, `partial을 ${defines.size}개만 읽었다`);
  });

  /**
   * `krds-` 접두사가 **없는** 클래스도 본다.
   *
   * 왜 따로 있나 — 위 검사는 `krds-` 접두사만 센다. KRDS에는 접두사 없는
   * 클래스도 있고(`.fieldset`, `.sch-input`, `.chip-wrap`), 그것들이 빠지면
   * 똑같이 **빌드는 통과하고 모양만 조용히 깨진다.** 실제로 둘을 놓치고 있었다
   * — CheckArea의 `.fieldset`(legend를 줄 때 세로 배치와 간격)과 MobileMenu의
   * `.sch-input`(검색 슬롯 감싸개). 2026-12-01에 미리보기를 붙이다 찾았다.
   *
   * 접두사가 없으니 이름이 흔하다. 컴포넌트 소스의 따옴표 문자열을 훑으므로
   * 클래스가 아닌 것도 걸린다 — 걸리는 것이 적어서(실측 5건) 목록으로 적어 둔다.
   * 목록에 넣을 때는 **왜 아닌지**를 함께 적는다. 비면 안 되는 목록이 아니라,
   * 늘어나면 검사를 좁혀야 한다는 신호다.
   */
  const NOT_A_CLASS = new Map([
    // Table은 `row`를 변수·prop 이름으로 쓴다(`rows`, `rowKey`, `:scope="row"`).
    // `.row`(form_layout)와는 무관하다.
    ['Table:row', '변수·prop 이름이지 클래스가 아니다'],
    // Header는 스크롤에 따라 **페이지 전역** `#wrap`에 클래스를 붙인다.
    // 그 모양은 Header가 아니라 페이지가 책임진다.
    ['Header:scroll-down', '페이지 전역 요소(#wrap)에 붙이는 클래스다'],
    // `.is-error`는 감싸개 클래스이고, 규칙은 안에 들어가는 것을 겨눈다
    // (`.is-error .krds-input`). FormField 안에 넣는 Input·Select가 자기 CSS로
    // 들고 온다. FileUpload는 자기 partial 안에 중첩된 규칙을 쓴다.
    ['FormField:is-error', '안에 넣는 컴포넌트의 CSS가 가져온다'],
    ['FileUpload:is-error', '규칙이 _file_upload.scss 안에 중첩돼 있다'],
    // CheckArea는 KRDS의 div용 레이아웃 클래스 `.fieldset`을 진짜 `<fieldset>`
    // 요소에 붙이고 있다. 그 규칙(flex-column + gap)은 이 자리에서 화면을 바꾸지
    // 않는다 — 흐름에 남는 자식이 하나뿐이다(실측: flex 48px / block 48px).
    // 매핑에 넣으면 check-area.css가 65.6 → 97.1 kB가 되고 얻는 것이 없다.
    // 클래스를 떼는 것이 맞지만 마크업 변경이라 배포 묶음에서 함께 판단한다.
    ['CheckArea:fieldset', '규칙이 이 자리에서 화면을 바꾸지 않는다 (실측)'],
  ]);

  test('접두사 없는 KRDS 클래스도 매핑에 있다', () => {
    // 소유 판정은 위와 같다 — 들여쓰기 0에서 선택자가 그 클래스로 시작한다.
    const ownsPlain = new Map();
    for (const dir of ['common', 'component']) {
      for (const f of readdirSync(join(SCSS, dir))) {
        if (!f.startsWith('_')) continue;
        const key = `${dir}/${f.replace(/^_|\.scss$/g, '')}`;
        const owned = new Set();
        for (const line of readFileSync(join(SCSS, dir, f), 'utf8').split(
          '\n'
        )) {
          const m = line.match(/^\.([a-z][\w-]*)/);
          if (m && !m[1].startsWith('krds-')) owned.add(m[1]);
        }
        ownsPlain.set(key, owned);
      }
    }

    const problems = [];
    for (const name of componentDirs) {
      const entry = componentStyles[name];
      if (!entry) continue;

      const covered = new Set();
      for (const p of [...baseStyles, ...entry.partials])
        for (const c of ownsPlain.get(p) ?? []) covered.add(c);

      const used = new Set();
      for (const f of readdirSync(join(COMPONENTS, name))) {
        if (!f.endsWith('.vue')) continue;
        const code = readFileSync(join(COMPONENTS, name, f), 'utf8')
          .split('\n')
          .filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l))
          .join('\n');
        for (const m of code.matchAll(/\bclass="([^"]+)"/g))
          for (const t of m[1].split(/\s+/)) used.add(t);
        for (const m of code.matchAll(/'([a-z][a-z0-9-]*)'/g)) used.add(m[1]);
      }

      for (const cls of used) {
        if (cls.startsWith('krds-')) continue;
        if (covered.has(cls)) continue;
        if (NOT_A_CLASS.has(`${name}:${cls}`)) continue;
        const owners = [...ownsPlain.entries()]
          .filter(([, set]) => set.has(cls))
          .map(([k]) => k);
        if (owners.length === 0) continue;
        problems.push(
          `${name}이 .${cls}를 쓰는데 매핑에 없다 (정의: ${owners.join(', ')})`
        );
      }
    }

    assert.deepEqual(
      problems,
      [],
      `접두사 없는 KRDS 클래스가 매핑에서 빠졌다:\n  ${problems.join('\n  ')}`
    );
  });

  test('선언하지 않은 partial의 클래스를 쓰는 컴포넌트가 없다', () => {
    const problems = [];

    for (const name of componentDirs) {
      const entry = componentStyles[name];
      if (!entry) continue; // 위 검사가 따로 잡는다

      const covered = new Set();
      for (const p of [...baseStyles, ...entry.partials])
        for (const c of defines.get(p) ?? []) covered.add(c);

      const used = new Set();
      for (const f of readdirSync(join(COMPONENTS, name))) {
        // 테스트·스토리는 제외한다 — 거기서 쓰는 클래스는 배포되는 스타일이 아니다.
        if (!f.endsWith('.vue')) continue;
        const src = readFileSync(join(COMPONENTS, name, f), 'utf8');
        // 주석 줄은 뺀다 — props 설명에 KRDS 클래스 이름이 예시로 적혀 있다.
        const code = src
          .split('\n')
          .filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l))
          .join('\n');
        for (const m of code.matchAll(/\b(krds-[a-z][\w-]*)/g)) used.add(m[1]);
      }

      for (const cls of used) {
        // KRDS가 정의하지 않는 이름은 hanui 자체 클래스다 — 넘어간다.
        const owners = [...defines.entries()]
          .filter(([, set]) => set.has(cls))
          .map(([k]) => k);
        if (owners.length === 0) continue;
        if (covered.has(cls)) continue;
        problems.push(
          `${name}이 ${cls}를 쓰는데 매핑에 없다 (정의: ${owners.join(', ')})`
        );
      }
    }

    assert.deepEqual(problems, [], problems.join('\n'));
  });
});

describe('빌드 산출물', () => {
  const dist = join(pkg, 'dist/styles');
  const built = existsSync(dist);

  test('base.css와 컴포넌트 CSS가 다 있다 (빌드 후에만 확인)', (t) => {
    if (!built) return t.skip('dist/styles가 없다 — 빌드 전이다');

    const files = new Set(readdirSync(dist));
    const missing = ['base.css'];
    for (const { slug } of Object.values(componentStyles))
      missing.push(`${slug}.css`);

    const absent = missing.filter((f) => !files.has(f));
    assert.deepEqual(absent, [], `빌드에서 빠진 CSS: ${absent.join(', ')}`);
  });

  test('전체 묶음이 쪼갠 조각보다 좁지 않다', (t) => {
    const full = join(pkg, 'dist/vue.css');
    if (!built || !existsSync(full)) return t.skip('빌드 전이다');

    // 전체 묶음은 KRDS 39개를 다 싣고, 쪼갠 조각은 Vue 컴포넌트가 쓰는 것만 싣는다.
    // 그래서 조각 ⊆ 전체여야 한다. 반대가 되면 전체 묶음을 쓰는 기존 사용자에게
    // 스타일이 빠진다.
    const fullCss = readFileSync(full, 'utf8');
    const leaks = [];
    for (const { slug } of Object.values(componentStyles)) {
      const css = readFileSync(join(dist, `${slug}.css`), 'utf8');
      // 조각에서 뽑은 krds- 클래스가 전체 묶음에도 있는지 본다.
      const classes = new Set(
        [...css.matchAll(/\.(krds-[\w-]+)/g)].map((m) => m[1])
      );
      for (const c of classes)
        if (!fullCss.includes(`.${c}`)) leaks.push(`${slug}: .${c}`);
    }
    assert.deepEqual(
      leaks,
      [],
      `전체 묶음에 없는 클래스: ${leaks.slice(0, 10).join(', ')}`
    );
  });
});

describe('KRDS가 컴포넌트 partial에 둔 전역 규칙이 기반에 담겨 있다', () => {
  /**
   * 왜 — `component/_form_check.scss`는 `label { display: inline-flex }`처럼
   * 컴포넌트와 상관없는 **전역 요소 선택자**를 정의한다. 전체 묶음은 39개를 다
   * 실으니 항상 적용되지만, 쪼개면 체크박스를 안 쓰는 페이지에서 사라진다.
   * 그래서 `_krds-globals.scss`가 그 규칙을 기반으로 옮겨 담는다.
   *
   * 이 검사는 **새로운 누출**을 잡는다 — KRDS 갱신으로 다른 partial이 전역
   * 요소 규칙을 들고 오면, 옮겨 담기 전까지 실패한다. 2026-12-01에 이 문제를
   * 빈 앱 두 개의 계산된 스타일을 대조해서야 찾았다. 검사로 당겨 둔다.
   */
  const globalsFile = join(here, '_krds-globals.scss');

  /** 선택자 표기 차이를 지운다 — `input[type='radio']`와 `input[type=radio]`는 같다. */
  const normalize = (sel) =>
    sel.replace(/['"]/g, '').replace(/\s+/g, ' ').trim();

  /** 들여쓰기 0에서 시작하고 `.`·`#`·`@`로 시작하지 않는 선택자 = 전역 요소 규칙 */
  function globalSelectors(file) {
    const found = new Set();
    let depth = 0;
    for (const line of readFileSync(file, 'utf8').split('\n')) {
      const t = line.trim();
      const open = (line.match(/\{/g) || []).length;
      const close = (line.match(/\}/g) || []).length;
      if (depth === 0 && /^[a-zA-Z[]/.test(t) && !/^@/.test(t)) {
        // `selector {` 또는 `selector,` (여러 줄 선택자)
        const m = t.match(/^([a-zA-Z[][^{,]*?)\s*[{,]\s*$/);
        // SCSS 맵의 `key: value,` 같은 줄은 제외한다.
        // 의사클래스(`:hover`)는 `:`를 쓰므로 속성 선택자·의사클래스는 통과시킨다.
        const isMapEntry =
          t.includes(':') &&
          !/^\[|:(hover|focus|active|checked|disabled|not|first|last|nth)/.test(
            t
          );
        if (m && !isMapEntry) found.add(normalize(m[1]));
      }
      depth += open - close;
    }
    return found;
  }

  // 우리가 이미 옮겨 담은 것
  const carried = existsSync(globalsFile)
    ? globalSelectors(globalsFile)
    : new Set();
  // reset이 정의하는 것은 기반에 이미 있다
  const inReset = globalSelectors(join(SCSS, 'common/_reset.scss'));

  // 매핑이 실제로 쓰는 컴포넌트 partial만 본다 — 쓰지 않는 partial(carousel 등)의
  // 누출은 애초에 배포되지 않으므로 상관없다.
  const used = new Set();
  for (const { partials } of Object.values(componentStyles))
    for (const p of partials) if (p.startsWith('component/')) used.add(p);

  test('검사할 partial이 있다', () => {
    assert.ok(used.size >= 10, `쓰는 component partial이 ${used.size}개뿐이다`);
  });

  /**
   * 선택자 이름만 보면 놓친다 — `label`은 `common/_reset.scss`에도 있어서
   * "기반에 있다"로 통과하지만, `display: inline-flex`를 주는 쪽은
   * `component/_form_check.scss`다. 그래서 **빌드 결과의 선언까지** 본다.
   *
   * 실제로 겪은 것: `_krds-globals.scss`에서 label 규칙을 지워도 선택자 검사는
   * 통과했다(2026-12-01). 이 검사를 보태서 잡는다.
   */
  test('옮겨 담은 전역 규칙이 전체 묶음과 같은 선언을 갖는다 (빌드 후에만 확인)', (t) => {
    const full = join(pkg, 'dist/vue.css');
    const base = join(pkg, 'dist/styles/base.css');
    if (!existsSync(full) || !existsSync(base)) return t.skip('빌드 전이다');

    /**
     * 해당 선택자가 붙은 규칙의 선언을 등장 순서대로 모은다.
     *
     * 정규식으로 규칙을 끊지 않는 이유 — 선택자 목록이 여러 줄로 나뉘고
     * (`label,\ninput,\n… {`) 미디어쿼리가 중첩돼서, `[^{}]*` 류의 패턴이
     * 조용히 어긋난다. 실제로 그래서 이 검사가 통과해 버렸다(2026-12-01).
     * `}`로 끊고 마지막 `{`를 기준으로 가르는 쪽이 단순하고 확실하다.
     */
    function declsFor(file, selector) {
      // 주석을 먼저 지운다 — KRDS 원본에 `/* 라디오 버튼 / 체크박스 */` 같은 주석이
      // 선택자 바로 앞에 있어서, 지우지 않으면 선택자에 붙어 들어와 비교가 어긋난다.
      // (실제로 이것 때문에 이 검사가 거짓 실패했다.) data URI 350개에 `/*`·`*/`가
      // 0건인 것을 확인했으므로 통째로 지워도 안전하다.
      const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
      const out = [];
      for (const chunk of css.split('}')) {
        const brace = chunk.lastIndexOf('{');
        if (brace === -1) continue;
        const selText = chunk.slice(0, brace);
        const decls = chunk.slice(brace + 1);
        // `@media` 같은 블록 머리말 뒤에 오는 선택자만 남긴다
        const lastOpen = selText.lastIndexOf('{');
        const sels = selText
          .slice(lastOpen + 1)
          .split(',')
          .map((s) => normalize(s));
        if (!sels.includes(selector)) continue;
        out.push(
          decls
            .split(';')
            .map((d) => d.trim())
            .filter(Boolean)
            .sort()
            .join(';')
        );
      }
      return out.join(' || ');
    }

    // 검사 목록은 **KRDS 원본**에서 받는다. 우리 `_krds-globals.scss`에서 받으면
    // 규칙을 지우는 순간 목록에서도 빠져서 검사가 통과해 버린다 — 실제로 그랬다.
    const selectors = new Set();
    for (const p of used) {
      const file = join(SCSS, `component/_${p.split('/')[1]}.scss`);
      if (existsSync(file))
        for (const sel of globalSelectors(file)) selectors.add(sel);
    }

    const problems = [];
    for (const sel of selectors) {
      const inFull = declsFor(full, sel);
      const inBase = declsFor(base, sel);
      if (inFull !== inBase) {
        problems.push(
          `${sel}\n    전체: ${inFull.slice(0, 120)}\n    기반: ${inBase.slice(0, 120)}`
        );
      }
    }
    assert.deepEqual(
      problems,
      [],
      `전역 규칙이 기반에서 다르다:\n  ${problems.join('\n  ')}`
    );
  });

  test('새로운 전역 요소 규칙이 없다', () => {
    const leaks = [];
    for (const p of used) {
      const file = join(SCSS, `component/_${p.split('/')[1]}.scss`);
      if (!existsSync(file)) continue;
      for (const sel of globalSelectors(file)) {
        if (carried.has(sel)) continue;
        if (inReset.has(sel)) continue;
        leaks.push(`${p} → ${sel}`);
      }
    }
    assert.deepEqual(
      leaks,
      [],
      `컴포넌트 partial의 전역 규칙이 기반에 없다. _krds-globals.scss로 옮겨 담아야 한다:\n  ${leaks.join('\n  ')}`
    );
  });
});

describe('기반과 조각이 서로 겹치지 않는다', () => {
  test('컴포넌트 partial이 기반에 들어 있지 않다', () => {
    const overlap = [];
    for (const [name, { partials }] of Object.entries(componentStyles))
      for (const p of partials)
        if (baseStyles.includes(p)) overlap.push(`${name} → ${p}`);
    assert.deepEqual(
      overlap,
      [],
      `기반에 이미 있는 partial을 컴포넌트가 또 선언했다 (중복 출력): ${overlap.join(', ')}`
    );
  });

  test('allPartials()가 기반과 컴포넌트를 모두 담는다', () => {
    const all = allPartials();
    for (const p of baseStyles)
      assert.ok(all.has(p), `allPartials에 ${p}가 없다`);
    for (const { partials } of Object.values(componentStyles))
      for (const p of partials)
        assert.ok(all.has(p), `allPartials에 ${p}가 없다`);
  });
});

describe('다른 컴포넌트를 안에 그리면 그쪽 partial도 선언한다', () => {
  /**
   * 왜 이 검사가 따로 필요한가 —
   *
   * 위의 「컴포넌트가 쓰는 KRDS 클래스」 검사는 `.vue` 안에 **글자로 적힌**
   * `krds-` 클래스를 본다. 그런데 `CardList`는 뱃지를 `<Badge>` 컴포넌트로
   * 그린다. `.krds-badge`라는 글자가 `CardList.vue` 어디에도 없으니 그 검사가
   * 지나갔고, `structured-list.css`에 뱃지 모양이 빠진 채로 배포됐다.
   * 빌드도 타입도 린트도 전부 초록이었고, 미리보기를 띄우고서야 뱃지가
   * 맨 글자로 나오는 것이 보였다(2026-12-07).
   *
   * 그래서 **import를 따라간다** — 형제 컴포넌트를 import하면 그 컴포넌트의
   * partial을 모두 자기 목록에 담고 있어야 한다.
   */
  const importsOf = (dir) => {
    const found = new Set();
    for (const f of readdirSync(join(COMPONENTS, dir))) {
      if (!f.endsWith('.vue')) continue;
      const src = readFileSync(join(COMPONENTS, dir, f), 'utf8');
      for (const m of src.matchAll(
        /from\s+'\.\.\/([A-Za-z]+)\/[A-Za-z]+\.vue'/g
      )) {
        if (m[1] !== dir) found.add(m[1]);
      }
    }
    return [...found];
  };

  const pairs = componentDirs.flatMap((dir) =>
    importsOf(dir).map((used) => [dir, used])
  );

  test('형제 import를 하나라도 찾았다 — 정규식이 낡으면 이 검사가 조용히 비어버린다', () => {
    assert.ok(
      pairs.length >= 1,
      '형제 컴포넌트를 import하는 컴포넌트를 하나도 못 찾았다. import 꼴이 바뀌었나?'
    );
  });

  for (const [dir, used] of pairs) {
    test(`${dir}는 ${used}의 partial을 함께 선언한다`, () => {
      const mine = new Set(componentStyles[dir]?.partials ?? []);
      const theirs = componentStyles[used]?.partials ?? [];
      const missing = theirs.filter((p) => !mine.has(p));
      assert.deepEqual(
        missing,
        [],
        `${dir}가 ${used}를 안에 그리는데 ${missing.join(', ')}를 선언하지 않았다. ` +
          `그 모양이 ${componentStyles[dir]?.slug}.css에서 빠진다.`
      );
    });
  }
});
