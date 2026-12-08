'use client'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import HoneypotField from '@/components/HoneypotField'
import { HONEYPOT_FIELD, wasSaved } from '@/lib/leadInput'
import { attributionLine } from '@/lib/attribution'
import { trackNaverLead } from '@/lib/naverConversion'
import { trackGoogleLead } from '@/lib/googleConversion'
import { formatPhone, isValidPhone } from '@/lib/phone'
import { PLAN_EVENT } from './PlanButton'

/**
 * 병의원 웹블로그 상담 신청 폼 — 일반 문의와 같은 /api/inquiries 로 보낸다.
 * 관리자 화면에서 구분되도록 type 을 '병의원 웹블로그', source 를 'clinic-blog' 로 남기고,
 * 문의 유형(웹블로그 + 홈페이지 / 웹블로그만 / 홈페이지만 / 상담 후 결정)은 메모 첫 줄에 넣는다.
 * 문의 유형은 상품 카드의 '이걸로 상담받기' 를 누르면 미리 골라진다 (PlanButton 이 보내는 신호를 듣는다).
 */

const PLANS = ['웹블로그 + 홈페이지', '웹블로그만', '홈페이지만', '상담 후 결정']

/** 지출 예산 — 선택 칸. 고른 값은 메모에 '예산: …' 한 줄로 남는다. 상품 시작 가격(웹블로그 150 · 홈페이지 300 · 함께 500만원~)에 맞춘 구간 + 아직 못 정한 분을 위한 '미정' */
const BUDGETS = ['150~300만원', '300~500만원', '500~1000만원', '1000만원 이상', '미정']

/** 유입경로 — 어디서 알고 왔는지 직접 고르는 칸 (2026-12-08 대표님 요청). 하나만 고르고 선택 칸이라 안 골라도 신청된다.
 *  '기타'를 고르면 옆 칸에 직접 적을 수 있다 — 비워 둬도 신청은 된다. 메모에 '유입 경로: …' 한 줄로 남는다
 *  (자동으로 붙는 '유입: …'(광고 추적) 줄과 다른 줄 — 관리자 화면은 '유입: ' 으로 시작하는 줄만 따로 떼어 보여 준다) */
const SOURCES = ['네이버', '인스타/페이스북', '지인 추천']

/** 메모에 남길 '유입 경로: 네이버, 기타(…)' 한 줄 — 아무것도 안 골랐으면 빈 문자열(줄을 남기지 않는다) */
function sourceLine(sources: string[], etcOn: boolean, etc: string) {
  const picked = SOURCES.filter(s => sources.includes(s))
  if (etcOn) picked.push(etc.trim() ? `기타(${etc.trim()})` : '기타')
  return picked.length ? `유입 경로: ${picked.join(', ')}` : ''
}

