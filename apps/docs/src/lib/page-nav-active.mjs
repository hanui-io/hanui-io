/**
 * 문서 목차에서 **지금 켜져야 할 항목**을 제목들의 화면 위치로 정한다.
 *
 * 왜 분리했나 — 이 판단은 스크롤·`IntersectionObserver`·레이아웃이 있어야 도는
 * 코드 안에 묻혀 있었고, `apps/docs`에는 React 컴포넌트 테스트 틀이 없다(이슈 #127).
 * 브라우저로만 확인하면 **다음 사람이 못 돌려 보고 고치게 된다.** 위치 → 항목
 * 변환만 떼어 내면 순수 함수가 되고 여기서 고정할 수 있다.
 *
 * 규칙은 하나다 — **띠 위쪽 경계를 지난 마지막 제목이 활성이고, 하나도 없으면
 * 첫 항목이다.** "무엇이 교차했나"를 쌓지 않기 때문에, 아래로 내렸다가 맨 위로
 * 되돌아온 경우가 **따로 다룰 예외가 아니다**(그게 #127의 증상이었다).
 *
 * @param {Array<{id: string, top: number}>} headings 문서 순서대로. `top`은 `getBoundingClientRect().top`
 * @param {number} bandTop 관찰 띠의 위쪽 경계(px). 머리글 높이만큼 내려와 있다
 * @returns {string} 켤 항목의 id. 제목이 없으면 빈 문자열
 */
export function activeHeadingId(headings, bandTop) {
  if (!Array.isArray(headings) || headings.length === 0) return '';

  let found = '';
  for (const heading of headings) {
    // 제목이 경계를 지났으면 그 묶음에 들어온 것이다.
    if (heading.top <= bandTop) found = heading.id;
    // 문서 순서대로라 하나가 아래에 있으면 나머지도 아래다.
    else break;
  }
  return found || headings[0].id;
}
