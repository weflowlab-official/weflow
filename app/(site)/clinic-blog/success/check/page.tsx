import type { Metadata } from 'next'
import ClinicHeader from '../../ClinicHeader'
import ClinicFooter from '../../ClinicFooter'
import { CLINIC_BASE_CSS, SCENE_CSS } from '../../base-css'
import CheckClient from '../../check/CheckClient'

// 5초 진단에서 연락처를 남긴 뒤의 완료 주소를 새로 열었을 때(새로고침) — 진단 화면 그대로에 전체 결과를 열고, 폼 자리에는 완료 문구가 나온다.
// 결과는 진단 화면이 이 탭에 남겨 둔 것을 읽는다. 없으면(주소로 바로 들어옴) 진단 화면으로 돌려보낸다.
export const metadata: Metadata = {
  title: '병원 홈페이지 진단 신청 완료 · WEFLOW',
  robots: { index: false, follow: false },
}

export default function ClinicCheckSuccessPage() {
  return (
    <div className="cb ckc-page">
      <ClinicHeader base="/clinic-blog" />
      <main className="ckc-main">
        <CheckClient completed />
      </main>
      <ClinicFooter bar={false} />
      <style>{CLINIC_BASE_CSS + SCENE_CSS + `
        .ckc-page { display: flex; flex-direction: column; }
        .ckc-main { flex: 1; }
      `}</style>
    </div>
  )
}
