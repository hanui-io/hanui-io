/**
 * 예약 발행 큐(apps/docs/blog-queue/)의 날짜 판정.
 *
 * 발행 스크립트(scripts/publish-due-posts.mjs)와 부재 감시(app/api/cron/blog-watch)가
 * **같은 규칙**을 쓰도록 한곳에 둔다. 둘이 따로 날짜를 세면 "발행은 했다는데 감시는
 * 밀렸다고 한다" 같은 상황이 생긴다.
 *
 * 다만 두 쪽의 경계는 하루 다르고, 이건 의도한 것이다.
 *
 *   발행: date <= today  — 오늘 치 글을 오늘 올린다
 *   감시: date <  today  — 어제 치가 아직 큐에 있으면 발행이 빠진 것
 *
 * 오늘 치 글이 큐에 남아 있는 건 정상이다. 발행 실행이 지연 중일 수 있고
 * (GitHub 스케줄러 실측 지연 +3h59m ~ +6h07m), 지연은 부재가 아니다.
 * 감시가 '오늘'을 세지 않는 덕분에 감시를 **하루 중 아무 때나** 돌려도 된다 —
 * 발행 창이 언제 열리고 닫히는지 몰라도 오판하지 않는다.
 *
 * .mjs인 이유: Node 스크립트(plain node)와 Next 라우트(TS) 양쪽에서 그대로 import한다.
 */

/** 하루를 밀리초로 */
const DAY_MS = 24 * 60 * 60 * 1000;
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

/**
 * 오늘(KST) 날짜를 'YYYY-MM-DD'로.
 *
 * 프론트매터 date가 'YYYY-MM-DD' 문자열이라 문자열 비교(`<`, `<=`)로 충분하다.
 * 타임존 라이브러리를 들이지 않으려고 UTC에 9시간을 더해 KST 달력일을 얻는다.
 *
 * @param {number} [now] 밀리초 epoch (테스트에서 고정값을 넣는다)
 * @returns {string} 'YYYY-MM-DD'
 */
export function kstToday(now = Date.now()) {
  return new Date(now + KST_OFFSET_MS).toISOString().slice(0, 10);
}

/**
 * 프론트매터에서 한 칸을 읽는다.
 *
 * @param {string} text mdx 전문
 * @param {string} field 칸 이름 (date, title …)
 * @returns {string} 없으면 빈 문자열
 */
export function readField(text, field) {
  const m = text.match(new RegExp(`^${field}:[ \\t]*(.*)$`, 'm'));
  if (!m) return '';
  const raw = m[1].trim();

  // 감싼 따옴표만 벗긴다. **값 안의 따옴표는 건드리지 않는다.**
  // 예전 정규식은 값을 `[^'"\\n]+`로 잡아서, 제목에 따옴표가 들어가면 통째로 매칭에
  // 실패하고 빈 문자열을 돌려줬다. 실제로
  //   title: 'axe가 "판단 불가"로 남긴 661곳을 …'
  // 이 그 경우였고, 발행 커밋 제목이 `publish: … (남은 4편) —` 로 비어 나갔다(ba19da5).
  const q = raw[0];
  if (
    (q === "'" || q === '"') &&
    raw.length >= 2 &&
    raw[raw.length - 1] === q
  ) {
    return raw.slice(1, -1).trim();
  }
  return raw;
}

/**
 * 발행이 밀린 글만 골라 오래된 것부터 돌려준다.
 *
 * date가 비어 있는 글은 세지 않는다 — 발행 스크립트도 건너뛰므로
 * 영원히 큐에 남지만, 그건 '밀린 발행'이 아니라 프론트매터 결함이다.
 * 둘을 같은 알람에 섞으면 알람이 무슨 뜻인지 알 수 없게 된다.
 *
 * @param {{file: string, date: string}[]} entries 큐에 있는 글
 * @param {string} today kstToday()
 * @returns {{file: string, date: string}[]} 오래된 것부터
 */
