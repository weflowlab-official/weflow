import type { Metadata } from 'next'
import CheckClient from '../CheckClient'

// 사이트 점검에서 연락처를 남긴 뒤의 완료 주소를 새로 열었을 때(새로고침) — 점검 화면 그대로에 전체 결과를 열고, 폼 자리에는 완료 문구가 나온다.
// 결과는 점검 화면이 이 탭에 남겨 둔 것을 읽는다. 없으면(주소로 바로 들어옴) 점검 화면으로 돌려보낸다.
export const metadata: Metadata = {
  title: '사이트 점검 신청 완료 · WEFLOW',
  robots: { index: false, follow: false },
}

export default function CheckSuccessPage() {
  return <CheckClient completed />
}
