/**
 * 초점 덫(focus trap)의 후보 요소를 고른다.
 *
 * KRDS `ui-script.js`의 `common.focusTrap`은 선택자만 쓰고 **표시 여부를 보지 않는다.**
 * 그래서 슬롯에 `display:none`인 버튼이 들어 있으면 그것이 첫 후보가 되고,
 * `focus()`가 조용히 무시되어 **초점이 `body`에 남는다**(WCAG 2.4.3). Tab 경계 계산도
 * 같은 목록을 쓰므로 마지막에서 Tab을 눌러도 처음으로 돌아오지 못한다(WCAG 2.1.1).
 */

/** KRDS `common.focusTrap`과 같은 선택자 */
export const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex="0"], input:not([disabled]), textarea:not([disabled]), select:not([disabled])';

/**
 * 화면에 그려져 있는가.
 *
 * `display`는 **상속되지 않으므로** 조상까지 거슬러 본다.
 *
 * `visibility`는 반대로 **상속되고 자식이 되돌릴 수 있다.** 조상이 `hidden`이어도
 * 자식이 `visibility: visible`이면 그 자식은 보이고 초점도 받는다. 그래서 조상을
 * 훑지 않고 **대상 요소의 계산값만** 본다 — 계산값에 이미 상속 결과가 들어 있다.
 *
 * 상자 검사(`getClientRects`)는 **레이아웃이 있는 환경에서만** 한다 — jsdom은
 * 레이아웃이 없어 늘 0을 주므로, 그대로 쓰면 테스트에서 모든 요소가 숨겨진 것으로
 * 판정된다. 기준점(root)이 상자를 가질 때만 켜서 둘 다 만족시킨다.
 */
const isDisplayed = (el: HTMLElement, root: HTMLElement | null): boolean => {
  if (typeof getComputedStyle !== 'function') return true;

  const { visibility } = getComputedStyle(el);
  if (visibility === 'hidden' || visibility === 'collapse') return false;

  for (let node: HTMLElement | null = el; node; node = node.parentElement) {
    if (getComputedStyle(node).display === 'none') return false;
  }

  if (root && root.getClientRects().length > 0)
    return el.getClientRects().length > 0;
  return true;
};

/**
 * `root` 안에서 실제로 Tab이 닿는 요소만 문서 순서대로 돌려준다.
 *
 * @param root 훑을 범위. 상자 검사의 기준점도 겸한다
 * @param extraHiddenSelector 숨김으로 볼 조상 선택자를 덧붙인다
 *   (예: 접힌 3depth `.depth3-wrap:not(.is-open)`)
 */
export const getFocusables = (
  root: HTMLElement | null | undefined,
  extraHiddenSelector = ''
): HTMLElement[] => {
  const hidden = `[inert], [aria-hidden="true"]${extraHiddenSelector ? `, ${extraHiddenSelector}` : ''}`;
  return Array.from(
    root?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? []
  ).filter(
    (el) =>
      el.tabIndex >= 0 &&
      // `:disabled`는 **조상 `fieldset[disabled]` 때문에** 비활성인 컨트롤까지
      // 잡는다. 선택자 쪽의 `:not([disabled])`는 자기 속성만 보므로 그것을 놓쳤다.
      !el.matches(':disabled, input[type="hidden"]') &&
      !el.closest(hidden) &&
      isDisplayed(el, root ?? null)
  );
};