export function findOverdue(entries, today) {
  return entries
    .filter((e) => e.date && e.date < today)
    .sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * 며칠 밀렸나. 두 'YYYY-MM-DD'의 달력일 차이.
 *
 * 둘 다 UTC 자정으로 읽어서 빼므로 서머타임·타임존이 끼어들지 않는다.
 *
 * @param {string} date 'YYYY-MM-DD'
 * @param {string} today 'YYYY-MM-DD'
 * @returns {number} date가 today보다 앞이면 양수
 */
export function daysLate(date, today) {
  return Math.round(
    (Date.parse(`${today}T00:00:00Z`) - Date.parse(`${date}T00:00:00Z`)) /
      DAY_MS
  );
}

/**
 * 프론트매터가 없거나 date 칸이 빈 글 — 알람 문구에 따로 적는다.
 *
 * @param {{file: string, date: string}[]} entries
 * @returns {string[]} 파일 이름
 */
export function findUndated(entries) {
  return entries.filter((e) => !e.date).map((e) => e.file);
}

/**
 * 아직 발행되지 않은 '재고' — 가까운 날짜부터.
 *
 * 오늘 치도 재고로 센다. 아직 안 나갔으면 재고다.
 * date가 빈 글은 빼는데, 발행 스크립트가 가져가지 않으므로 **셀 수 있는 재고가 아니다**.
 * 이걸 세면 프론트매터가 깨진 글 때문에 재고가 넉넉해 보인다.
 *
 * @param {{file: string, date: string}[]} entries 큐에 있는 글
 * @param {string} today kstToday()
 * @returns {{file: string, date: string}[]} 가까운 날짜부터
 */
export function findUpcoming(entries, today) {
  return entries
    .filter((e) => e.date && e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * 재고가 바닥나는 날 = 마지막 예약일. 그 다음날부터 올라갈 글이 없다.
 *
 * @param {{date: string}[]} upcoming findUpcoming() 결과
 * @returns {string} 'YYYY-MM-DD', 재고가 없으면 빈 문자열
 */
export function runsOutOn(upcoming) {
  return upcoming.length > 0 ? upcoming[upcoming.length - 1].date : '';
}

/**
 * 커밋 타임스탬프(ISO)가 KST로 며칠인가.
 *
 * `kstToday`와 같은 방식이지만 입력이 epoch가 아니라 ISO 문자열이다.
 * GitHub가 돌려주는 커밋 시각은 UTC이고, 발행은 KST 자정 직후에 돌기 때문에
 * UTC 달력일로 세면 **매번 하루 어긋난다.**
 *
 * @param {string} iso '2026-12-22T15:19:03Z'
 * @returns {string} 'YYYY-MM-DD' (KST), 읽을 수 없으면 빈 문자열
 */
export function kstDayOf(iso) {
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? '' : kstToday(ms);
}

/**
 * 이 커밋이 블로그 글을 **새로 올렸나.**
 *
 * `added`만 보면 안 된다 — **발행은 추가가 아니라 이름 바꾸기로 기록된다.**
 * 발행 스크립트가 큐의 파일을 글 폴더로 옮기고, 내용이 그대로라 git이 rename으로
 * 인식한다. 실제 커밋(eea627b)이 그렇다:
 *
 *   status=renamed
 *   file=apps/docs/src/content/blog/sitemap-wrong-host.mdx
 *   prev=apps/docs/blog-queue/sitemap-wrong-host.mdx
 *
 * 처음에 `added`만 봤다가 최근 발행 커밋 여덟 개를 **전부 놓쳤다.** 손으로 지어낸
 * 입력으로는 안 드러났고 진짜 API를 불러서야 알았다.
 *
 * 다만 **글 폴더 안에서의 이름 바꾸기는 세지 않는다**(슬러그 변경). 새 글이 아니다.
 *
 * 커밋 메시지(`publish:`)로 판단하지 않는다. 글이 큐를 거치지 않고 바로 올라간 적이
 * 있고(2026-12-01 `feat(blog): Vue 개편 2편`), 그때마다 감시가 "멎었다"고 거짓 알람을
 * 울리게 된다. 반대로 옛 글의 오타를 고친 커밋은 글이 올라간 것이 아니므로
 * 세지 않는다 — 세면 수정 한 번으로 멈춘 발행이 가려진다.
 *
 * @param {{filename: string, status: string, previous_filename?: string}[] | undefined} files 커밋이 건드린 파일 (GitHub가 빼고 줄 수 있다)
 * @param {string} dir 글이 사는 폴더 (뒤에 '/'를 붙여 비교한다)
 * @returns {boolean}
 */
export function addsAPost(files, dir) {
  const prefix = dir.endsWith('/') ? dir : `${dir}/`;
  return (files ?? []).some((f) => {
    if (!f.filename.startsWith(prefix) || !f.filename.endsWith('.mdx')) {
      return false;
    }
    if (f.status === 'added') return true;
    // 밖에서 들어왔으면 새 글, 안에서 옮겨졌으면 이름만 바뀐 것
    return (
      f.status === 'renamed' && !(f.previous_filename ?? '').startsWith(prefix)
    );
  });
}

/**
 * 글이 멎었나 — 마지막으로 글이 올라간 날로부터 며칠 지났는지로 본다.
 *
 * **큐가 비면 `findOverdue`는 볼 것이 없다.** 밀린 글이 0편이니 "부재 없음"으로 읽힌다.
 * 2026-12-17부터 12-21까지 나흘 동안 글이 없었는데 부재 알람이 울리지 않은 이유가
 * 이것이다(#142). 재고 알람이 울고 있었지만 그건 "쓸 글이 없다"는 뜻이고,
 * **실제로 결과가 안 나오고 있다**는 것과는 다른 사건이다.
 *
 * 마지막 발행일을 모르면(빈 문자열) 멎은 것으로 본다. 조용히 넘어가는 감시는
 * 감시가 아니다 — 이 라우트가 고치려는 결함이 바로 그것이다.
 *
 * @param {string} lastPostDay 'YYYY-MM-DD' (KST), 모르면 빈 문자열
 * @param {string} today kstToday()
 * @param {number} maxQuietDays 이 일수 **이상** 비면 알린다
 * @returns {boolean}
 */
export function isStalled(lastPostDay, today, maxQuietDays) {
  if (!lastPostDay) return true;
  return daysLate(lastPostDay, today) >= maxQuietDays;
}
