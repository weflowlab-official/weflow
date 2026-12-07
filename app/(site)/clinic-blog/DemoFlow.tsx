import { ArrowRight, ArrowDown, ScanSearch, Sparkles } from 'lucide-react'
import InView from './InView'

/**
 * HOW IT WORKS 의 그림 세 장 — 글 작성(관리자) → 검색에 맞춘 웹블로그 글 → 검색·AI 답변의 출처.
 * 병의원 페이지에서 HOW IT WORKS 의 4단계 카드 자리에 들어간다 (HowItWorks 의 demo 옵션).
 * 실제 화면이 아니라 HTML 로 그린 예시라 병원 이름은 '○○안과', 주소는 '우리병원.com' 으로 가린다.
 * 2026-12-07 히어로 아래 섹션용으로 만들었다가 그 자리는 모두의안과 실제 화면(BuildFlow)으로 바꾸고, 그림은 여기로 옮겼다.
 * 클래스 앞머리는 dm- — 같은 페이지의 BuildFlow(bf-)와 스타일이 섞이지 않게.
 * 문구 기준: 순위·노출을 약속하지 않는다 ("노출 기회", "출처로 쓰일 수 있습니다").
 * 넓은 화면: 카드 셋 · 화살표 둘을 한 격자에(subgrid 로 제목/창/설명 줄 맞춤). 좁은 화면: 옆으로 넘기는 슬라이드.
 */

const TITLE = '백내장 수술 후 일주일, 이것만 지켜 주세요'

