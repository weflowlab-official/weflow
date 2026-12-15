import ClinicHeader from '../ClinicHeader'
import ClinicFooter from '../ClinicFooter'
import DoneCard from '../DoneCard'
import { CLINIC_BASE_CSS } from '../base-css'

/**
 * 병의원 문의 완료 화면 — 폼마다 주소를 따로 둬서 광고·분석 도구가 어느 폼의 문의인지 주소로 나눠 본다.
 *   /clinic-blog/success/quick-top    — 가격 안내 아래 간편 견적 (QuickQuote, 상단)
 *   /clinic-blog/success/quick-middle — 페이지 중간 간편 견적 (QuickQuote, 중단)
 *   /clinic-blog/success/inquiry — 맨 아래 상담 폼 (InquiryForm)
 *   /clinic-blog/success/check   — 5초 진단 (check/CheckClient) — 전체 결과를 보여 줘야 해서 화면이 따로다
 * 폼은 제출되면 화면을 옮기지 않고 주소만 이 주소로 바꾼다(lib/successUrl.ts). 이 화면은 그 주소를 새로 열었을 때(새로고침) 나온다.
 * 네이버·구글 전환 신호는 폼이 저장 응답을 받은 순간 이미 보낸다. 여기서 또 보내면 한 건이 두 번 잡힌다.
 */
export default function SuccessPage() {
  return (
    <div className="cb cb-success">
      <ClinicHeader base="/clinic-blog" />
      <main className="cb-success-main">
        <DoneCard />
      </main>
      <ClinicFooter bar={false} />
      <style>{CLINIC_BASE_CSS + `
        /* 헤더가 위에 떠 있으니 그만큼 내리고, 내용이 짧아도 푸터는 화면 맨 아래에 붙인다 */
        .cb-success { display: flex; flex-direction: column; min-height: 100vh; }
        .cb-success-main { flex: 1; display: flex; flex-direction: column; justify-content: center; width: 100%; max-width: 680px; margin: 0 auto; padding: calc(76px + 40px) 20px 56px; }
      `}</style>
    </div>
  )
}
