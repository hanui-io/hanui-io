#!/usr/bin/env bash
#
# 공개 저장소에 들어가면 안 되는 낱말을 찾는다.
#
# 왜 있나 — 2026-12-02에 회사 정보가 **세 번** 공개 저장소에 올라갔다.
# 파일을 옮길 때, 그 경위를 커밋 메시지에 쓸 때, 그 경위를 작업 기록에 쓸 때.
# 세 번째는 "검사에서 1건이 떴는데 결과를 읽지 않고 푸시"해서 났다.
# 사람 주의력으로는 안 된다는 것이 세 번으로 증명됐다.
#
# **낱말 목록은 이 저장소에 두지 않는다.** 그 목록 자체가 회사명·제품명·
# 티켓 접두사라, 저장소에 적는 순간 지우려던 것을 올리는 꼴이 된다.
#   - 로컬: ~/.config/hanui/forbidden-words  (한 줄에 하나, # 주석 허용)
#   - CI:   저장소 Secret FORBIDDEN_WORDS
#
# **찾은 낱말을 출력하지 않는다.** 파일과 줄 번호만 찍는다 —
# CI 로그는 공개이므로, 걸린 낱말을 찍으면 검사가 유출 통로가 된다.
set -uo pipefail

LIST="${FORBIDDEN_WORDS_FILE:-$HOME/.config/hanui/forbidden-words}"
WORDS="${FORBIDDEN_WORDS:-}"

if [ -z "$WORDS" ] && [ -f "$LIST" ]; then
  WORDS="$(grep -v '^[[:space:]]*#' "$LIST" | grep -v '^[[:space:]]*$')"
fi

if [ -z "$WORDS" ]; then
  echo "금지어 목록이 없다. 검사하지 않고 넘어가지 않는다." >&2
  echo "  로컬: $LIST 에 한 줄에 하나씩 적는다" >&2
  echo "  CI:   저장소 Secret FORBIDDEN_WORDS" >&2
  exit 2
fi

# 검사 대상: 인자로 받은 파일, 없으면 추적 중인 전부.
if [ "$#" -gt 0 ]; then
  FILES=("$@")
else
  IFS=$'\n' read -r -d '' -a FILES < <(git ls-files && printf '\0')
fi

# 자기 자신과 vendor·submodule은 뺀다.
SKIP_RE='^(scripts/check-forbidden-words\.sh|packages/vue/vendor/|reference/|pnpm-lock\.yaml$)'

hits=0
for f in "${FILES[@]}"; do
  [ -f "$f" ] || continue
  [[ "$f" =~ $SKIP_RE ]] && continue
  # 바이너리는 건너뛴다
  grep -Iq . "$f" 2>/dev/null || continue
  while IFS= read -r w; do
    [ -z "$w" ] && continue
    # -n 으로 줄 번호만 받고, 매칭된 내용은 **버린다**
    lines="$(grep -niF -- "$w" "$f" 2>/dev/null | cut -d: -f1 | paste -sd, -)"
    if [ -n "$lines" ]; then
      echo "  $f:$lines  (금지어 적중)"
      hits=$((hits + 1))
    fi
  done <<< "$WORDS"
done

if [ "$hits" -gt 0 ]; then
  echo "" >&2
  echo "금지어가 $hits 곳에서 나왔다. 어떤 낱말인지는 찍지 않는다 — 목록을 보고 직접 확인한다." >&2
  echo "  목록: $LIST" >&2
  exit 1
fi

echo "금지어 검사 통과 (${#FILES[@]}개 파일)"
