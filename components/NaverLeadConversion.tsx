'use client'
import { useEffect } from 'react'
import { takeNaverLeadMark, trackNaverLead } from '@/lib/naverConversion'
import { trackGoogleLead } from '@/lib/googleConversion'

/**
 * 광고 전환 — 상담 신청이 완료된 주소(/diagnosis/success)에만 놓는다.
 *
 * 저장이 확인된 신청을 거쳐 왔을 때만 쏜다 — 표시는 한 번 쓰면 사라지므로,
 * 완료 화면을 새로고침하거나 주소를 직접 쳐서 들어와도 전환이 더 세지 않는다.
 * 네이버 신호의 방식과 재시도는 lib/naverConversion.ts 의 trackNaverLead 에 있다.
 */
export default function NaverLeadConversion() {
  useEffect(() => {
    if (!takeNaverLeadMark()) return
    trackGoogleLead()
    trackNaverLead()
  }, [])

  return null
}
