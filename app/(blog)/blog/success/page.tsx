// /blog/success — 웹블로그 견적 신청 완료 화면. 광고·분석 도구에서 웹블로그 문의를 주소로 따로 세려고 나눴다.
// 폼은 제출되면 화면을 옮기지 않고 주소만 이 주소로 바꾼다(lib/successUrl.ts). 이 화면은 그 주소를 새로 열었을 때(새로고침) 나온다.
// 네이버·구글 전환 신호는 폼이 저장 응답을 받은 순간 이미 보낸다. 여기서 또 보내면 한 건이 두 번 잡힌다.
import type { Metadata } from "next";
import { InquiryDone } from "@/blog/components/home/InquiryDone";

export const metadata: Metadata = { title: "맞춤 견적 신청 완료", robots: { index: false, follow: false } };

export default function BlogSuccessPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-16 md:py-28">
      <InquiryDone />
    </div>
  );
}
