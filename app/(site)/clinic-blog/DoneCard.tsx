import { ArrowUpRight } from 'lucide-react'

/**
 * 신청 완료 카드 — 완료 주소(/clinic-blog/success/…)와, 완료 주소로 넘기지 않는 경우의 상담 폼 자리(InquiryForm)가 같이 쓴다.
 * name 이 있으면 '○○님, ' 을 앞에 붙인다. 완료 주소에서는 이름을 넘기지 않는다.
 */
export default function DoneCard({ name }: { name?: string }) {
  return (
    <div className="cb-done" role="status">
      {/* 파란 동그라미가 톡 튀어나오고, 그 위에 체크가 그려진다 */}
      <div className="cb-done-check" aria-hidden="true">
        <svg viewBox="0 0 76 76">
          <circle cx="38" cy="38" r="38" />
          <path d="M24 39l9 9 19-19" />
        </svg>
      </div>
      <h3>{name ? `${name}님, ` : ''}신청이 접수됐어요</h3>
      <p>
        남겨 주신 연락처로<br />
        담당자가 확인 후 직접 연락드릴게요.
      </p>
      {/* 지금 어디쯤인지 — 신청은 끝났고, 다음은 담당자 연락 */}
      <ol className="cb-done-steps">
        <li className="is-done"><b>✓</b>신청 완료</li>
        <li className="is-now"><b>2</b>담당자 연락</li>
        <li><b>3</b>맞춤 구성 안내</li>
      </ol>
      {/* 신청이 끝난 뒤라 바깥으로 보내도 괜찮다 — 메인 사이트와 전 업종 웹블로그, 둘 다 새 탭으로 연다 */}
      <p className="cb-done-more">WEFLOW가 궁금하다면?</p>
      <div className="cb-done-links">
        <a href="/" target="_blank" rel="noopener noreferrer" className="cb-done-link">WEFLOW 홈페이지 <ArrowUpRight size={16} /></a>
        <a href="/blog" target="_blank" rel="noopener noreferrer" className="cb-done-link">전 업종 웹블로그 <ArrowUpRight size={16} /></a>
      </div>
      <style>{DONE_CSS}</style>
    </div>
  )
}

const DONE_CSS = `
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
`
