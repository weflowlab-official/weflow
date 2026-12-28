import Script from 'next/script'

/**
 * 네이버 광고 대행사의 부정 클릭(광고 유입 IP) 확인 스크립트 — 대행사가 준 코드 그대로.
 * 키는 대행사가 준 공개 키(브라우저에 그대로 보이는 값)라 코드에 둔다.
 * data-analytics-storage="denied" 는 대행사 코드에 있던 값 그대로 둔다.
 */
const KEY = 'dlk_b979fc32043f6e13d7f5c0269002bcb79a4d2179c9a4fb569f949c29'

export default function FraudGuard() {
  return (
    <Script
      src={`https://df.mfference.com/fraud-guard.js?key=${KEY}&analytics=1`}
      data-key={KEY}
      data-analytics="1"
      data-analytics-storage="denied"
      strategy="afterInteractive"
    />
  )
}
