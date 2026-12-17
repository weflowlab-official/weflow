/**
 * 문의 완료 주소 표시 — 화면은 그대로 두고 주소창만 완료 주소로 바꾼다.
 * 광고·분석 도구가 어느 폼의 문의인지 주소로 나눠 보게 하려는 것 (2026-12-15 광고 담당자 요청).
 * 저장이 확인된 신청에서만 부른다. 구글 신호는 이 앞에서, 네이버 신호는 주소를 바꾼 뒤에 보낸다.
 *
 * Next 라우터가 pushState 를 알아채서 usePathname 이 바뀐다 — 방문 기록(PageTracker)과 네이버 방문 스크립트(NaverAds)에도 완료 주소가 잡힌다.
 * 구글 태그 매니저에서는 '기록 변경(History Change)' 트리거로 잡는다.
 * 완료 주소마다 실제 페이지도 있어서(app/(site)/clinic-blog/success, app/(site)/check/success, app/(blog)/blog/success) 새로고침해도 완료 화면이 나온다.
 */
export function showSuccessUrl(path: string): void {
  try {
    window.history.pushState(null, '', path)
  } catch {
    /* 주소를 못 바꿔도 완료 화면은 떠야 한다 */
  }
}
