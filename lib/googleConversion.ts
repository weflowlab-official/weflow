/**
 * 구글 광고 전환 신호 — 상담 신청·예약·점검 리드가 저장된 순간 호출한다 (네이버 쪽 lib/naverConversion.ts 의 trackNaverLead 와 짝).
 * 구글 광고가 이 신호를 받아야 "어떤 광고·키워드가 실제 신청을 만들었는지" 집계하고 입찰을 최적화한다.
 *
 * 켜는 법 — Vercel 환경변수 두 개. 구글 광고가 준 스크립트 형식에 따라 둘 중 하나:
 *   새 형식 (전환을 이벤트 이름으로 보낸다 — gtag('event', 'ads_conversion___1')):
 *     NEXT_PUBLIC_GOOGLE_ADS_ID=GTM-XXXXXXX         (공통 태그 components/GoogleAds.tsx 도 이 값으로 켜진다)
 *     NEXT_PUBLIC_GOOGLE_ADS_LEAD_EVENT=ads_conversion___1
 *   예전 형식 ('send_to' 값 AW-123456789/AbCdEf 를 / 앞뒤로 나눈 것):
 *     NEXT_PUBLIC_GOOGLE_ADS_ID=AW-123456789
 *     NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL=AbCdEf
 * ID 가 없으면 조용히 아무것도 안 한다. ID 가 있으면 GTM 'customer_db' 이벤트는 늘 보내고, 이벤트 이름·라벨은 있을 때만 더 보낸다.
 * 구글이 준 예시는 '링크를 누르면 신호를 보낸 뒤 이동'하는 도우미(gtagSendEvent)인데, 우리는 신청이 저장된 뒤 같은 화면에서 쏘므로 이동 처리 없이 이벤트만 보낸다.
 *
 * 같은 탭(세션)에서는 한 번만 보낸다 — 두 번 제출해도 사람은 한 명이므로 전환 수가 부풀지 않게 한다.
 */
const SENT_KEY = 'weflow_google_cnv'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function trackGoogleLead(): void {
  if (typeof window === 'undefined') return
  const id = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
  if (!id) return
  try {
    if (sessionStorage.getItem(SENT_KEY)) return
    // 2026-12-09 새 광고 대행사 요청: 상담 신청이 서버에 저장된 순간 태그 매니저(GTM)에 'customer_db' 이벤트를 1회 보낸다.
    // 이 함수는 저장 성공 응답을 받은 뒤에만 불린다 (각 폼의 wasSaved 확인 뒤, /diagnosis 는 접수 직후 표시를 남긴 완료 화면에서 한 번만 — NaverLeadConversion).
    // 버튼만 누른 경우 · 입력 오류 · 서버 오류 · 완료 화면 새로고침/뒤로 가기는 여기까지 오지 않거나 SENT_KEY 로 막힌다.
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event: 'customer_db', form_name: '상담신청', page_path: window.location.pathname })
    // 예전 방식(전환을 gtag 이벤트 이름·라벨로 보내던 설정)이 환경변수에 남아 있으면 함께 보낸다
    const eventName = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_EVENT
    const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL
    if (typeof window.gtag === 'function') {
      if (eventName) window.gtag('event', eventName)
      else if (label) window.gtag('event', 'conversion', { send_to: `${id}/${label}` })
    }
    sessionStorage.setItem(SENT_KEY, '1')
  } catch {
    /* 광고 스크립트 오류가 신청 완료 화면을 막으면 안 된다 */
  }
}
