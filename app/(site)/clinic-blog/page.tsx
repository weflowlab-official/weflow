import type { Metadata } from 'next'
import { MessagesSquare, FolderTree, PenTool, Rocket, Check, ScanSearch, PenLine, Phone } from 'lucide-react'
import InquiryForm from './InquiryForm'
import BlogWhy from './BlogWhy'
import ClinicHeader from './ClinicHeader'
import ClinicFooter from './ClinicFooter'
import { CLINIC_BASE_CSS, SCENE_CSS } from './base-css'
import HeroWorries from './HeroWorries'
import ClinicFaq from './ClinicFaq'
import HomeVsBlog from './HomeVsBlog'
import FloatingCta from './FloatingCta'
import WithHomepage from './WithHomepage'
import SecurityNews from './SecurityNews'
import HowItWorks from './HowItWorks'
import BuildFlow from './BuildFlow'
import ClinicCases from './ClinicCases'
import EasyWrite from './EasyWrite'
import WhyWeflow from './WhyWeflow'
import ClinicPlans from './ClinicPlans'
import QuickQuote from './QuickQuote'
import { AiSearchScene, PlatformDropScene, type Line } from './Scenes'
import { CLINIC_RESULTS } from './SearchMock'
import { CLINIC_PLANS, CLINIC_PLAN_NOTE } from './plans'

/**
 * 병의원 전용 웹블로그 홍보 페이지 — /clinic-blog
 *
 * 광고·제안서에서 링크로만 들어오는 단독 페이지다. 메인 사이트와 섞이지 않게
 * 헤더·푸터·플로팅 버튼을 빼고(components/ClientLayout.tsx), 메뉴·사이트맵에도 넣지 않는다.
 * 그래서 이 페이지 안에서도 메인 사이트로 가는 링크를 두지 않는다 — 나가는 길은 문의 폼과 카카오톡뿐이다.
 *
 * 기능을 나열하지 않고 대화 장면으로 풀어 간다 —
 * 제작 사례 → 왜 WEFLOW(WHY WEFLOW 01 옛 기술(PHP) 보안 SecurityNews · 02 WhyWeflow) → 가격 안내(ClinicPlans) → 지금 놓치고 있는 것 둘 — 환자의 AI 검색(WHY NOW 01) → 노출이 빠진 날(02, 원장님 고민 장면은 숨김) → 웹블로그란·왜 웹블로그(BlogWhy) → 글만 쓰면 자리 잡는 구조(HowItWorks) → 홈페이지 vs 웹블로그(HomeVsBlog) → 홈페이지와 함께하면(WithHomepage)
 * → 진행 과정 → 자주 묻는 질문 → 상담. 헤더 메뉴(ClinicHeader)가 각 덩어리의 id(webblog·with-homepage·process·faq·contact)로 이동한다.
 * 장면마다 말풍선이 스크롤에 맞춰 차례로 올라온다 (InView 가 'is-in' 을 붙이고, 순서는 아래 CSS 의 --i 로 늦춘다).
 * 색은 맨 아래 <style> 의 .cb 묶음 안에서만 정의해 다른 페이지에 새지 않게 했다.
 */

export const metadata: Metadata = {
  title: '병의원 웹블로그 · 홈페이지 제작 · WEFLOW',
  description:
    '예약으로 이어지는 병원 전용 웹블로그·홈페이지 제작. SEO·AEO·GEO로 네이버·구글·AI 검색 노출까지 설계하고, 병원 홈페이지 무료 진단도 해 드립니다.',
  // 이 페이지에 맞는 키워드 — 안 적으면 사이트 공통 키워드(lib/keywords.ts, 일반 홈페이지 제작 위주)가 그대로 실린다.
  // keywords 는 구글·네이버 순위에 거의 쓰이지 않는다. 페이지가 무엇을 다루는지 적어 두는 정도의 의미다
  keywords: '병원 홈페이지 제작, 병의원 홈페이지 제작, 병원 홈페이지 리뉴얼, 병원 웹블로그, 병원 블로그 제작, 병원 홈페이지 무료 진단, 사이트 진단, SEO, AEO, GEO, AI 검색 최적화, 네이버 검색 노출, 웹블로그, 웹사이트 제작, 홈페이지 검수, 웹사이트 검수, 위플로우, WEFLOW', // 뒤쪽 넷(웹블로그 ~ 웹사이트 검수)은 광고 담당자가 요청한 광고 메인 키워드 (2026-11-26)
  alternates: { canonical: '/clinic-blog' },
  openGraph: {
    title: '병의원 웹블로그 · 홈페이지 제작 · WEFLOW',
    description: '블로그 글은 쌓이는데 예약은 그대로라면. 예약으로 이어지는 병원 전용 웹블로그 · 홈페이지 제작.',
    url: '/clinic-blog',
    // openGraph 를 정의하면 루트의 것을 통째로 덮어쓴다 — 이미지도 여기서 다시 지정해야 한다
    images: [{ url: '/images/main/og-logo-2.jpg', width: 1200, height: 630 }],
  },
}

/**
 * 병의원 제작 플랜을 검색엔진·AI 답변엔진이 읽을 수 있는 형태로 내보낸다 (메인 /pricing 의 것과 같은 짜임).
 * "병원 홈페이지 제작 비용" 같은 질문에 금액과 구성이 그대로 인용되도록, 화면 카드와 같은 값(plans.ts)에서 직접 만든다.
 */
