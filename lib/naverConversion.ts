/**
 * 네이버 검색광고 전환 신호 — 상담 신청·예약·점검 리드가 저장된 순간 호출한다.
 * 모든 폼이 네이버 새 방식(wcs.trans)의 "신청 완료"(lead) 하나로 보낸다.
 * 옛 방식(wcs.cnv)은 쓰지 않는다 — 같은 유형의 trans 가 한 번이라도 나가면 네이버가 cnv 를 집계에서 뺀다 (2026-12-17 정리).
 *
 * 같은 탭(세션)에서는 한 번만 보낸다 — "추가 신청"·점검 재실행으로 두 번 제출해도
 * 사람은 한 명이므로 전환 수가 부풀지 않게 한다. (폼별로 시험할 때는 폼마다 새 탭에서)
 * 공통 스크립트(components/NaverAds.tsx)가 안 켜져 있으면 조용히 아무것도 안 한다.
 */
const SENT_KEY = 'weflow_naver_cnv'
const PENDING_KEY = 'weflow_naver_lead_pending'

/**
 * 완료 주소로 넘어가는 방식(/diagnosis/success)에서 쓰는 표시.
 *
 * 주소에 도착한 것만으로 전환을 쏘면 두 가지가 새어 든다 —
 * 허니팟에 걸려 저장되지 않은 봇 요청과, 주소를 직접 친 방문이다.
 * 그래서 저장이 확인된 신청에만 표시를 남기고, 완료 화면은 그 표시를 보고 쏜다.
 */
export function markNaverLead(): void {
  try {
    sessionStorage.setItem(PENDING_KEY, '1')
  } catch {
    /* 저장이 막힌 브라우저에서는 표시를 못 남긴다 — takeNaverLeadMark 쪽에서 봐준다 */
  }
}

/**
 * 표시가 있으면 지우고 true 를 준다. 한 번 쓰면 사라지므로 새로고침해도 다시 안 쏜다.
 * sessionStorage 자체를 못 쓰는 브라우저(시크릿 모드 등)에서는 true —
 * 전환을 조금 더 세는 쪽이, 진짜 신청을 통째로 놓치는 쪽보다 낫다.
 */
export function takeNaverLeadMark(): boolean {
  try {
    if (!sessionStorage.getItem(PENDING_KEY)) return false
    sessionStorage.removeItem(PENDING_KEY)
    return true
  } catch {
    return true
  }
}

const RETRY_MS = 250
const MAX_TRIES = 40 // 최대 10초

/** 완료 주소로 바꾸는 폼은 주소를 바꾼 뒤(showSuccessUrl 다음)에 부른다 — 전환이 완료 주소로 잡히게. */
export function trackNaverLead(): void {
  const WA = process.env.NEXT_PUBLIC_NAVER_WA
  if (!WA || typeof window === 'undefined') return

  const fire = (): boolean => {
    try {
      if (sessionStorage.getItem(SENT_KEY)) return true
    } catch {
      /* 저장이 막힌 브라우저 — 중복을 못 거르더라도 신청은 보낸다 */
    }
    if (!window.wcs?.trans) return false
    try {
      window.wcs_add = window.wcs_add || {}
      window.wcs_add['wa'] = WA
      window.wcs.trans({ type: 'lead' })
      sessionStorage.setItem(SENT_KEY, '1')
    } catch {
      /* 광고 스크립트 오류가 신청 완료 화면을 막으면 안 된다 */
    }
    return true
  }

  // 공통 스크립트가 아직 안 왔을 수 있어 잠깐 기다렸다 쏜다. 끝내 안 오면 조용히 포기한다.
  if (fire()) return
  let tries = 0
  const timer = setInterval(() => {
    if (fire() || ++tries >= MAX_TRIES) clearInterval(timer)
  }, RETRY_MS)
}