export default function InquiryForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [budget, setBudget] = useState('')
  const [ref, setRef] = useState('')
  const [plan, setPlan] = useState('')
  const [sources, setSources] = useState<string[]>([])
  const [etcOn, setEtcOn] = useState(false)
  const [etc, setEtc] = useState('')
  // '기타'를 체크하면 옆 밑줄 칸으로 커서를 옮긴다 — 체크 동작 안에서 바로 focus() 해야 휴대폰도 키패드가 열린다
  const etcRef = useRef<HTMLInputElement>(null)
  const [note, setNote] = useState('')
  const [agree, setAgree] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('') // 서버·네트워크 오류 — 버튼 위에 한 줄
  // 칸별 안내 — 비어 있는 필수 칸 바로 아래에 띄운다. 그 칸을 다시 고치면 지운다
  const [errs, setErrs] = useState<{ name?: string; phone?: string; agree?: string }>({})
  const [done, setDone] = useState(false)

  // 신청이 끝나면 완료 화면이 화면 한가운데 오게 — 폼보다 짧아져 위쪽이 화면 밖에 걸리기 쉽다
  useEffect(() => {
    if (!done) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('contact-form')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
  }, [done])

  // 상품 카드에서 고른 문의 유형을 받아 둔다
  useEffect(() => {
    const onPlan = (e: Event) => setPlan((e as CustomEvent<string>).detail)
    window.addEventListener(PLAN_EVENT, onPlan)
    return () => window.removeEventListener(PLAN_EVENT, onPlan)
  }, [])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    // 필수 칸을 한 번에 다 보고, 빠진 칸마다 그 아래에 안내를 띄운다
    const next: typeof errs = {}
    if (!name.trim()) next.name = '이름을 입력해 주세요'
    if (!phone.trim()) next.phone = '연락처를 입력해 주세요'
    else if (!isValidPhone(phone)) next.phone = '연락처를 다시 확인해 주세요'
    if (!agree) next.agree = '개인정보 수집에 동의해 주세요'
    setErrs(next)
    if (Object.keys(next).length) return
    setError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          type: '병의원 웹블로그',
          note: [
            plan && `문의 유형: ${plan}`,
            sourceLine(sources, etcOn, etc),
            budget && `예산: ${budget}`,
            ref.trim() && `참고 사이트: ${ref.trim()}`,
            note.trim(),
            attributionLine() && `유입: ${attributionLine()}`,
          ].filter(Boolean).join('\n'),
          agree: true,
          source: 'clinic-blog',
          [HONEYPOT_FIELD]: honeypot,
        }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => null)
        setError(body?.error || '접수 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요.')
        return
      }
      // 허니팟에 걸린 요청도 성공으로 답하므로, 실제 저장된 응답에만 전환을 쏜다 (lib/leadInput.ts 참고)
      if (wasSaved(await res.json().catch(() => null))) {
        trackNaverLead()
        trackGoogleLead()
      }
      setDone(true)
    } catch {
      setError('네트워크 연결을 확인한 뒤 다시 시도해 주세요.')
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div id="contact-form" className="cb-done" role="status">
        {/* 파란 동그라미가 톡 튀어나오고, 그 위에 체크가 그려진다 */}
        <div className="cb-done-check" aria-hidden="true">
          <svg viewBox="0 0 76 76">
            <circle cx="38" cy="38" r="38" />
            <path d="M24 39l9 9 19-19" />
          </svg>
        </div>
        <h3>{name.trim()}님, 신청이 접수됐어요</h3>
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
      </div>
    )
  }

  return (
    <form id="contact-form" className="cb-form" onSubmit={onSubmit} noValidate>
      <HoneypotField value={honeypot} onChange={setHoneypot} />
      <div className="cb-form-head cb-full">
        <strong>맞춤 견적 받기</strong>
      </div>
      {/* 문의 유형 — 셋 중 하나를 고르는 칩. 선택 칸이라 안 골라도 신청된다 */}
      <div className="cb-field cb-full" role="radiogroup" aria-label="문의 유형">
        <span className="cb-field-label">문의 유형</span>
        <div className="cb-plan-chips">
          {PLANS.map(p => (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={plan === p}
              className={`cb-plan-chip${plan === p ? ' is-on' : ''}`}
              onClick={() => setPlan(plan === p ? '' : p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      {/* 유입 경로 — 체크박스 2×2 (네이버 · 인스타/페이스북 / 지인 추천 · 기타 + 밑줄 입력칸). 하나만 고른다(다른 칸을 체크하면 앞의 것은 풀린다). 선택 칸이라 빨간 점 없음.
          '기타'를 체크하면 옆 밑줄 칸으로 커서가 간다(체크 동작 안에서 focus() — 휴대폰 키패드도 열린다). 밑줄 칸에 쓰기 시작하면 '기타'가 저절로 체크된다 */}
      <div className="cb-field cb-full" role="group" aria-label="유입 경로">
        <span className="cb-field-label">유입 경로</span>
        <div className="cb-src">
          {SOURCES.map(s => (
            <label key={s} className="cb-src-chip">
              <input
                type="checkbox"
                className="cb-src-cb"
                checked={sources.includes(s)}
                onChange={e => {
                  setSources(e.target.checked ? [s] : [])
                  if (e.target.checked) setEtcOn(false)
                }}
              />
              {s}
            </label>
          ))}
          <div className="cb-src-etc-cell">
            <label className="cb-src-chip">
              <input
                type="checkbox"
                className="cb-src-cb"
                checked={etcOn}
                onChange={e => {
                  setEtcOn(e.target.checked)
                  if (e.target.checked) {
                    setSources([])
                    etcRef.current?.focus()
                  }
                }}
              />
              기타
            </label>
            <input
              ref={etcRef}
              className="cb-src-line"
              value={etc}
              onChange={e => {
                setEtc(e.target.value)
                if (e.target.value.trim()) {
                  setEtcOn(true)
                  setSources([])
                }
              }}
              maxLength={60}
              aria-label="기타 유입 경로 직접 입력"
            />
          </div>
        </div>
      </div>
      <div className={`cb-field ${errs.name ? 'is-err' : ''}`}>
        <label htmlFor="cb-name">성함<i>*</i></label>
        <input
          id="cb-name"
          value={name}
          onChange={e => {
            setName(e.target.value)
            if (errs.name) setErrs(v => ({ ...v, name: undefined }))
          }}
          autoComplete="name"
          maxLength={40}
          aria-invalid={!!errs.name}
          aria-describedby={errs.name ? 'cb-name-err' : undefined}
        />
        {errs.name && <p id="cb-name-err" className="cb-field-err">* {errs.name}</p>}
      </div>
      <div className={`cb-field ${errs.phone ? 'is-err' : ''}`}>
        <label htmlFor="cb-phone">연락처<i>*</i></label>
        <input
          id="cb-phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          value={phone}
          onChange={e => {
            setPhone(formatPhone(e.target.value))
            if (errs.phone) setErrs(v => ({ ...v, phone: undefined }))
          }}
          placeholder="010-0000-0000"
          aria-invalid={!!errs.phone}
          aria-describedby={errs.phone ? 'cb-phone-err' : undefined}
        />
        {errs.phone && <p id="cb-phone-err" className="cb-field-err">* {errs.phone}</p>}
      </div>
      {/* 진료과목 칸은 2026-12-02 에 뺐다 — 지출 예산이 한 줄을 다 쓴다 */}
      <div className="cb-field cb-full">
        <label htmlFor="cb-budget">지출 예산</label>
        {/* required 는 '아직 안 고름' 을 흐린 글자로 보이게 하려는 것뿐 — 이 칸은 선택이라 제출 검사는 하지 않는다 (noValidate) */}
        <select id="cb-budget" value={budget} onChange={e => setBudget(e.target.value)} required>
          <option value="" disabled>선택해 주세요</option>
          {BUDGETS.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>
      {/* 참고 사이트 — 선택. 메인 맞춤 견적 폼과 같은 방식: type="url" 은 쓰지 않는다
          ('naver.com' 처럼 앞머리 없이 적으면 브라우저가 제출을 막는다) */}
      <div className="cb-field cb-full">
        <label htmlFor="cb-ref">참고 사이트 주소 <span className="cb-optional">(선택)</span></label>
        <input
          id="cb-ref"
          type="text"
          inputMode="url"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          maxLength={300}
          placeholder="참고할 병원 사이트 주소를 적어주세요"
          value={ref}
          onChange={e => setRef(e.target.value)}
        />
      </div>
      <div className="cb-field cb-full">
        <label htmlFor="cb-note">문의 내용</label>
        <textarea
          id="cb-note"
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="운영 중인 블로그·홈페이지 주소나 궁금한 점을 적어 주세요"
          maxLength={1500}
        />
      </div>
      <div className="cb-full">
        <label className={`cb-agree ${errs.agree ? 'is-err' : ''}`}>
          <input
            type="checkbox"
            checked={agree}
            onChange={e => {
              setAgree(e.target.checked)
              if (errs.agree) setErrs(v => ({ ...v, agree: undefined }))
            }}
            aria-invalid={!!errs.agree}
            aria-describedby={errs.agree ? 'cb-agree-err' : undefined}
          />
          <span>
            [필수] 개인정보 수집·이용에 동의합니다.<i>*</i>
            <br />
            {/* 웹블로그(/blog) 문의 폼과 같은 자리 — 새 탭으로 열어 쓰던 폼이 날아가지 않게 */}
            <a href="/privacy" target="_blank" rel="noopener noreferrer" className="cb-agree-view">내용 보기</a>
          </span>
        </label>
        {errs.agree && <p id="cb-agree-err" className="cb-field-err">* {errs.agree}</p>}
      </div>
      {error && <p className="cb-error cb-full" role="alert">{error}</p>}
      <button type="submit" className="cb-btn cb-full" disabled={submitting}>
        {submitting ? '접수 중…' : <>맞춤 견적 받아보기 <ArrowRight size={18} strokeWidth={2.5} /></>}
      </button>
    </form>
  )
}
