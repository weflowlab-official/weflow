// 방문 통계 조회 엔드포인트 — /api/analytics
// GET only, 관리자 인증 필요. 관리자 통계 화면이 원본 방문 기록을 받아 직접 집계한다.

import { NextResponse } from 'next/server'
import { pageViewStore } from '@/lib/store'
import { isAdmin } from '@/lib/adminAuth'

// 두 가지 호출 방식
//   ?from=ISO[&to=ISO]  → from 이상 ~ to 미만 구간 (관리자 유입 통계가 쓴다. 처음엔 14일, 기간을 넓힐 때 빠진 구간만)
//   ?days=N (1~3650, 기본 30) → 최근 N일 전체 (예전 방식, 호환용)
// 방문 기록은 최근 1년치만 보관하므로(lib/store 의 pruneOld) 그보다 앞 구간은 비어 있다
export async function GET(req: Request) {
  if (!(await isAdmin()))
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const { searchParams } = new URL(req.url)

  const from = parseIso(searchParams.get('from'))
  if (from) {
    const to = parseIso(searchParams.get('to'))
    const rows = await pageViewStore.getBetween(from, to ?? undefined)
    return NextResponse.json(rows)
  }

  const days = Math.min(Math.max(Number(searchParams.get('days')) || 30, 1), 3650)
  const rows = await pageViewStore.getRecent(days)
  return NextResponse.json(rows)
}

// 날짜 문자열 검증 — 잘못된 값은 null (DB 에 그대로 넘기지 않는다)
function parseIso(v: string | null): string | null {
  if (!v) return null
  const t = new Date(v).getTime()
  return Number.isFinite(t) ? new Date(t).toISOString() : null
}
