#!/bin/sh
# 블로그 예약글 재고 알림 (SessionStart)
#
# 발행은 자동인데 "쓰기"는 사람이 시켜야 한다. 그동안 GitHub 이슈로만 알렸더니
# 알림을 보고 Claude에게 말해주는 단계가 비어서 2026-11-28~30 사흘이 멈췄다.
# 그래서 세션을 열 때마다 큐를 세어 Claude가 읽는 자리에 바로 띄운다.
#
# 쓰는 것은 자동화하지 않는다 — 수치를 지어낼 위험 때문에 그렇게 정했다(2026-11-18).
# 이 훅은 "알림만" 당긴다.

QUEUE_DIR="$(dirname "$0")/../../repos/hanui/apps/docs/blog-queue"
THRESHOLD=3

[ -d "$QUEUE_DIR" ] || exit 0

TODAY=$(date "+%Y-%m-%d")

# 발행일이 오늘 이하인 것은 곧 나가므로 재고에서 뺀다
remaining=0
soonest=""
for f in "$QUEUE_DIR"/*.mdx; do
  [ -f "$f" ] || continue
  d=$(sed -n "s/^date: *['\"]\{0,1\}\([0-9-]\{10\}\).*/\1/p" "$f" | head -1)
  [ -n "$d" ] || continue
  remaining=$((remaining + 1))
  if [ -z "$soonest" ] || [ "$d" \< "$soonest" ]; then soonest="$d"; fi
done

[ "$remaining" -ge "$THRESHOLD" ] && exit 0

echo "[블로그 재고] 예약글 ${remaining}편 남음 (기준 ${THRESHOLD}편). 다음 발행 예정일: ${soonest:-없음}, 오늘 ${TODAY}."
if [ "$remaining" -eq 0 ]; then
  echo "  오늘부터 올라갈 글이 없다. 사용자에게 먼저 알리고 글을 쓸지 묻는다."
else
  echo "  곧 바닥난다. 사용자에게 알리고 다음 묶음을 쓸지 묻는다."
fi
echo "  글감: docs/blog/plan-2026-11.md. 회사 소재는 로컬 백로그에서 꺼내고 반출 절차를 거친다(경로는 저장소에 적지 않는다)."
exit 0
