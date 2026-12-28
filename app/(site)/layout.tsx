// 전체 페이지를 감싸는 루트 레이아웃.
// 사이트 공통 메타데이터(SEO·OG·네이버 인증)를 정의하고,
// 헤더·푸터 등 공통 UI(ClientLayout)와 방문 통계 스크립트를 얹는다.
import InlineScript from '@/components/InlineScript'
import type { Metadata } from 'next'
import '../../styles/globals.css'
import ClientLayout from '@/components/ClientLayout'
import Analytics from '@/components/Analytics'
import NaverAds from '@/components/NaverAds'
import FraudGuard from '@/components/FraudGuard'
import GoogleAds from '@/components/GoogleAds'
import PageTracker from '@/components/PageTracker'
import Clarity from '@/components/Clarity'
import FontLoader from '@/components/FontLoader'
import { makePlans } from '@/data/pricing'
import { CLINIC_PLANS } from '@/app/(site)/clinic-blog/plans'
import { OFFICIAL_CHANNELS } from '@/data/common'
import { SEO_KEYWORDS } from '@/lib/keywords'

/**
 * 리뉴얼 미리보기 사이트(weflow-pied.vercel.app)를 검색에서 가린다.
 * Vercel 환경변수 NOINDEX=1 이 걸린 프로젝트에서만 동작하므로,
 * 이 코드가 main 에 합쳐져도 운영 사이트(weflowlab.kr)는 영향받지 않는다.
 */
const isNoindex = process.env.NOINDEX === '1'

/**
 * 회사를 한 문단으로 설명하는 문장 — 검색 결과 설명과 사업자 구조화 데이터가 같이 쓴다.
 *
 * 두 군데에 따로 적어 두었더니 한쪽만 고치고 지나가, 같은 회사를 두 가지로 설명하고 있었다.
 * 사람이 읽는 자리(검색 스니펫)와 기계가 읽는 자리(구조화 데이터)가 다른 말을 할 이유가 없다.
 *
 * 길이 기준 — 네이버는 글자 수(모바일 약 90자), 구글은 픽셀 폭으로 자른다.
 * 아래 문장은 97자라 마지막 "진행합니다." 한 어절만 잘리고,
 * 핵심(최신 기술 · 속도/보안/검색 노출 · 1:1 전담)은 그 앞에서 끝난다.
 */
const SITE_DESCRIPTION =
  'WEFLOW(위플로우)는 최신 기술로 홈페이지를 제작해 속도와 보안, 검색 노출까지 잡습니다. 원하시는 기능을 그대로 구현하며, 기획부터 오픈까지 1:1 전담으로 진행합니다.'

// 사이트 공통 메타 — 개별 페이지에서 title 등을 덮어쓴다
export const metadata: Metadata = {
  metadataBase: new URL('https://weflowlab.kr'),
  ...(isNoindex && { robots: { index: false, follow: false } }),
  // 검색 결과에 파란 제목 줄로 그대로 뜨는 문장이자, 검색엔진이 사이트 주제를 읽는 가장 강한 신호다.
  // 브랜드를 앞에 두고 뒤에 "홈페이지 제작"을 붙인다 — 제목 안에서 키워드 순서가 순위에 주는
  // 영향은 작고, 지금은 경쟁 키워드로 상위에 오를 만한 도메인 신뢰도가 아직 아니다.
  // 그럴 바엔 브랜드를 먼저 읽히게 두는 편이 낫다고 보고 정한 것이다 (2026-09-13).
  // 네이버 권장이 40자라 그 안에서 맞춘다 (현재 22자).
  title: 'WEFLOW | 홈페이지 제작 위플로우',
  // 검색 결과에서 제목 아래 붙는 설명 (길이·잘림 기준은 SITE_DESCRIPTION 주석 참고)
  description: SITE_DESCRIPTION,
  keywords: SEO_KEYWORDS.join(', '),
  // 쿼리스트링·www 변형이 별개 URL로 색인되지 않도록 대표 주소를 지정한다.
  // './' 는 각 페이지 경로에 맞춰 자동으로 해석된다.
  alternates: { canonical: './' },
  // 탭 제목 글자와 나란히 놓이므로 로고를 살짝 내려 그린 전용 파일을 쓴다.
  // 구글 검색은 48px 배수 규격이 있어야 결과 목록의 원을 꽉 채워 그리므로 48/96/192를 함께 올린다.
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/favicon-192.png',
  },
  // 카톡·SNS 링크 미리보기.
  // 홈 주소는 가망 고객에게 카톡으로 보내는 링크라, 두 줄 안에 "홈페이지 만드는 곳" 이
  // 읽혀야 한다. 슬로건은 들어오면 히어로에서 바로 보이므로 여기 싣지 않는다.
  openGraph: {
    title: 'WEFLOW | 홈페이지 제작 위플로우',
    description: '최신 기술로 만드는 홈페이지 속도·보안·검색 노출까지, 원하는 기능 그대로 1:1 전담 제작합니다.',
    url: 'https://weflowlab.kr',
    siteName: 'WEFLOW',
    images: [{ url: '/images/main/og-logo-2.jpg', width: 1200, height: 630 }],
    type: 'website',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WEFLOW | 홈페이지 제작 위플로우',
    description: '최신 기술로 만드는 홈페이지 속도·보안·검색 노출까지, 원하는 기능 그대로 1:1 전담 제작합니다.',
    images: ['/images/main/og-logo-2.jpg'],
  },
  verification: {
    other: {
      'naver-site-verification': '273b65c0c97f6eb30704a68b165015c3e1c7d5fb',
    },
  },
}

