import { ArrowUpRight, PenLine, Check, ClipboardCheck } from 'lucide-react'
import InView from './InView'

/**
 * 웹블로그가 뭐예요? — 히어로 바로 아래. 광고로 처음 온 분은 '웹블로그'가 뭔지 모른다 — 실제 병원 웹블로그 화면 세 장으로 바로 보여 준다.
 * 모두의안과 웹블로그(modooeyeblog.kr)의 실제 화면(사용자 허락, 2026-12-07). PC: ① 큰 사진 한 줄, 그 아래 ②③ 두 장 나란히 — 모두 사진 위 · 글 아래(가운데).
 * 사진을 누르면 그 화면의 실제 주소가 새 탭으로 열린다 (주소줄에 쓴 주소와 같은 곳). PC 에서만 /guide 사진처럼 가끔 살짝 흔들린다 (떠다니는 효과는 뺐다).
 * 사진: PC 는 ① eyeclinic-01(제작 사례와 같은 파일) · ②③ public/images/clinic-blog/whatis/pc-*.webp, 휴대폰은 whatis/mo-*.webp (사용자 캡처 2026-12-07, 아래 전화·톡톡 바는 잘라 냄).
 * 글쓰기 화면은 아래 '관리자페이지 체험' 버튼(데모, 새 탭)으로 직접 써 보게 한다.
 * 마케팅사 피드백(2026-12-07): "웹블로그라는 새로운 제안에 대한 어필이 부족 — 상단에 직접 써 볼 수 있는 지면이 있으면 좋겠다".
 * 문구 기준: 순위·노출을 약속하지 않는다 ("출처로 쓰일 수 있습니다").
 * 아래 HOW IT WORKS 의 4단계 카드 자리에는 글 작성 → 웹블로그 글 → 검색·AI 그림 세 장(DemoFlow)이 들어간다.
 */

const SITE = 'https://modooeyeblog.kr'

const ROWS = [
  {
    path: '/',
    pc: '/images/cases/webblog/eyeclinic-01.webp', w: 1400, h: 692,
    mo: '/images/clinic-blog/whatis/mo-1.webp', moH: 1349,
    alt: '포트폴리오 메인 화면: 증상·질환명 검색창과 인기 검색어',
    // 모두의안과는 홈페이지(modooeye.kr)와 웹블로그(modooeyeblog.kr) 주소가 따로다 — '홈페이지 주소 안'이라고 쓰지 않는다
    title: '병원이 직접 운영하는 전용 블로그',
    text: '웹블로그는 병원 이름으로 운영하는 전용 블로그입니다.\n병원 홈페이지와 연결되고, 환자는 증상이나 질환명으로 바로 찾아봅니다.',
  },
  {
    path: '/posts',
    pc: '/images/clinic-blog/whatis/pc-2.webp', w: 1600, h: 784,
    mo: '/images/clinic-blog/whatis/mo-2.webp', moH: 1535,
    alt: '포트폴리오 글 목록 화면: 진료과목 탭과 글 카드',
    title: '진료과목별로 쌓이는 의료진의 글',
    text: '원장님이 쓴 글이 진료과목별로 정리됩니다.\n블로그처럼 쓰지만, 글은 포털이 아닌 병원의 웹블로그에 남습니다.',
  },
  {
    path: '/cataract/daejeon-cataract-diabetes-checkpoints',
    pc: '/images/clinic-blog/whatis/pc-3.webp', w: 1600, h: 793,
    mo: '/images/clinic-blog/whatis/mo-3.webp', moH: 1538,
    alt: '포트폴리오 글 화면: 제목, 글쓴이, 핵심 요약',
    title: '검색엔진과 AI가 읽기 좋은 글',
    text: '글마다 핵심 요약과 목차가 붙습니다.\n검색 결과와 AI 답변의 출처로 쓰일 수 있습니다.',
  },
]