const won = (price: string) => Number(price.replace(/[^0-9]/g, ''))
const clinicPrices = CLINIC_PLANS.map(p => won(p.price)).filter(n => Number.isFinite(n) && n > 0)
const CLINIC_PLANS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: '병의원 웹블로그 · 홈페이지 제작',
  serviceType: '병의원 홈페이지 제작',
  description:
    'WEFLOW의 병의원 전용 제작 플랜. PREMIER(웹블로그)·SIGNATURE(홈페이지)·ALL-IN-ONE(웹블로그 + 홈페이지) 세 가지이며, 네이버·구글·AI 검색에 읽히는 구조(SEO·AEO·GEO)로 설계한다.',
  provider: { '@type': 'ProfessionalService', name: 'WEFLOW', alternateName: '위플로우', url: 'https://weflowlab.kr' },
  areaServed: { '@type': 'Country', name: '대한민국' },
  audience: { '@type': 'BusinessAudience', name: '병의원' },
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'KRW',
    ...(clinicPrices.length > 0 ? { lowPrice: Math.min(...clinicPrices), highPrice: Math.max(...clinicPrices) } : {}),
    offerCount: CLINIC_PLANS.length,
    offers: CLINIC_PLANS.map(p => ({
      '@type': 'Offer',
      name: `${p.name} (${p.tagline})`,
      category: '병의원 홈페이지 제작',
      // 화면 카드의 구성 목록과 가격 아래 단서 줄을 그대로 옮긴다. 금액은 '~부터'인 시작 가격이다
      description: [p.features.join(' · '), `제작 시작 가격 · ${CLINIC_PLAN_NOTE}`].join(' / '),
      url: 'https://weflowlab.kr/clinic-blog#plans',
      availability: 'https://schema.org/InStock',
      ...(won(p.price) > 0
        ? { priceSpecification: { '@type': 'UnitPriceSpecification', price: won(p.price), priceCurrency: 'KRW', valueAddedTaxIncluded: false } }
        : {}),
    })),
  },
}

/** 말하는 사람 — 이름과 동그라미 안 글자 (Scenes.tsx 의 Line 에 그대로 넣는다) */
const PATIENT = { who: 'me', name: '환자', short: '환자' } as const
const AI = { who: 'ai', name: 'AI 검색', short: 'AI' } as const
const DIRECTOR = { who: 'boss', name: '원장님', short: '원장' } as const
const MANAGER = { who: 'staff', name: '실장님', short: '실장' } as const

/** 장면 1 — 환자 시점이라 휴대폰 화면 안에서 대화가 진행된다 */
const PATIENT_LINES: Line[] = [
  { ...PATIENT, text: '임플란트 수술하고 붓기는 며칠이나 가?' },
  { ...AI, text: '보통 2~3일째 가장 붓고, 일주일 안에 가라앉습니다. 아래 글을 참고해 보세요.' },
  { ...AI, text: '임플란트 수술 후 관리법 총정리', source: '다른 병원 블로그' },
  { ...PATIENT, text: '오 설명 잘 돼 있네. 여기 한번 가 볼까?' },
]

/** 장면 2 — 원장님과 실장님의 대화 (지금은 장면을 숨겨 두어 쓰이지 않는다 — 아래 주석 참고) */
const OFFICE_LINES: Line[] = [
  { ...DIRECTOR, text: '블로그 시작한 지 1년 됐는데, 블로그 보고 왔다는 환자 있었어요?', time: '오전 9:02' },
  { ...MANAGER, text: '글은 매달 꼬박꼬박 올라가고 있어요…', time: '오전 9:05' },
  { ...DIRECTOR, text: '어제 검색해 봤는데 우리 글은 안 나오던데요.', time: '오전 9:05' },
  { ...MANAGER, text: '왜 그런지 한번 알아볼게요 😥', time: '오전 9:11' },
]

/** 장면 3 — 방문자 그래프가 뚝 떨어진 뒤 이어지는 대화 */
const DROP_LINES: Line[] = [
  { ...MANAGER, text: '원장님, 블로그 노출이 갑자기 다 빠졌어요.' },
  { ...DIRECTOR, text: '3년 동안 쓴 글인데요?' },
  { ...MANAGER, text: '플랫폼 쪽 문제라 저희가 할 수 있는 게 없대요.' },
]

const STEPS = [
  { Icon: MessagesSquare, title: '상담', desc: '진료과목과 주력 진료, 지금 운영 중인 블로그·홈페이지를 봅니다.' },
  { Icon: FolderTree, title: '구조 설계', desc: '검색 키워드를 기준으로\n카테고리와 글 구성을 잡습니다.' },
  { Icon: PenTool, title: '디자인·제작', desc: '병원 분위기에 맞춰\n웹블로그와 글쓰기 화면을 만듭니다.' },
  { Icon: Rocket, title: '오픈', desc: '도메인 연결과 검색엔진 등록까지 마치고, 웹블로그를 오픈합니다.' },
]

