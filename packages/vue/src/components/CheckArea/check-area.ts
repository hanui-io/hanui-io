import type { InjectionKey, Ref } from 'vue';

/** CheckArea가 안쪽 Radio에 내려주는 그룹 이름 */
export interface CheckAreaContext {
  name: Ref<string | undefined>;
}

export const CHECK_AREA_KEY: InjectionKey<CheckAreaContext> =
  Symbol('hanui-check-area');
