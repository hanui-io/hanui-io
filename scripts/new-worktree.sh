#!/usr/bin/env bash
#
# 작업용 git worktree를 하나 만든다.
#
# 왜 있나 — 한 체크아웃을 세션 둘이 쓰면 브랜치·인덱스·미커밋 수정이 공유된다.
# 2026-12-08에 실제로 ① 커밋 단위가 섞였고 ② 작업 중에 브랜치가 바뀌었다.
# 한쪽이 `git checkout`이나 `reset --hard`를 하면 다른 쪽 미커밋 작업은 복구 못 한다.
#
# 손으로 `git worktree add`만 하면 두 가지를 빠뜨린다 — 둘 다 조용히 깨진다:
#   1. 서브모듈 `reference/krds-uiux`가 **비어 있다.** 워크트리는 서브모듈을
#      자동으로 채우지 않는다. 비면 스타일 빌드와 component-map 검사가 전부 깨진다.
#      (실측: conductor/workspaces/hanui/dubai 워크트리가 이 상태였다.)
#   2. `node_modules/`는 .gitignore라 따라오지 않는다.
#   3. **개발 서버 포트는 기계 하나에서 공유된다.** 워크트리를 갈라도 문서 사이트
#      4000이 두 곳에서 충돌한다. 그래서 워크트리마다 포트 오프셋을 배정해
#      `.worktree-port`에 적어 둔다(scripts/port.mjs가 읽는다).
#
# 쓰는 법:
#   scripts/new-worktree.sh <이름> [브랜치] [시작점]
#
#   scripts/new-worktree.sh tab-fill            # 브랜치 wt/tab-fill, origin/main에서
#   scripts/new-worktree.sh hotfix fix/css main # 브랜치·시작점 직접 지정
#
# 이미 있는 브랜치 이름을 주면 그 브랜치를 그대로 꺼낸다(새로 만들지 않는다).
# 단, 다른 워크트리가 이미 그 브랜치를 쓰고 있으면 git이 거부한다 — 일부러 그렇다.

set -euo pipefail

if [ $# -lt 1 ]; then
  # 맨 위 주석 블록(= 사용법)만 뽑는다. 줄 번호를 박으면 주석을 고칠 때 어긋난다.
  awk 'NR>1 { if (/^#/) { sub(/^# ?/, ""); print } else exit }' "$0"
  exit 1
fi

NAME="$1"
BRANCH="${2:-wt/$NAME}"
START="${3:-origin/main}"

ROOT="$(git rev-parse --show-toplevel)"
# 저장소 **밖**에 둔다. 안에 두면 작업 트리에 잡혀서 실수로 커밋된다.
DEST="$(dirname "$ROOT")/hanui-worktrees/$NAME"

if [ -e "$DEST" ]; then
  echo "이미 있다: $DEST" >&2
  exit 1
fi

cd "$ROOT"

echo "==> origin 갱신"
git fetch origin --quiet || echo "   (fetch 실패 — 있는 ref로 계속한다)"

echo "==> 워크트리: $DEST  (브랜치 $BRANCH)"
mkdir -p "$(dirname "$DEST")"
if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
  echo "   브랜치 $BRANCH 가 이미 있다 — 새로 만들지 않고 꺼낸다"
  git worktree add "$DEST" "$BRANCH"
else
  git worktree add -b "$BRANCH" "$DEST" "$START"
fi

echo "==> 서브모듈 (reference/krds-uiux)"
git -C "$DEST" submodule update --init --recursive

# 비었는지 실제로 본다. 조용히 비는 것이 이 스크립트가 막으려는 결함이다.
if [ ! -f "$DEST/reference/krds-uiux/resources/scss/component/_button.scss" ]; then
  echo "서브모듈이 비었다 — 스타일 빌드가 깨진다. 멈춘다." >&2
  exit 1
fi

echo "==> 개발 서버 포트 오프셋 배정"
# 다른 워크트리가 쓰는 오프셋을 긁어모아 비어 있는 가장 작은 값을 고른다.
# 손으로 고르면 겹친다 — 겹치면 두 번째로 띄우는 쪽이 포트 점유 오류로 죽는다.
# 10씩 띄우는 이유: port.mjs가 오프셋을 0~99로 제한하므로(docs+100이 sandbox와
# 겹친다) 10단위면 워크트리 10개까지 들어간다.
USED=""
while IFS= read -r WT_PATH; do
  [ -n "$WT_PATH" ] || continue
  if [ -f "$WT_PATH/.worktree-port" ]; then
    USED="$USED $(tr -d ' \n' < "$WT_PATH/.worktree-port")"
  else
    # 파일이 없는 워크트리는 오프셋 0을 쓴다(port.mjs 기본값).
    USED="$USED 0"
  fi
done < <(git worktree list --porcelain | sed -n 's/^worktree //p')

OFFSET=""
for CAND in 0 10 20 30 40 50 60 70 80 90; do
  case " $USED " in
    *" $CAND "*) ;;
    *)
      OFFSET="$CAND"
      break
      ;;
  esac
done
if [ -z "$OFFSET" ]; then
  echo "쓸 수 있는 포트 오프셋이 없다(0~90이 전부 쓰이고 있다)." >&2
  echo "쓰이는 값:$USED" >&2
  echo "안 쓰는 워크트리를 'git worktree remove'로 지운다." >&2
  exit 1
fi
echo "$OFFSET" >"$DEST/.worktree-port"
echo "   오프셋 $OFFSET"

echo "==> pnpm install (오래 걸린다)"
(cd "$DEST" && pnpm install --frozen-lockfile)

cat <<MSG

됐다: $DEST
  브랜치: $BRANCH  (시작점 $START)

  cd $DEST

  포트 오프셋 $OFFSET (.worktree-port). 이 워크트리에서 띄우면:
    문서 사이트    http://localhost:$((4000 + OFFSET))    pnpm dev:docs
    Vue 샌드박스   http://localhost:$((4100 + OFFSET))    pnpm dev:vue
    스토리북       http://localhost:$((6006 + OFFSET))    pnpm --filter @hanui/vue storybook

  한 번만 다른 포트로 띄우려면 PORT를 준다 — PORT=5000 pnpm dev:docs

다 끝나면 지운다:
  git worktree remove $DEST
MSG