export default function ClinicBlogPage() {
  return (
    <div className="cb">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CLINIC_PLANS_JSON_LD) }} />
      {/* 상단 띠 — 브랜드만 보이고 어디로도 이동하지 않는다 */}
      <ClinicHeader />

      {/* ── 히어로 ── */}
      <section className="cb-hero">
        {/* 제목 둘레에서 고민 메시지가 계속 오간다 (좁은 화면에서는 말풍선 없이 궤도·모눈만) */}
        <HeroWorries />
        <div className="cb-wrap cb-hero-inner">
          {/* 아이브로우 칩 둘 — 무엇을 만드는 곳인지, 누구를 위한 페이지인지 (메인 히어로의 체크 칩과 같은 알약 모양. 짙은 칩은 밝은 화면에서 무거워 보여 흰 바탕 · 검은 글씨 · 금색 체크로) */}
          <div className="cb-eyebrow">
            <span><Check size={15} strokeWidth={3} aria-hidden="true" /><b className="cb-gold">리뉴얼 · 신규 대상</b></span>
            <span><Check size={15} strokeWidth={3} aria-hidden="true" /><b className="cb-gold">병의원 웹블로그 · 홈페이지 제작</b></span>
          </div>
          {/* 글 하나로 SEO·AEO·GEO 까지 — 웹블로그 메인(/blog)의 병의원 섹션과 같은 메시지 */}
          <h1 className="cb-h1">
            글 하나 올렸을 뿐인데,<br />
            AI·네이버·구글까지<br />
            <span className="cb-mark">SEO·AEO·GEO</span>로<br className="cb-mo" /> 한번에 챙겨진다면?
          </h1>
          {/* 광고로 처음 온 분이 부담 없이 눌러 볼 두 가지 — 우리 병원 사이트 진단, 글쓰기 직접 써 보기. 둘 다 새 탭이라 이 페이지는 그대로 남는다.
              견적 문의는 헤더 버튼 · 떠 있는 버튼 · 휴대폰 하단 바가 맡는다 */}
          <div className="cb-hero-btns">
            <a href="/clinic-blog/check" target="_blank" rel="noopener noreferrer" className="cb-hero-btn cb-hero-btn--fill">
              <ScanSearch size={18} /> 내 사이트 5초 진단
            </a>
            <a href="/clinic-blog/demo" target="_blank" rel="noopener noreferrer" className="cb-hero-btn">
              <PenLine size={18} /> 관리자페이지 체험
            </a>
          </div>
        </div>
        {/* 아래로 내려가라는 선 — 제목 묶음의 높이에 끼지 않게 바닥에 따로 띄운다 */}
        <span className="cb-scroll" aria-hidden="true">
          <em>SCROLL</em>
          <i />
        </span>
      </section>

      {/* ── 웹블로그가 뭐예요? — 모두의안과 실제 웹블로그 화면 세 장(지그재그), 아래에 관리자 체험·견적 버튼 ── */}
      <BuildFlow />

      {/* ── 제작 사례 — 실제로 만들어 운영 중인 병원 웹블로그 ── */}
      <ClinicCases />

      {/* 흐름: 약속(히어로) → 웹블로그가 뭐예요? → 제작 사례 → 왜 WEFLOW(WHY WEFLOW 01 보안 · 02 이유 셋) → 가격 안내 → 지금 놓치고 있는 것 둘(WHY NOW 01 AI · 02 플랫폼) → 그래서, 웹블로그 → 어떻게 자리 잡나 → 홈페이지와 함께 → 진행 → FAQ → 상담 */}

      {/* ── WHY WEFLOW 01: 옛 기술(PHP) 보안 — 기사 4장 + 옛 방식 vs Next.js (어두운 바탕) ── */}
      <SecurityNews chapter="WHY WEFLOW 01" warn={false} lead={false} />

      {/* ── 왜 WEFLOW? — PHP 가 아니어도 Next.js 로 리뉴얼해야 하는 이유 셋 (1 보안 · 2 속도 · 3 검색·AI 구조) ── */}
      <WhyWeflow />

      {/* ── 가격 안내 — 웹블로그만 · 홈페이지만 · 함께 카드 세 장. 왜 WEFLOW 인지 본 바로 뒤에 가격대를 보여 준다 ── */}
      <ClinicPlans>
        {/* 간편 견적 ① — 가격을 본 직후, 이름·번호만 남기는 짧은 띠 */}
        <QuickQuote
          place="상단"
          title="어떤 플랜이 맞을지 고민된다면"
          desc={<>이름과 번호만 남겨 주세요. <br className="cb-mo" />우리 병원에 맞는 구성과 견적을 안내해 드립니다.</>}
        />
      </ClinicPlans>

      {/* ── 장면 1 — PC 검색 결과 + 휴대폰 AI 검색 (Scenes.tsx) ── */}
      <AiSearchScene
        id="story"
        title={<>요즘 환자는{'\n'}<span className="cb-hl">검색창과 AI에게</span> 먼저 묻습니다</>}
        body={<>
          진료를 결심한 환자는 <br className="cb-mo" />바로 전화하지 않습니다.<br />
          증상과 치료법을 검색하고 AI에게도 물어본 뒤, <br className="cb-mo" />거기서 만난 글을 쓴 병원을 기억합니다.
        </>}
        search={{ query: '백내장 수술 후 관리', results: CLINIC_RESULTS, emptyText: '우리 병원 글은 보이지 않습니다' }}
        lines={PATIENT_LINES}
        note={<>환자가 기억하는 건, <br className="cb-mo" />이 글을 쓴 <b>다른 병원</b>입니다.</>}
      />

      {/* ── 장면 2 (원장님·실장님 대화) — 바로 다음 '빌린 공간' 장면과 이야기가 겹쳐 숨겨 둔다 (2026-10-23). 되살리려면 주석만 풀면 된다 ──
      <section className="cb-scene cb-talk-scene">
        <div className="cb-wrap">
          <p className="cb-chapter">STORY 02</p>
          <h2 className="cb-h2">글은 매달 올라가는데,{'\n'}왜 우리 병원은 안 보일까요</h2>
          <p className="cb-body">
            블로그 글은 매달 꾸준히 쌓여 갑니다.<br />
            그런데 환자가 검색하는 자리에 <br className="cb-mo" />우리 병원 글은 없습니다.
          </p>
          <Chat lines={OFFICE_LINES} className="cb-talk" />
        </div>
      </section>
      */}

      {/* ── 장면 3 — 방문자 그래프가 떨어지고 대화가 이어진다 (Scenes.tsx). 앞의 AI 장면(회색)과 나뉘게 흰 바탕 ── */}
      <PlatformDropScene
        title={<>그렇다고 <span className="cb-hl">블로그에만</span> 쌓으면,{'\n'}그 글은 병원의 것이 아닙니다</>}
        body={<>
          플랫폼 정책이 바뀌거나 계정에 문제가 생기면,<br />
          몇 년 동안 쌓은 글이 한순간에 힘을 잃습니다.<br />
          <span className="cb-hl">병원이 손쓸 수 있는 게 없습니다.</span>
        </>}
        lines={DROP_LINES}
      />
      {/* 2026-11-25: '홈페이지와 함께하면 → 홈페이지 vs 웹블로그 → 간편 견적 ②' 를 WHY WEB BLOG 위로 올렸다 — 글을 읽은 환자가 사이트 밖으로 나가지 않는다는 강점을 먼저 보여 준다 */}
      {/* ── 홈페이지와 함께하면 (상품 카드는 위쪽 가격 안내로 옮겼다) ── */}
      <WithHomepage />
      {/* ── 홈페이지 vs 웹블로그 — 둘이 무엇이 다른지 창 두 개로 ── */}
      <HomeVsBlog />
      {/* 간편 견적 ② — 웹블로그 소개(왜 · 어떻게 · 누구나 · 홈페이지 vs 웹블로그)를 다 본 뒤. ①과 맨 아래 상담 폼 사이 중간쯤이다. 앞 섹션(흰 바탕)의 아래 여백 안으로 끌어올려 한 덩어리로 보이게 한다 */}
      <div className="qq-sec">
        <QuickQuote
          place="중단"
          title={<>우리 병원은 <br className="cb-mo" />어떻게 바꿀 수 있을까요?</>}
          desc={<>이름과 번호만 남겨 주세요. <br className="cb-mo" />지금 상태를 보고 맞는 방법을 안내해 드립니다.</>}
        />
      </div>
      {/* ── 그래서, 웹블로그 — 화면을 붙잡아 두고 답 네 개를 차례로 (메인의 '왜 WEFLOW?' 와 같은 방식) ── */}
      <BlogWhy />

      {/* ── 어떻게 자리 잡나: 글만 쓰면 네이버·구글에 자리 잡고 AI 까지 읽어 가는 구조 — 히어로의 약속을 여기서 보여 준다 ── */}
      {/* 4단계 카드 자리에 그림 세 장(관리자 글 작성 → 웹블로그 글 → 검색·AI) — DemoFlow */}
      <HowItWorks gold demo />

      {/* ── 누구나 쓸 수 있다 — '글은 누가 쓰나' 걱정을 풀고, 글쓰기 데모(새 탭)로 잇는다 ── */}
      <EasyWrite />




      {/* ── 진행 과정 ── */}
      <section id="process" className="cb-sec cb-step-sec">
        <div className="cb-wrap">
          <p className="cb-chapter">PROCESS</p>
          <h2 className="cb-h2">진행은 이렇게 합니다</h2>
          <ol className="cb-steps">
            {STEPS.map(({ Icon, ...s }, i) => (
              <li key={s.title}>
                {/* 큰 번호는 오른쪽 위에 배경처럼 흐리게 깔고, 앞에는 아이콘 */}
                <b className="cb-step-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</b>
                <span className="cb-step-icon"><Icon size={22} /></span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 자주 묻는 질문 — 메인과 같은 모양 (왼쪽 제목, 오른쪽 목록, 하나씩 열림) ── */}
      <ClinicFaq />

      {/* ── 상담 신청 ── */}
      <section id="contact" className="cb-sec cb-contact">
        <div className="cb-wrap cb-contact-grid">
          <div className="cb-contact-side">
            <p className="cb-chapter">CONTACT</p>
            <h2 className="cb-h2">우리 병원에 맞는 구성부터{'\n'}받아 보세요</h2>
            <p className="cb-body">
              비용은 카테고리 수, 디자인 범위, 홈페이지 연동 방식에 따라 달라집니다.
              상담을 통해 우리 병원에 맞는 구성과 견적을 함께 안내해 드립니다.
            </p>
            {/* 상담에서 받아 가는 것 — 신청하면 무엇을 얻는지 미리 보여 준다 */}
            <ul className="cb-gets">
              {['진료과목에 맞춘 카테고리 구성안', '기존 홈페이지와 연결하는 방식', '예상 일정과 견적'].map(t => (
                <li key={t}><span><Check size={14} /></span>{t}</li>
              ))}
            </ul>
            <a href="tel:010-2971-7280" data-call-location="contact" className="cb-call">
              <Phone size={18} fill="currentColor" /> 전화 상담하기
            </a>
          </div>
          <InquiryForm />
        </div>
      </section>

      <ClinicFooter />

      {/* 오른쪽 아래 떠 있는 상담 버튼 — 첫 화면과 상담 폼에서는 숨는다 */}
      <FloatingCta />

      <style>{CLINIC_BASE_CSS + SCENE_CSS + `
        .cb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: var(--cb-accent); color: #fff; font-weight: 700; padding: 14px 24px; border-radius: 10px; border: 0; cursor: pointer; text-decoration: none; transition: transform .12s, background .15s; white-space: nowrap; }
        .cb-btn:hover { background: #1852b5; }
        .cb-btn:active { transform: scale(.97); }
        .cb-btn:disabled { opacity: .6; cursor: default; }

        /* 히어로 — 가운데 정렬, 아래로 내려가라는 선 하나 */
        /* 제목 묶음을 화면 세로 정가운데보다 6px 위에 둔다 (아래 여백 12px). 예전엔 16px 위(아래 여백 32px)였는데,
           제목이 세 줄이 되며 위로 붙어 보여 10px 내렸다. 아래 SCROLL 표시도 같은 만큼 내려 둘 사이 간격을 지킨다 */
        .cb-hero { position: relative; overflow: hidden; min-height: 100svh; display: flex; flex-direction: column; justify-content: center; text-align: center; padding: 0 0 12px; }
        .cb-hero-inner { position: relative; z-index: 1; width: 100%; }

        /* 좁은 화면 — 제목을 위에 두고, 그 아래 채팅 목록 */
        /* 좁은 화면에서는 말풍선이 없으므로 넓은 화면과 같이 제목 묶음을 세로 가운데에 둔다 */
        .cb-eyebrow { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; margin: 0 0 22px; }
        .cb-eyebrow span { display: inline-flex; align-items: center; gap: .38rem; height: 2.2rem; padding: 0 1rem; border-radius: 999px; background: #fff; border: 1px solid #d5d9df; color: var(--cb-accent); font-size: .95rem; font-weight: 700; line-height: 1; white-space: nowrap; }
        /* 칩 글씨는 금색 광택 — 칩 바탕(흰색)과 겹치지 않게 글자만 따로 감싸(b.cb-gold) 그 안에 금색을 입힌다. 테두리도 옅은 금색 */
        /* 테두리에 금색 광택이 흐른다 — 테두리에 직접 그라데이션을 줄 수 없어 안쪽 바탕(흰색, padding-box)과 테두리 바탕(금색, border-box)을 겹쳐 그린다 */
        .cb-eyebrow span { border: 1.5px solid transparent; background: linear-gradient(#fff, #fff) padding-box, linear-gradient(115deg, #a8823e 0%, #b8914e 38%, #e2c68c 50%, #b8914e 62%, #a8823e 100%) border-box; background-size: auto, 250% auto; animation: cbChipBorder 2.8s linear infinite; }
        @keyframes cbChipBorder { from { background-position: 0 0, 250% center; } to { background-position: 0 0, 0% center; } }
        @media (prefers-reduced-motion: reduce) { .cb-eyebrow span { animation: none; } }
        .cb-gold { font-weight: inherit; background: linear-gradient(115deg, #a8823e 0%, #b8914e 38%, #e2c68c 50%, #b8914e 62%, #a8823e 100%); background-size: 250% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: cbGoldSheen 2.8s linear infinite; }
        @keyframes cbGoldSheen { from { background-position: 250% center; } to { background-position: 0% center; } }
        @media (prefers-reduced-motion: reduce) { .cb-gold { animation: none; } }
        .cb-eyebrow svg { flex: none; color: #c9a262; } /* 메인 사이트 금색 — 흰 바탕에서 보이게 한 단계 짙은 값 */
        /* 휴대폰 — 칩 둘을 늘 한 줄에. 화면이 좁아지면 글자가 화면 폭에 맞춰 같이 줄어든다 (360px 폰에서 약 10px) */
        @media (max-width: 480px) { .cb-eyebrow { flex-wrap: nowrap; gap: 5px; margin-bottom: 16px; } .cb-eyebrow span { height: 2.6em; padding: 0 .7em; gap: .3em; font-size: min(.84rem, 2.85vw); } .cb-eyebrow svg { width: 1.1em; height: 1.1em; } }
        .cb-tag { font-weight: 700; font-size: clamp(1.05rem, 1.6vw, 1.3rem); letter-spacing: -0.01em; color: var(--cb-accent); margin: 0 0 22px; }
        /* 세 줄 제목 — 한 줄이 넓은 화면 양옆 말풍선(HeroWorries)에 닿지 않게, 휴대폰에서는 줄이 다시 꺾이지 않게 크기를 잡았다 */
        .cb-h1 { font-size: clamp(1.8rem, 5.6vw, 4rem); line-height: 1.22; font-weight: 800; letter-spacing: -0.04em; margin: 0 0 24px; }
        /* 휴대폰 — 화면 폭에 맞춰 더 크게. 가장 긴 줄('글 하나 올렸을 뿐인데,')이 360px 폰에서도 한 줄에 들어가는 만큼 */
        @media (max-width: 767px) { .cb-h1 { font-size: clamp(1.7rem, 8.2vw, 2.2rem); } } /* 휴대폰은 네 줄 — 가장 긴 줄('글 하나 올렸을 뿐인데,')이 360px 폰에서도 한 줄에 */
        /* 두 버튼을 같은 폭으로 — 같은 크기 두 칸 격자라, 글자가 긴 왼쪽 버튼 폭에 오른쪽이 맞춰진다 */
        .cb-hero-btns { display: inline-grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 8px; }
        .cb-hero-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 15px 28px; border-radius: 999px; border: 1.5px solid #d5d9df; background: rgba(255,255,255,.85); color: var(--cb-text); font-weight: 700; font-size: 1.05rem; text-decoration: none; transition: border-color .15s, background .15s; }
        .cb-hero-btn:hover { border-color: var(--cb-text); background: #fff; }
        .cb-hero-btn--fill { background: var(--cb-text); border-color: var(--cb-text); color: #fff; }
        .cb-hero-btn--fill:hover { background: var(--cb-accent); border-color: var(--cb-accent); }
        .cb-hero-btn svg { flex: none; }
        /* 휴대폰(기본 규칙보다 뒤에 둬야 덮어쓴다) — 위아래로 쌓지 않고 나란히. 화면 폭을 꽉 채우는 두 칸으로 두고 글자·여백을 줄여 한 줄에 들어가게 한다 */
        @media (max-width: 480px) {
          /* 두 버튼 폭을 똑같이 — 1fr 만 쓰면 글자가 긴 쪽(관리자페이지 체험하기)이 더 넓어진다. minmax(0, 1fr) 로 반씩 나누고, 긴 쪽이 들어가게 묶음 폭을 조금 넓힌다 */
          .cb-hero-btns { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); width: 100%; max-width: 356px; margin: 8px auto 0; gap: 8px; }
          .cb-hero-btn { padding: 12px 4px; font-size: min(.9rem, 3.7vw); white-space: nowrap; } /* 좁은 휴대폰에서는 글씨를 화면 폭에 맞춰 줄여 긴 쪽 글자가 버튼 밖으로 나가지 않게 */
        }
        /* 스크롤 유도 — 'SCROLL' 글자 아래로 선이 흘러내린다 */
        /* 제목이 세 줄이 되며 묶음 아래 끝이 약 40px 내려와, 붙어 보이지 않게 그만큼 더 아래에 둔다 */
        .cb-scroll { position: absolute; left: 50%; bottom: 40px; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 12px; }
        .cb-scroll em { font-style: normal; font-size: .72rem; font-weight: 700; letter-spacing: .32em; margin-right: -.32em; color: var(--cb-muted); }
        .cb-scroll i { display: block; width: 1px; height: 56px; background: linear-gradient(var(--cb-accent), transparent); animation: cb-drop 1.8s ease-in-out infinite; transform-origin: top; }
        @keyframes cb-drop { 0% { transform: scaleY(0); } 50% { transform: scaleY(1); } 100% { transform: scaleY(1); opacity: 0; } }

        /* 간편 견적 띠 (QuickQuote) — 체험판 마지막 카드(demo 의 .dm-cta)와 같은 파랑→연보라 그라데이션, 가운데 정렬.
           넓은 화면은 성함 | 연락처 | 버튼 한 줄, 휴대폰은 위아래로 쌓는다. 빠진 칸 안내는 사이트 점검 폼처럼 칸 바로 아래 빨간 한 줄 */
        .qq-sec { padding: 0 20px 96px; margin-top: -32px; }
        @media (min-width: 960px) { .qq-sec { padding-bottom: 140px; margin-top: -60px; } }
        .qq { max-width: 1080px; margin: 0 auto; padding: 40px 20px 34px; border-radius: 24px; text-align: center; color: var(--cb-text); background: linear-gradient(135deg, #dbe9ff 0%, #eaf2ff 50%, #f3f0ff 100%); border: 1px solid #d5e3fa; }
        @media (min-width: 768px) { .qq { padding: 60px 40px 52px; border-radius: 28px; } }
        .qq-text strong { display: block; font-size: clamp(1.45rem, 3vw, 2rem); font-weight: 800; letter-spacing: -0.035em; line-height: 1.35; }
        .qq-text p { margin: 10px 0 0; color: var(--cb-sub); font-size: clamp(.98rem, 1.5vw, 1.08rem); line-height: 1.7; word-break: keep-all; }
        .qq-form { margin-top: 28px; }
        .qq-row { display: grid; gap: 10px; max-width: 760px; margin: 0 auto; text-align: left; }
        /* 넓은 화면 — 성함 | 연락처 | 버튼 한 줄, 동의는 그 아래 한 줄. 휴대폰은 적힌 순서대로(성함 → 연락처 → 동의 → 버튼) 쌓여 동의가 버튼 위에 온다 */
        @media (min-width: 640px) { .qq-row { grid-template-columns: 1fr 1.3fr auto; align-items: start; } .qq-f-agree { grid-column: 1 / -1; grid-row: 2; } }
        /* 휴대폰 — 제목이 한 줄에 들어가게 글자를 화면 폭에 맞춰 줄인다 */
        @media (max-width: 767px) { .qq-text strong { font-size: min(1.45rem, 5.4vw); white-space: nowrap; } }
        .qq-row input:not([type="checkbox"]) { width: 100%; height: 54px; padding: 0 16px; border: 1px solid #d5e0f3; border-radius: 12px; background: #fff; font: inherit; font-size: 1rem; color: var(--cb-text); }
        .qq-row input:not([type="checkbox"])::placeholder { color: #9aa1ac; }
        .qq-row input:not([type="checkbox"]):focus { outline: 2px solid var(--cb-accent); outline-offset: -1px; }
        .qq-row button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 54px; padding: 0 26px; border: 0; border-radius: 12px; background: var(--cb-accent); color: #fff; font: inherit; font-weight: 700; white-space: nowrap; cursor: pointer; transition: background .15s, transform .12s; }
        .qq-row button:hover { background: #1852b5; }
        .qq-row button:active { transform: scale(.97); }
        .qq-row button:disabled { opacity: .6; cursor: default; }
        .qq-form small { display: block; margin: 6px 2px 0; color: #d64545; font-size: .85rem; font-weight: 600; text-align: left; }
        .qq-agree { display: flex; align-items: center; justify-content: center; gap: 8px; margin: 6px 0; font-size: .9rem; color: var(--cb-sub); cursor: pointer; }
        .qq-agree input { width: 18px; height: 18px; margin: 0; flex: none; accent-color: var(--cb-accent); }
        /* 휴대폰 — 동의 문구를 늘 한 줄에. 폭이 모자라면 글자가 화면 폭에 맞춰 줄어든다 */
        @media (max-width: 560px) { .qq-agree { gap: 8px; font-size: min(.9rem, 3.08vw); white-space: nowrap; } .qq-agree input { width: 15px; height: 15px; } }
        .qq-agree a { color: var(--cb-muted); text-underline-offset: 3px; }
        .qq-form .qq-agree-err { margin-top: 8px; text-align: center; }
        .qq-error { margin: 12px 0 0; color: #d64545; font-size: .88rem; font-weight: 600; }
        .qq-done { display: inline-flex; align-items: center; gap: 12px; margin: 28px 0 0; padding: 14px 22px; border-radius: 999px; background: #fff; border: 1px solid #d5e0f3; font-weight: 700; font-size: 1rem; line-height: 1.5; text-align: left; word-break: keep-all; }
        .qq-done b { font-weight: inherit; }
        @media (max-width: 767px) { .qq-done { border-radius: 20px; } }
        .qq-done span { flex: none; width: 30px; height: 30px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: var(--cb-accent); color: #fff; }

        /* 공통 섹션 여백 */
        .cb-sec { padding: 96px 0; }
        @media (min-width: 960px) { .cb-sec { padding: 140px 0; } }
        .cb-step-sec { border-top: 1px solid var(--cb-line); }

        /* 진행 방식 */
        /* 단계마다 연회색 둥근 박스 — 넓은 화면에서는 한 줄에 넷.
           폭은 바로 아래 자주 묻는 질문(내용 폭 1120px)과 같은 선에 맞춘다 (좌우 여백 20px×2 포함 1160px) */
        .cb-step-sec .cb-wrap { max-width: 1160px; }
        .cb-steps { list-style: none; padding: 0; margin: 48px 0 0; display: grid; gap: 14px; }
        @media (min-width: 640px) { .cb-steps { grid-template-columns: 1fr 1fr; } }
        /* 휴대폰 — 옆으로 넘기는 줄. 박스 폭을 화면의 76%로 둬서 다음 박스가 1/3쯤 보이게 하고(넘길 수 있다는 신호),
           스크롤 막대는 숨긴다. 화면 양끝까지 붙여 넘기고, 멈출 때는 박스 왼쪽이 본문 여백(20px)에 맞는다 */
        @media (max-width: 639px) {
          .cb-steps { grid-auto-flow: column; grid-auto-columns: 76%; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding: 0 20px; margin-left: -20px; margin-right: -20px; padding: 0 20px; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
          .cb-steps::-webkit-scrollbar { display: none; }
          .cb-steps li { scroll-snap-align: start; }
        }
        @media (min-width: 1024px) { .cb-steps { grid-template-columns: repeat(4, 1fr); gap: 22px; } }
        .cb-steps li { position: relative; overflow: hidden; background: var(--cb-soft); border-radius: 24px; padding: 28px 26px 30px; display: flex; flex-direction: column; }
        @media (min-width: 1024px) { .cb-steps li { min-height: 200px; padding: 32px 32px 34px; } }
        .cb-step-no { position: absolute; top: 10px; right: 20px; font-size: 4.6rem; font-weight: 900; line-height: 1; letter-spacing: -0.04em; color: #e4e9f0; pointer-events: none; }
        .cb-step-icon { position: relative; display: inline-flex; width: 48px; height: 48px; align-items: center; justify-content: center; border-radius: 14px; background: #fff; color: var(--cb-accent); box-shadow: 0 6px 18px rgba(17,20,24,.06); }
        .cb-steps h3 { position: relative; margin: 22px 0 10px; font-size: 1.3rem; font-weight: 800; letter-spacing: -0.02em; }
        .cb-steps p { position: relative; white-space: pre-line; margin: 0; color: var(--cb-sub); font-size: .98rem; line-height: 1.7; }


        /* 상담 */
        /* 왼쪽 위에서 번지는 옅은 파란 빛 — 흰 바탕만 이어지던 끝부분에 마무리 느낌을 준다 */
        .cb-contact { background: radial-gradient(55% 60% at 0% 0%, #e8f1ff 0%, rgba(232,241,255,0) 70%), radial-gradient(40% 50% at 100% 100%, #eef5ff 0%, rgba(238,245,255,0) 70%), #fff; }
        .cb-contact-grid { display: grid; gap: 40px; }
        /* PC — 신청서(오른쪽)가 길어 왼쪽 안내 글이 가운데 떠 있으면 아래가 휑하다.
           왼쪽 글을 위쪽에서 시작시키고, 스크롤을 내리면 상단 띠 아래(110px)에 붙어 신청서 끝까지 따라오게 한다 */
        @media (min-width: 960px) {
          .cb-contact-grid { grid-template-columns: 1fr 1.2fr; gap: 64px; align-items: start; }
          .cb-contact-side { position: sticky; top: 110px; }
        }
        .cb-gets { list-style: none; padding: 0; margin: 32px 0 0; display: grid; gap: 12px; }
        .cb-gets li { display: flex; align-items: center; gap: 12px; font-weight: 700; font-size: 1.02rem; }
        .cb-gets span { flex: none; width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: var(--cb-accent); color: #fff; }
        /* 전화 상담 — 흰 바탕 테두리 버튼, 수화기는 플로팅 전화 버튼과 같은 초록 */
        .cb-call { display: inline-flex; align-items: center; gap: 8px; margin-top: 36px; padding: 14px 22px; border-radius: 999px; background: #fff; border: 1.5px solid #d5d9df; color: #111418; font-weight: 700; text-decoration: none; transition: transform .15s, border-color .15s, box-shadow .15s; }
        .cb-call svg { color: #16a34a; }
        .cb-call:hover { transform: translateY(-1px); border-color: #111418; box-shadow: 0 8px 20px rgba(17,20,24,.08); }

        /* 신청서 — 흰 카드에 그림자, 입력칸은 연회색으로 채워 두고 누르면 흰 바탕 + 파란 테두리 */
        .cb-form { background: #fff; color: var(--cb-text); border: 1px solid var(--cb-line); border-radius: 24px; box-shadow: 0 24px 60px rgba(17,20,24,.08); padding: 26px 20px; display: grid; gap: 16px; position: relative; }
        #contact-form { scroll-margin-top: 24px; }
        /* 문의 유형 칩 — 고르면 파란 테두리, 상품 카드에서 넘어오면 미리 골라져 있다 */
        .cb-field-label { display: block; font-weight: 700; font-size: .9rem; margin-bottom: 8px; }
        .cb-plan-chips { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } /* 네 가지라 2×2 */
        .cb-plan-chip { padding: 12px 8px; border-radius: 12px; border: 1.5px solid transparent; background: var(--cb-soft); color: var(--cb-sub); font: inherit; font-size: .92rem; font-weight: 700; cursor: pointer; transition: background .15s, color .15s, border-color .15s; word-break: keep-all; }
        .cb-plan-chip:hover { border-color: #d5d9df; }
        .cb-plan-chip.is-on { background: #fff; color: var(--cb-accent); border-color: var(--cb-accent); } /* 고르면 흰 바탕에 파란 테두리·글자 */
        /* 유입 경로 — 체크박스 2×2 (네이버 · 인스타/페이스북 / 지인 추천 · 기타 + 밑줄 입력칸).
           .cb-field label·input 기본(블록·폭 100%·연회색 바탕·포커스 테두리)이 붙지 않게 덮어쓴다 */
        .cb-src { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 8px; align-items: center; }
        .cb-field .cb-src-chip { display: inline-flex; align-items: center; gap: 8px; margin: 0; font-size: .95rem; font-weight: 600; color: var(--cb-text); white-space: nowrap; cursor: pointer; }
        .cb-field .cb-src-cb { flex: none; width: 18px; height: 18px; margin: 0; padding: 0; border: 0; background: none; accent-color: var(--cb-accent); cursor: pointer; }
        .cb-src-etc-cell { display: flex; align-items: center; gap: 10px; min-width: 0; }
        .cb-field .cb-src-line { flex: 0 1 143px; min-width: 0; width: auto; padding: 4.7px 2px 3.3px; border: 0; border-bottom: 1.5px solid #d5d9df; border-radius: 0; background-color: transparent; font-size: .95rem; }
        .cb-field .cb-src-line:focus { outline: none; background-color: transparent; border-bottom-color: var(--cb-accent); }

        .cb-form-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--cb-line); }
        .cb-form-head strong { font-size: 1.25rem; letter-spacing: -0.02em; }
        .cb-form-head span { font-size: .82rem; color: var(--cb-muted); }
        .cb-form-head i { color: #e05252; font-style: normal; }
        @media (min-width: 768px) { .cb-form { padding: 36px; grid-template-columns: 1fr 1fr; } .cb-full { grid-column: 1 / -1; } }
        .cb-field label { display: block; font-weight: 700; font-size: .9rem; margin-bottom: 6px; }
        .cb-field label i { color: #e05252; font-style: normal; margin-left: 2px; }
        .cb-optional { font-weight: 500; color: var(--cb-muted); }
        .cb-field input, .cb-field select, .cb-field textarea { width: 100%; border: 1px solid transparent; border-radius: 12px; padding: 13px 15px; font: inherit; font-size: 1rem; color: var(--cb-text); background-color: var(--cb-soft); transition: background-color .15s; }
        /* 바탕은 background-color 로만 바꾼다 — background 로 통째로 바꾸면 드롭다운 꺾쇠 그림의 위치가 초기화돼 날아다닌다 */
        .cb-field input:focus, .cb-field select:focus, .cb-field textarea:focus { background-color: #fff; }
        .cb-field input:focus, .cb-field select:focus, .cb-field textarea:focus { outline: 2px solid var(--cb-accent); outline-offset: -1px; border-color: transparent; }
        .cb-field textarea { min-height: 96px; resize: vertical; }
        /* 드롭다운(지출 예산) — 브라우저 기본 화살표를 지우고 얇은 꺾쇠를 오른쪽에 그린다.
           아직 고르지 않았을 때(:invalid)는 안내 글자처럼 흐리게 */
        .cb-field select { appearance: none; -webkit-appearance: none; cursor: pointer; padding-right: 44px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%238a919c' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 16px center; background-size: 12px 8px; }
        .cb-field select:hover { background-color: #eef0f3; }
        .cb-field select:focus { background-color: #fff; }
        .cb-field select:invalid { color: #9aa1ac; }
        .cb-field select option { color: var(--cb-text); }
        .cb-agree { display: flex; gap: 8px; align-items: center; font-size: .88rem; color: var(--cb-sub); line-height: 1.55; } /* 체크박스를 글자 줄 세로 가운데에 */
        .cb-agree i { color: #e05252; font-style: normal; margin-left: 2px; }
        .cb-agree:has(.cb-agree-view) { align-items: flex-start; } /* 두 줄이 되면 체크박스를 첫 줄에 맞춘다 */
        .cb-agree:has(.cb-agree-view) input { margin-top: 2px; }
        .cb-agree-view { color: var(--cb-muted); text-decoration: underline; text-underline-offset: 3px; }
        .cb-agree-view:hover { color: var(--cb-sub); }
        .cb-agree input { margin: 0; width: 18px; height: 18px; accent-color: var(--cb-accent); flex-shrink: 0; }
        .cb-error { color: #c53030; font-size: .9rem; margin: 0; }
        /* 칸별 안내 — 빠진 필수 칸은 빨간 테두리, 그 아래 빨간 한 줄 */
        .cb-field-err { margin: 6px 2px 0; color: #d64545; font-size: .85rem; font-weight: 600; }
        .cb-field.is-err input { border-color: #e05252; background-color: #fff; }
        .cb-agree.is-err { color: #d64545; }
        .cb-form .cb-btn { width: 100%; padding: 16px; font-size: 1.05rem; }
        /* 신청 완료 — 체크가 그려지고, 다음에 무슨 일이 일어나는지 세 단계로 보여 준다 */
        .cb-done { position: relative; overflow: hidden; background: #fff; color: var(--cb-text); border: 1px solid var(--cb-line); box-shadow: 0 24px 60px rgba(17,20,24,.08); border-radius: 24px; padding: 52px 28px 40px; text-align: center; }
        .cb-done::before { content: ''; position: absolute; left: 50%; top: -120px; width: 420px; height: 260px; transform: translateX(-50%); background: radial-gradient(closest-side, rgba(31,99,214,.14), rgba(31,99,214,0)); pointer-events: none; }
        .cb-done-check { position: relative; width: 76px; height: 76px; margin: 0 auto; }
        .cb-done-check svg { width: 100%; height: 100%; }
        .cb-done-check circle { fill: #1f63d6; transform-origin: center; animation: cbDonePop .5s cubic-bezier(.34,1.56,.64,1) both; }
        .cb-done-check path { fill: none; stroke: #fff; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 40; stroke-dashoffset: 40; animation: cbDoneDraw .45s ease-out .35s forwards; }
        .cb-done-check::after { content: ''; position: absolute; inset: 0; border-radius: 50%; animation: cbDoneRing 1.1s ease-out .2s both; }
        @keyframes cbDonePop { from { transform: scale(.4); opacity: 0; } to { transform: none; opacity: 1; } }
        @keyframes cbDoneDraw { to { stroke-dashoffset: 0; } }
        @keyframes cbDoneRing { from { box-shadow: 0 0 0 0 rgba(31,99,214,.35); } to { box-shadow: 0 0 0 22px rgba(31,99,214,0); } }
        .cb-done h3 { position: relative; margin: 24px 0 10px; font-size: 1.5rem; font-weight: 800; letter-spacing: -0.03em; }
        .cb-done > p { position: relative; color: #3a414c; font-weight: 500; margin: 0; line-height: 1.7; }
        .cb-done-steps { position: relative; list-style: none; padding: 0; margin: 32px auto 0; max-width: 420px; display: grid; grid-template-columns: repeat(3, 1fr); }
        .cb-done-steps::before { content: ''; position: absolute; top: 15px; left: 16.6%; right: 16.6%; height: 2px; background: linear-gradient(90deg, #1f63d6 0 50%, #e3e7ed 50% 100%); }
        .cb-done-steps li { position: relative; display: grid; justify-items: center; gap: 8px; font-size: .85rem; font-weight: 700; color: var(--cb-muted); }
        .cb-done-steps b { width: 32px; height: 32px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: #fff; border: 2px solid #e3e7ed; color: var(--cb-muted); font-size: .85rem; }
        .cb-done-steps li.is-done { color: var(--cb-text); }
        .cb-done-steps li.is-done b { background: #1f63d6; border-color: #1f63d6; color: #fff; }
        .cb-done-steps li.is-now { color: #1f63d6; }
        /* 진행 단계와 선으로 나누고 넉넉히 띄운다. '.cb-done > p' 의 margin: 0 보다 세게 걸리도록 .cb-done 을 붙였다 */
        .cb-done .cb-done-more { max-width: 420px; margin: 24px auto 12px; padding-top: 24px; border-top: 1px solid var(--cb-line); font-size: .9rem; font-weight: 600; color: var(--cb-muted); }
        /* 버튼 두 개 — 휴대폰에서도 가로 두 칸, 같은 폭 */
        .cb-done-links { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; max-width: 420px; margin: 0 auto; }
        .cb-done-link { display: inline-flex; align-items: center; justify-content: center; gap: 4px; padding: 13px 10px; border-radius: 999px; border: 1.5px solid #d5d9df; font-size: .92rem; font-weight: 700; color: var(--cb-text); text-decoration: none; white-space: nowrap; transition: border-color .15s, color .15s; }
        @media (max-width: 420px) { .cb-done-links { gap: 8px; } .cb-done-link { padding: 12px 6px; font-size: .84rem; gap: 2px; } .cb-done-link svg { width: 14px; height: 14px; } }
        .cb-done-link:hover { border-color: #1f63d6; color: #1f63d6; }
        .cb-done-steps li.is-now b { border-color: #1f63d6; color: #1f63d6; animation: cbDoneNow 1.6s ease-in-out infinite; }
        @keyframes cbDoneNow { 0%, 100% { box-shadow: 0 0 0 0 rgba(31,99,214,.25); } 50% { box-shadow: 0 0 0 6px rgba(31,99,214,0); } }
        @media (prefers-reduced-motion: reduce) { .cb-done-check circle, .cb-done-check::after, .cb-done-steps li.is-now b { animation: none; } .cb-done-check path { animation: none; stroke-dashoffset: 0; } }

        /* 움직임을 줄여 달라고 설정한 방문자에게는 처음부터 다 보여 준다 */
        @media (prefers-reduced-motion: reduce) {
          .cb-scroll i { animation: none; }
        }
      `}</style>
    </div>
  )
}
