import { inject, provide, type InjectionKey, type Ref } from 'vue';

export type FormFieldStatus = 'error' | 'success' | 'information';

/** FormField가 하위 폼 컨트롤(Input, Textarea, Select…)에 제공하는 연결 정보 */
export interface FormFieldContext {
  /** FormField가 만든 기본 id. 컨트롤이 자기 id를 안 주면 이것을 쓴다 */
  id: Ref<string>;
  /**
   * 컨트롤이 **자기 id를 직접 가진 경우** 그것을 FormField에 알린다.
   * 알리지 않으면 `label[for]`는 위의 `id`를 가리키는데, 컨트롤이 `id="email"`처럼
   * 다른 값을 쓰면 **레이블 연결이 끊긴다**(`input.labels.length === 0`).
   * 떠날 때는 `undefined`로 되돌린다.
   */
  setControlId: (id: string | undefined) => void;
  /**
   * `<label>` 자신의 id. 컨트롤이 **자기 id를 가진 경우** `aria-labelledby`로
   * 이것을 가리켜, SSR의 첫 HTML에서도 이름이 서게 한다 (`setControlId` 참고).
   */
  labelId: Ref<string>;
  /** 힌트·상태 메시지 요소의 id 목록 (aria-describedby용) */
  describedBy: Ref<string | undefined>;
  status: Ref<FormFieldStatus | undefined>;
  required: Ref<boolean>;
  disabled: Ref<boolean>;
  /** 컨트롤 옆에 아이콘 버튼(.btn-ico-wrap)이 있음을 FormField에 알린다 */
  setIconWrap: (value: boolean, options?: { deletable?: boolean }) => void;
}

export const FORM_FIELD_KEY: InjectionKey<FormFieldContext> =
  Symbol('hanui-form-field');

export const provideFormField = (ctx: FormFieldContext) =>
  provide(FORM_FIELD_KEY, ctx);

/** FormField 안에 있으면 컨텍스트를, 아니면 undefined를 돌려준다 */
export const useFormField = () => inject(FORM_FIELD_KEY, undefined);