export default function DemoFlow() {
  return (
    <InView className="dm-flow">
      {/* ① 관리자페이지 — 데모 화면을 본뜬 그림 */}
      <div className="dm-step" style={{ '--i': 0 } as React.CSSProperties}>
        <p className="dm-label"><b>1</b>관리자페이지에서 글 작성</p>
        <div className="dm-win" aria-hidden="true">
          <div className="dm-bar"><i /><i /><i /><em>관리자페이지</em></div>
          <div className="dm-admin">
            <span className="dm-field-label">제목</span>
            <span className="dm-input">{TITLE}</span>
            <span className="dm-field-label">진료과목</span>
            <span className="dm-chips"><span className="is-on">백내장</span><span>노안</span><span>녹내장</span></span>
            <span className="dm-field-label">본문</span>
            <span className="dm-lines"><i /><i /><i /><i /></span>
            <span className="dm-field-label">핵심 요약</span>
            <span className="dm-input dm-input--sm">수술 후 일주일은 눈을 비비지 말고…</span>
            <span className="dm-field-label">자주 묻는 질문</span>
            <span className="dm-input dm-input--sm">Q. 세안은 언제부터 해도 되나요?</span>
            <span className="dm-publish">발행하기</span>
          </div>
        </div>
        <p className="dm-cap">제목·본문·요약·자주 묻는 질문 칸을 채웁니다.</p>
      </div>

      <span className="dm-arrow" aria-hidden="true"><ArrowRight className="dm-arrow-pc" size={22} /><ArrowDown className="dm-arrow-mo" size={22} /></span>

      {/* ② 완성된 웹블로그 글 */}
      <div className="dm-step" style={{ '--i': 1 } as React.CSSProperties}>
        <p className="dm-label"><b>2</b>검색에 맞춘 웹블로그 글로 완성</p>
        <div className="dm-win" aria-hidden="true">
          <div className="dm-bar"><i /><i /><i /><em>우리병원.com/blog</em></div>
          <div className="dm-post">
            <span className="dm-cat">백내장</span>
            <span className="dm-post-title">{TITLE}</span>
            <span className="dm-meta">○○안과 원장 · 2026.12.07</span>
            <span className="dm-box"><b>핵심 요약</b><span>수술 후 일주일은 눈을 비비지 말고, 안약을 정해진 시간에 넣어 주세요.</span></span>
            <span className="dm-box dm-box--line"><b>목차</b><span>1. 첫날 · 2. 안약 · 3. 세안과 외출</span></span>
            <span className="dm-box dm-box--line dm-box--faq"><b>자주 묻는 질문</b><span className="dm-qa">Q. 세안은 언제부터 해도 되나요?<br />A. 보통 일주일 뒤부터 가능합니다.</span><span className="dm-qa">Q. 수술 후 운전은 언제부터 할 수 있나요?<br />A. 다음 진료 때 시력을 확인한 뒤 안내해 드립니다.</span></span>
          </div>
        </div>
        <p className="dm-cap">쓴 내용이 요약·목차·FAQ 자리에 맞춰 정리되고,<br className="cb-pc" /> 검색엔진이 읽는 정보도 함께 만들어집니다.</p>
      </div>

      <span className="dm-arrow" aria-hidden="true"><ArrowRight className="dm-arrow-pc" size={22} /><ArrowDown className="dm-arrow-mo" size={22} /></span>

      {/* ③ 검색·AI — 우리 병원 글이 결과와 AI 답변의 출처로 */}
      <div className="dm-step" style={{ '--i': 2 } as React.CSSProperties}>
        <p className="dm-label"><b>3</b>검색·AI 답변에 노출 기회</p>
        <div className="dm-win" aria-hidden="true">
          <div className="dm-bar"><i /><i /><i /><em>검색 결과</em></div>
          <div className="dm-search">
            <span className="dm-q">백내장 수술 후 주의사항<ScanSearch size={15} /></span>
            <span className="dm-ai"><b><Sparkles size={14} /> AI 답변</b>수술 후 일주일은 눈을 비비지 않고 안약을 정해진 시간에 넣는 것이 중요합니다.<span className="dm-src">출처 · ○○안과 웹블로그</span></span>
            <span className="dm-result is-ours"><small>우리병원.com › blog</small><b>{TITLE}</b></span>
            <span className="dm-faq"><b>함께 찾는 질문</b>
              <span>세안은 언제부터 해도 되나요?<small>○○안과 웹블로그</small></span>
              <span>수술 후 운전은 언제부터?<small>○○안과 웹블로그</small></span>
            </span>
            <span className="dm-result"><small>다른 사이트</small><b>백내장 수술 후 생활 안내</b></span>
          </div>
        </div>
        <p className="dm-cap">검색 결과와 AI 답변의 출처로 쓰일 수 있습니다.</p>
      </div>

      <style>{`
        /* 좁은 화면 — 옆으로 넘겨 보는 슬라이드 (다음 장이 살짝 보인다). 카드 사이에 → 화살표 */
        .dm-flow { display: flex; align-items: stretch; gap: 6px; margin: 40px -20px 0; padding: 0 20px 8px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding: 0 20px; text-align: left; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
        .dm-flow::-webkit-scrollbar { display: none; }
        .dm-step { width: 100%; display: flex; flex-direction: column; opacity: 0; transform: translateY(18px); transition: opacity .5s ease, transform .5s ease; transition-delay: calc(var(--i) * .18s); }
        .dm-flow.is-in .dm-step { opacity: 1; transform: none; }
        .dm-arrow { flex: none; width: 22px; display: flex; align-items: center; justify-content: center; color: var(--cb-accent); }
        .dm-arrow-mo { display: none; }
        @media (max-width: 959px) {
          .dm-flow .dm-step { flex: 0 0 calc(100% - 44px); max-width: 420px; scroll-snap-align: start; }
          .dm-flow .dm-cap { min-height: 3.2em; }
        }
        /* 넓은 화면 — 카드 셋 · 화살표 둘을 한 격자에. 카드마다 '제목 / 창 / 설명'을 같은 줄(subgrid)에 맞춰 폭·창 높이가 늘 같다 */
        @media (min-width: 960px) {
          .dm-flow { display: grid; grid-template-columns: minmax(0, 1fr) 44px minmax(0, 1fr) 44px minmax(0, 1fr); grid-template-rows: auto 1fr auto; gap: 0; margin: 64px auto 0; padding: 0; overflow: visible; }
          .dm-flow .dm-step { display: grid; grid-row: 1 / span 3; grid-template-rows: subgrid; min-width: 0; }
          .dm-flow .dm-arrow { grid-row: 2; width: 44px; }
        }
        .dm-label { display: flex; align-items: center; gap: 10px; margin: 0 0 12px; font-size: 1.08rem; font-weight: 800; letter-spacing: -0.02em; color: var(--cb-text); }
        .dm-label b { flex: none; width: 26px; height: 26px; border-radius: 50%; background: var(--cb-accent); color: #fff; font-size: .82rem; display: inline-flex; align-items: center; justify-content: center; }
        .dm-cap { margin: 12px 2px 0; font-size: .93rem; line-height: 1.6; color: var(--cb-sub); text-align: center; }

        /* 브라우저 창 — 세 장 모두 같은 틀, 맥 창처럼 빨강·노랑·초록 */
        .dm-win { flex: 1; display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--cb-line); border-radius: 14px; background: #fff; box-shadow: 0 18px 44px rgba(17,20,24,.07); }
        .dm-bar { display: flex; align-items: center; gap: 6px; padding: 10px 12px; border-bottom: 1px solid var(--cb-line); background: #fafbfc; }
        .dm-bar i { width: 9px; height: 9px; border-radius: 50%; background: #ff5f57; }
        .dm-bar i:nth-child(2) { background: #febc2e; }
        .dm-bar i:nth-child(3) { background: #28c840; }
        .dm-bar em { margin-left: 8px; font-style: normal; font-size: .72rem; color: var(--cb-muted); }
        .dm-admin, .dm-post, .dm-search { flex: 1; display: flex; flex-direction: column; gap: 6px; padding: 16px; font-size: .8rem; color: var(--cb-text); }

        /* ① 관리자 */
        .dm-field-label { margin-top: 4px; font-size: .7rem; font-weight: 700; color: var(--cb-muted); }
        .dm-input { padding: 8px 10px; border: 1px solid var(--cb-line); border-radius: 8px; font-weight: 600; color: var(--cb-text); line-height: 1.4; }
        .dm-input--sm { font-weight: 500; color: var(--cb-sub); }
        .dm-chips { display: flex; gap: 6px; }
        .dm-chips span { padding: 3px 10px; border-radius: 999px; border: 1px solid var(--cb-line); font-size: .72rem; color: var(--cb-sub); }
        .dm-chips .is-on { border-color: var(--cb-accent); background: #e8f0fc; color: var(--cb-accent); font-weight: 700; }
        .dm-lines { display: grid; gap: 6px; padding: 10px; border: 1px solid var(--cb-line); border-radius: 8px; }
        .dm-lines i { height: 6px; border-radius: 3px; background: #eceef2; }
        .dm-lines i:nth-child(2) { width: 88%; } .dm-lines i:nth-child(4) { width: 62%; }
        .dm-publish { align-self: flex-end; margin-top: 6px; padding: 7px 16px; border-radius: 8px; background: var(--cb-accent); color: #fff; font-weight: 700; font-size: .75rem; }

        /* ② 완성된 글 */
        .dm-cat { align-self: flex-start; padding: 2px 10px; border-radius: 999px; background: #e8f0fc; color: var(--cb-accent); font-size: .7rem; font-weight: 700; }
        .dm-post-title { font-size: 1rem; font-weight: 800; line-height: 1.4; letter-spacing: -0.02em; color: var(--cb-text); }
        .dm-meta { font-size: .7rem; color: var(--cb-muted); }
        .dm-box { position: relative; display: block; margin-top: 4px; padding: 10px 12px; border-radius: 10px; background: #f3f7fd; color: var(--cb-sub); line-height: 1.5; }
        .dm-box--line { background: #fff; border: 1px solid var(--cb-line); }
        .dm-box b { display: block; margin-bottom: 2px; font-size: .74rem; color: var(--cb-text); }
        /* 창 높이가 같아지면 남는 세로 공간을 ② 상자 셋 · ③ AI 답변·함께 찾는 질문이 나눠 갖는다 — 마지막 줄이 같은 선에서 끝나게 */
        .dm-post .dm-box, .dm-search .dm-ai, .dm-search .dm-faq { flex: 1 1 auto; display: flex; flex-direction: column; justify-content: center; }
        .dm-search .dm-ai .dm-src { align-self: flex-start; }
        /* 자주 묻는 질문 두 칸 — 선으로 나누고 세로 높이를 똑같이, Q·A 는 위아래 가운데 */
        .dm-qa { flex: 1 1 0; display: flex; flex-direction: column; justify-content: center; padding: 10px 0; }
        .dm-qa + .dm-qa { border-top: 1px solid var(--cb-line); }
        .dm-post .dm-box--faq { padding-bottom: 0; }

        /* ③ 검색 · AI */
        .dm-q { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; border: 2px solid var(--cb-accent); border-radius: 999px; font-weight: 600; color: var(--cb-text); }
        .dm-q svg { color: var(--cb-accent); }
        .dm-ai { margin-top: 4px; padding: 12px; border-radius: 10px; background: linear-gradient(135deg, #eef3fd, #f6f2fe); color: var(--cb-sub); line-height: 1.55; }
        .dm-ai b { display: flex; align-items: center; gap: 4px; margin-bottom: 4px; font-size: .74rem; color: #5b4bd6; }
        .dm-src { display: inline-block; margin-top: 8px; padding: 3px 10px; border-radius: 999px; background: #fff; border: 1px solid var(--cb-accent); color: var(--cb-accent); font-size: .7rem; font-weight: 700; }
        .dm-result { display: block; padding: 8px 2px; border-bottom: 1px solid var(--cb-line); }
        .dm-result small { display: block; font-size: .68rem; color: var(--cb-muted); }
        .dm-result b { font-weight: 700; color: #3a4250; }
        .dm-result.is-ours { margin-top: 2px; padding: 8px 10px; border: 0; border-radius: 10px; background: #e8f0fc; }
        .dm-result.is-ours b { color: var(--cb-accent); }
        .dm-faq { padding: 10px 12px 0; border: 1px solid var(--cb-line); border-radius: 10px; color: var(--cb-sub); line-height: 1.5; }
        .dm-faq > b { display: block; margin-bottom: 6px; font-size: .74rem; color: var(--cb-text); }
        .dm-faq > span { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 0; border-top: 1px solid var(--cb-line); }
        .dm-faq small { flex: none; font-size: .66rem; font-weight: 700; color: var(--cb-accent); }
        /* 바로 아래 SEO·AEO·GEO 카드와의 간격 — HOW IT WORKS 기본값(48·64px)에 슬라이드 아래 여백·설명 두 줄 칸이 더해져 휴대폰에서 너무 벌어졌다 */
        .dm-flow + .chw-opt { margin-top: 20px; }
        @media (min-width: 768px) { .dm-flow + .chw-opt { margin-top: 48px; } }
        @media (prefers-reduced-motion: reduce) { .dm-step { opacity: 1; transform: none; transition: none; } }
      `}</style>
    </InView>
  )
}