/**
 * 사업체 전체의 가격대 — 검색엔진이 "이 업체는 얼마쯤" 으로 읽는 칸이다.
 * 규격이 금액 범위나 ₩ 기호라, '상담 문의' 같은 문장을 넣으면 그냥 버려진다.
 * /pricing 카드 금액(data/pricing.ts)에서 직접 만들어, 값을 고치면 여기도 따라오게 한다.
 */
// 메인 플랜(/pricing)과 병의원 플랜(/clinic-blog)을 합쳐 가장 낮은 값 ~ 가장 높은 값으로 낸다
const planPrices = [...makePlans, ...CLINIC_PLANS]
  .map(p => Number(p.price.replace(/[^0-9]/g, '')))
  .filter(n => Number.isFinite(n) && n > 0)
const PRICE_RANGE = planPrices.length
  ? `${Math.min(...planPrices).toLocaleString('ko-KR')}원~${Math.max(...planPrices).toLocaleString('ko-KR')}원`
  : '상담 문의'

// 검색엔진에 넘기는 사업자 정보 (구글 지식 패널·리치 결과용).
// 화면에 보이는 /about 의 사업자 정보와 값을 맞춰야 한다.
const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'WEFLOW',
  alternateName: '위플로우',
  url: 'https://weflowlab.kr',
  logo: 'https://weflowlab.kr/logo.png',
  image: 'https://weflowlab.kr/images/main/og-logo-2.jpg',
  // 이 채널들의 주인이 weflowlab.kr 이라는 선언.
  // 브랜드명을 검색하면 카카오채널·기업정보 사이트·채용 사이트가 제각각 잡히는데,
  // 이게 없으면 검색엔진에는 서로 무관한 문서로 보인다. 채널이 늘면 data/common.ts 만 고친다.
  sameAs: Object.values(OFFICIAL_CHANNELS),
  description: SITE_DESCRIPTION,
  email: 'contact@weflowlab.kr',
  telephone: '+82-10-2971-7280',
  founder: { '@type': 'Person', name: '신서준' },
  taxID: '884-07-03480',
  priceRange: PRICE_RANGE,
  areaServed: { '@type': 'Country', name: '대한민국' },
  // 실제로 파는 서비스만 적는다 — 이름은 lib/keywords.ts 의 SERVICES label 과 맞췄다.
  // 같은 서비스를 두 군데서 다르게 부르지 않기 위함이다.
  //
  // 그 파일의 match 배열(리뉴얼·어드민·오래된홈페이지 …)은 여기 넣지 않는다.
  // 그건 서비스 이름이 아니라 방문자가 검색할 때 쓰는 말 조각이고,
  // 구조화 데이터에 검색어를 나열해도 순위에는 기여하지 않는다(스팸으로 잡힐 위험만 있다).
  serviceType: [
    '홈페이지 제작',
    '랜딩페이지 제작',
    '홈페이지 리뉴얼',
    '관리자 페이지 제작',
    '홈페이지 유지보수',
    // 웹블로그(/blog) · 병의원 전용(/clinic-blog) — 2026-11-21 추가. '광고 운영 대행'은 더 하지 않아 뺐다
    '웹블로그 제작',
    '병의원 홈페이지 제작',
  ],
}

// html·body 뼈대 — 공통 UI로 감싸고 방문 추적기를 함께 실행한다
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <body>
        <FontLoader />
        {/*
         * 브라우저의 스크롤 위치 복원을 끈다.
         * 화면이 그려지기 전(HTML 파싱 중)에 실행돼야 복원 자체가 일어나지 않는다.
         * 하이드레이션 이후에 끄면 이미 복원된 뒤라, 되돌리려고 맨 위로 튕기는 동작이 필요해진다.
         */}
        <InlineScript html={`if('scrollRestoration' in history){history.scrollRestoration='manual'}`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <ClientLayout>{children}</ClientLayout>
        <Analytics />
        <NaverAds />
        {/* 네이버 광고 대행사 부정 클릭(광고 유입 IP) 확인 스크립트 */}
        <FraudGuard />
        <GoogleAds />
        <PageTracker />
        {/* 방문자 행동 기록(Clarity) — 웹블로그와 같은 프로젝트. 관리자(/admin)는 스크립트 안에서 뺀다 */}
        <Clarity />
      </body>
    </html>
  )
}
