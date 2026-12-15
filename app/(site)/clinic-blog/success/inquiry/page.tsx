import type { Metadata } from 'next'
import SuccessPage from '../SuccessPage'

export const metadata: Metadata = {
  title: '맞춤 견적 신청 완료 · WEFLOW 병의원 웹블로그',
  robots: { index: false, follow: false },
}

export default function Page() {
  return <SuccessPage />
}