export default function BuildFlow() {
  return (
    <section className="bf" aria-labelledby="bf-title">
      <div className="cb-wrap bf-wrap">
        <p className="cb-chapter">WHAT IS WEB BLOG</p>
        <h2 id="bf-title" className="cb-h2"><span className="cb-hl">웹블로그</span>가 뭐예요?</h2>
        <p className="cb-body">
          WEFLOW가 만든 <b className="bf-gold">실제 웹블로그</b>입니다. <br className="cb-mo" /><b className="bf-gold">홈페이지</b>와 함께 만들 때 <b className="bf-gold">가장 큰 효과</b>를 냅니다.
        </p>

        <div className="bf-rows">
          {ROWS.map((r, i) => (
            <InView key={r.path} className={`bf-row${i === 0 ? ' bf-row--wide' : ''}`}>
              {/* 사진 — 누르면 같은 주소의 실제 화면이 새 탭으로 */}
              <a href={SITE + r.path} target="_blank" rel="noopener noreferrer" className="bf-win" style={{ '--d': `${i * 1.2}s` } as React.CSSProperties} aria-label={`포트폴리오 실제 화면 열기 (새 탭) — ${r.title}`}>
                <span className="bf-bar" aria-hidden="true"><i /><i /><i /><em>eyeclinic.kr{r.path === '/' ? '' : r.path}</em></span>
                <span className="bf-shot">
                  {/* 넓은 화면은 PC 화면 캡처, 좁은 화면(959px 이하)은 휴대폰 화면 캡처 — 같은 페이지를 기기에 맞는 모습으로 */}
                  <picture>
                    <source media="(max-width: 959px)" srcSet={r.mo} width={780} height={r.moH} />
                    <img src={r.pc} alt={r.alt} width={r.w} height={r.h} loading="lazy" decoding="async" />
                  </picture>
                  <span className="bf-badge">실제 웹블로그 <ArrowUpRight size={14} /></span>
                </span>
              </a>
              <div className="bf-text">
                <span className="bf-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            </InView>
          ))}
        </div>

        <p className="bf-note">검색 순위와 AI 인용 여부는 각 검색엔진·AI 서비스가 정합니다.</p>

        {/* 직접 해 보기 — 글 쓰는 화면은 데모로 써 보게 한다 */}
        <div className="bf-try">
          <p className="bf-try-text"><Check size={18} strokeWidth={3} aria-hidden="true" /> 글 쓰는 화면은 직접 체험해 보실 수 있습니다</p>
          <div className="bf-btns">
            <a href="/clinic-blog/demo" target="_blank" rel="noopener noreferrer" className="bf-btn bf-btn--fill">
              <PenLine size={18} /> 관리자페이지 체험
            </a>
            <a href="#contact-form" className="bf-btn">
              <ClipboardCheck size={18} /> 맞춤 견적 받기
            </a>
          </div>
        </div>
      </div>

      <style>{`
        /* 히어로(흰색)와 제작 사례(흰색) 사이 — 연한 회색으로 나눈다 */
        .bf { padding: 88px 0 96px; text-align: center; background: var(--cb-soft); }
        @media (min-width: 960px) { .bf { padding: 120px 0 130px; } }
        .bf-wrap { max-width: 1160px; }
        /* '홈페이지' · '가장 큰 효과' 금색 광택 — 위 '어떻게 작동하나요' 제목의 금색(.chw-gold)과 같은 색·움직임 */
        .bf-gold { font-weight: 800; background: linear-gradient(115deg, #a8823e 0%, #b8914e 38%, #e2c68c 50%, #b8914e 62%, #a8823e 100%); background-size: 250% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: bfGoldSheen 2.8s linear infinite; }
        @keyframes bfGoldSheen { from { background-position: 250% center; } to { background-position: 0% center; } }
        @media (prefers-reduced-motion: reduce) { .bf-gold { animation: none; } }
        /* 제목의 '웹블로그' 밑줄 강조 — 기본 .cb-hl 굵기(700) 대신 제목 굵기 그대로 */
        .bf .cb-h2 .cb-hl { font-weight: inherit; }

        /* 세 장 모두 사진 위 · 글 아래. 휴대폰은 한 줄에 한 장, PC 는 ① 한 줄 통째로 + ②③ 두 장 나란히 */
        .bf-rows { display: grid; gap: 56px; margin: 48px auto 0; }
        @media (min-width: 960px) { .bf-rows { grid-template-columns: 1fr 1fr; column-gap: 40px; row-gap: 72px; margin-top: 72px; } }
        .bf-row { display: grid; gap: 22px; align-items: center; text-align: left; opacity: 0; transform: translateY(22px); transition: opacity .6s ease, transform .6s ease; }
        .bf-row.is-in { opacity: 1; transform: none; }
        @media (min-width: 960px) {
          .bf-row { align-content: start; gap: 28px; }
          .bf-row .bf-text { text-align: center; }
          /* 첫 장만 크게 — 두 칸을 다 쓴다 */
          .bf-row--wide { grid-column: 1 / -1; gap: 36px; }
        }

        /* 사진 창 — 맥 창 모양 */
        .bf-win { display: block; overflow: hidden; border: 1px solid var(--cb-line); border-radius: 14px; background: #fff; text-decoration: none; box-shadow: 0 22px 50px rgba(17,20,24,.09); transition: box-shadow .2s ease; }
        .bf-win:hover { box-shadow: 0 28px 60px rgba(31,99,214,.18); }
        /* PC 만 — /guide 의 사진(HomepageDefinitionSection .def-img-frame)과 같은 흔들림: 가만히 있다가 주기 끝에 살짝 흔들리고,
           마우스를 올리면 더 크고 빠르게. 세 장이 동시에 흔들리지 않게 박자를 어긋낸다(--d). 휴대폰은 흔들지 않는다 */
        @media (min-width: 960px) {
          .bf-win { transform-origin: 50% 62%; animation: bfWiggle 3.8s ease-in-out infinite; animation-delay: var(--d, 0s); }
          .bf-win:hover { animation: bfWiggleHover .45s ease-in-out infinite; }
        }
        @keyframes bfWiggle {
          0%, 70%, 100% { transform: rotate(0deg) translateY(0); }
          74% { transform: rotate(-1.3deg) translateY(-3px); }
          79% { transform: rotate(1.1deg) translateY(-1px); }
          84% { transform: rotate(-0.7deg) translateY(0); }
          89% { transform: rotate(0.4deg) translateY(0); }
          94% { transform: rotate(-0.15deg) translateY(0); }
        }
        @keyframes bfWiggleHover {
          0%, 100% { transform: rotate(0deg) scale(1.02); }
          25% { transform: rotate(-1.6deg) scale(1.02); }
          75% { transform: rotate(1.6deg) scale(1.02); }
        }
        .bf-bar { display: flex; align-items: center; gap: 6px; padding: 10px 12px; border-bottom: 1px solid var(--cb-line); background: #fafbfc; }
        /* 창 버튼 셋 — 맥 창처럼 빨강·노랑·초록 */
        .bf-bar i { flex: none; width: 9px; height: 9px; border-radius: 50%; background: #ff5f57; }
        .bf-bar i:nth-child(2) { background: #febc2e; }
        .bf-bar i:nth-child(3) { background: #28c840; }
        .bf-bar em { margin-left: 8px; font-style: normal; font-size: .74rem; color: var(--cb-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .bf-shot { position: relative; display: block; }
        .bf-shot picture, .bf-shot img { display: block; width: 100%; height: auto; }
        /* '실제 웹블로그' 표시 — 사진 오른쪽 아래 */
        .bf-badge { position: absolute; right: 12px; bottom: 12px; display: inline-flex; align-items: center; gap: 4px; padding: 6px 12px; border-radius: 999px; background: var(--cb-accent); color: #fff; font-size: .78rem; font-weight: 700; box-shadow: 0 6px 16px rgba(31,99,214,.3); }

        /* 글 */
        .bf-num { display: block; font-size: 2.4rem; font-weight: 900; letter-spacing: -0.03em; line-height: 1; color: #cfe0fb; }
        .bf-text h3 { margin: 12px 0 0; font-size: clamp(1.3rem, 2.4vw, 1.7rem); font-weight: 800; letter-spacing: -0.03em; line-height: 1.35; color: var(--cb-text); }
        .bf-text p { margin: 12px 0 0; font-size: 1.02rem; line-height: 1.75; color: var(--cb-sub); white-space: pre-line; }

        .bf-note { margin: 48px 0 0; font-size: .82rem; color: var(--cb-muted); }

        /* 직접 해 보기 */
        .bf-try { display: flex; flex-direction: column; align-items: center; gap: 16px; margin: 32px auto 0; }
        .bf-try-text { display: flex; align-items: center; gap: 6px; margin: 0; font-weight: 700; color: var(--cb-text); }
        .bf-try-text svg { color: var(--cb-accent); }
        /* 두 버튼 폭을 같게 — 긴 쪽(첫 버튼 '관리자페이지 체험') 글자 폭에 맞춘 같은 너비 두 칸 */
        .bf-btns { display: inline-grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .bf-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 15px 26px; border-radius: 999px; border: 1.5px solid var(--cb-text); background: #fff; color: var(--cb-text); font-weight: 700; font-size: 1.02rem; text-decoration: none; white-space: nowrap; transition: background .15s, color .15s, border-color .15s; }
        .bf-btn:hover { border-color: var(--cb-accent); color: var(--cb-accent); }
        .bf-btn--fill { background: var(--cb-text); color: #fff; }
        .bf-btn--fill:hover { background: var(--cb-accent); color: #fff; }
        /* 휴대폰도 두 버튼을 가로 한 줄로 — 글자·여백을 줄인다 (기본 .bf-btn 뒤에 둬야 덮어쓴다) */
        @media (max-width: 599px) {
          .bf-btns { gap: 8px; }
          .bf-btn { padding: 13px 16px; font-size: .88rem; gap: 6px; }
          .bf-btn svg { width: 16px; height: 16px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .bf-win, .bf-win:hover { animation: none; }
          .bf-row { opacity: 1; transform: none; transition: none; }
        }
      `}</style>
    </section>
  )
}
