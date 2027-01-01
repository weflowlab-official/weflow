// 메인 페이지 (/) — 화면은 HomePage.tsx(클라이언트 컴포넌트)에 있고, 여기선 주소 정보만 붙인다.
// 레이아웃의 canonical './' 가 메인에서는 https://weflowlab.kr/index 로 풀려서 (2027-01-01 확인)
// 메인만 '/' 로 따로 적는다. 클라이언트 컴포넌트는 metadata 를 내보낼 수 없어 파일을 나눴다.
import type { Metadata } from "next";
import HomePage from "./HomePage";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
