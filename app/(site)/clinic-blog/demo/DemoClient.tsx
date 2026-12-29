'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft, ArrowRight, BarChart3, Bold, Building2, CalendarClock, Check, CheckCircle2, ChevronDown, ChevronRight, Eye,
  FileText, FolderTree, Heading2, ImageIcon, Info, Italic, LayoutDashboard, Link2, List, Lock, Pencil, Phone,
  Pilcrow, Plus, Quote, RotateCcw, Search, Send, Stethoscope, Table, Trash2, X,
} from 'lucide-react'

/**
 * 글쓰기 체험판 — 실제 웹블로그 관리자의 글쓰기 화면(blog/collections/Posts.ts)과 같은 칸 구성:
 * 제목 + 탭(카테고리 · 요약 · 본문 · FAQ · 태그), 넓은 화면에서는 오른쪽에 미리보기가 같이 움직인다.
 * 예시 글이 채워진 채로 시작하고, '발행'을 누르면 완성된 글 화면과 '함께 만들어진 것'(사이트맵·구조화 데이터·검색 미리보기)을 보여 준다.
 *
 * 서버에 아무것도 보내지 않는다 — 내용은 이 컴포넌트의 상태로만 있고 새로고침하면 예시 글로 돌아간다 (저장·업로드 없음).
 * 그래서 대표 이미지는 파일을 올리지 않고 준비된 색 셋 중에서 고른다. 본문은 블록(소제목·문단·목록·인용·사진·표)으로만 다룬다 (HTML 을 받지 않는다).
 * 본문 사진은 브라우저 안의 임시 주소(blob:)로만 보여 준다 — 서버로 보내지 않고 새로고침하면 사라진다.
 * 굵게·기울임·링크는 문단 글에 **굵게** · *기울임* · [글](https://주소) 표시를 붙이고, 미리보기에서 그 표시만 읽어 꾸민다.
 * 예시 병원·의료진은 지어낸 이름이고, 글 내용은 특정 치료를 권하지 않는 일반 안내 수준으로만 적었다.
 */

const TEL = '010-2971-7280'
const CONTACT = '/clinic-blog#contact-form'

type BlockType = 'h2' | 'p' | 'ul' | 'quote' | 'img' | 'table'
type Block = { id: number; type: BlockType; text: string; src?: string; rows?: string[][] }
const BLOCK_MAX = 16
type Faq = { id: number; q: string; a: string }
type Source = { id: number; label: string; href: string }
type Draft = {
  title: string
  category: string
  author: string
  thumb: string
  thumbSrc?: string // 썸네일 사진 — 브라우저 안의 임시 주소(blob:), 서버로 보내지 않는다
  summary: string
  points: { id: number; text: string }[]
  blocks: Block[]
  faq: Faq[]
  sources: Source[]
  tags: string[]
  related: string[]
}

const CATEGORIES = ['백내장', '녹내장', '망막', '시력교정', '안구건조증']
const AUTHORS = ['홍길동 원장 · 안과 전문의', '김영희 원장 · 안과 전문의']
// 대표 이미지 — 올리는 대신 고른다. 실제 관리자에서는 사진을 올리면 알맞은 크기로 자동 변환된다
const THUMBS = [
  { key: 'sky', name: '하늘', bg: 'linear-gradient(135deg, #dbeafe 0%, #f0f7ff 100%)', ink: '#1b4ea7' },
  { key: 'mint', name: '민트', bg: 'linear-gradient(135deg, #d1fae5 0%, #f0fdf9 100%)', ink: '#0f766e' },
  { key: 'lavender', name: '라벤더', bg: 'linear-gradient(135deg, #e9d5ff 0%, #faf5ff 100%)', ink: '#6d28d9' },
]

const SUMMARY_MAX = 200

const INITIAL: Draft = {
  title: '백내장 수술, 겨울에 받아도 괜찮을까요?',
  category: '백내장',
  author: AUTHORS[0],
  thumb: 'sky',
  summary: '백내장 수술은 계절과 관계없이 받을 수 있습니다. 수술 시기는 계절보다, 시력 저하로 일상에 불편이 있는지를 기준으로 의료진과 상담해 정합니다.',
  points: [
    { id: 1, text: '수술 시기는 계절이 아니라 일상의 불편함을 기준으로 정합니다.' },
    { id: 2, text: '수술 뒤에는 병원이 안내한 안약 사용과 생활 수칙을 지키는 것이 중요합니다.' },
  ],
  blocks: [
    { id: 1, type: 'p', text: '"겨울에 수술하면 회복이 더딘가요?" 진료실에서 자주 듣는 질문입니다. 결론부터 말씀드리면, **백내장 수술은 계절과 관계없이 받을 수 있습니다.**' },
    { id: 2, type: 'h2', text: '수술 시기는 무엇으로 정하나요?' },
    { id: 3, type: 'p', text: '글씨가 뿌옇게 보이거나 야간 운전이 불편해지는 등, 시력 저하로 일상에 불편이 생겼는지가 기준입니다. 정확한 시기는 검사 결과를 보고 의료진과 상담해 정합니다.' },
    { id: 4, type: 'h2', text: '수술 뒤에는 무엇을 조심해야 하나요?' },
    { id: 5, type: 'p', text: '계절과 상관없이, 병원에서 안내한 안약 사용법과 생활 수칙을 지키는 것이 가장 중요합니다.' },
    { id: 6, type: 'ul', text: '눈을 비비지 않습니다\n안내받은 안약을 정해진 대로 넣습니다\n정해진 날짜에 경과를 확인합니다' },
    { id: 7, type: 'h2', text: '상담 때는 무엇을 확인하나요?' },
    { id: 8, type: 'table', text: '', rows: [
      ['확인하는 것', '내용'],
      ['시력', '지금 시력과 일상에서 불편한 정도'],
      ['눈 상태', '수술 방법을 정하는 데 필요한 검사'],
      ['일정', '양쪽 눈 수술 간격과 경과 확인 날짜'],
    ] },
  ],
  faq: [
    { id: 1, q: '수술 뒤 세안은 언제부터 할 수 있나요?', a: '한동안 눈에 물이 들어가지 않게 주의해야 합니다. 정확한 시점은 수술 상태에 따라 다르므로 수술받은 병원의 안내를 따르세요.' },
    { id: 2, q: '양쪽 눈을 같은 날 수술하나요?', a: '보통은 한쪽씩 간격을 두고 진행합니다. 눈 상태에 따라 달라질 수 있어 상담에서 일정을 정합니다.' },
  ],
  sources: [
    { id: 1, label: '질병관리청 국가건강정보포털 · 백내장', href: 'https://health.kdca.go.kr' },
  ],
  tags: ['백내장', '백내장 수술 시기', '백내장 수술 후 관리'],
  related: ['백내장 수술 전 검사, 무엇을 하나요?'],
}

// '함께 읽으면 좋은 글' 후보 — 실제 관리자에서는 이미 올린 글 목록에서 고른다. 체험판은 지어낸 예시 글
const RELATED_POOL = [
  '백내장 수술 전 검사, 무엇을 하나요?',
  '노안과 백내장, 어떻게 다른가요?',
  '인공수정체는 어떻게 고르나요?',
  '안구건조증, 겨울에 더 심해지는 이유',
]

// 왼쪽 메뉴 — 실제 웹블로그 관리자의 메뉴 이름 그대로. 체험판에서는 '글'만 열린다
const NAV = [
  { group: '콘텐츠', items: [
    { key: 'dashboard', label: '대시보드', Icon: LayoutDashboard },
    { key: 'posts', label: '글', Icon: FileText },
    { key: 'categories', label: '카테고리', Icon: FolderTree },
    { key: 'doctors', label: '의료진', Icon: Stethoscope },
    { key: 'clinic', label: '병원 정보', Icon: Building2 },
  ] },
  { group: '운영', items: [
    { key: 'traffic', label: '유입 관리', Icon: BarChart3 },
  ] },
] as const

const TABS = [
  { key: 'category', label: '카테고리' },
  { key: 'summary', label: '요약' },
  { key: 'content', label: '본문' },
  { key: 'faq', label: 'FAQ·출처' },
  { key: 'tags', label: '태그·관련 글' },
] as const
type TabKey = (typeof TABS)[number]['key']

const TODAY = (() => {
  const d = new Date()
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
})()

/** 문단 속 **굵게** · *기울임* · [글](https://주소) 표시를 읽어 꾸민다. 링크는 http(s) 주소만 받는다 */
const INLINE = /\*\*\*([^*\n]+)\*\*\*|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*|\[([^\]\n]+)\]\((https?:\/\/[^)\s]+)\)/g
function inline(t: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const m of t.matchAll(INLINE)) {
    const at = m.index ?? 0
    if (at > last) out.push(t.slice(last, at))
    if (m[1]) out.push(<strong key={at}><em>{m[1]}</em></strong>)
    else if (m[2]) out.push(<strong key={at}>{m[2]}</strong>)
    else if (m[3]) out.push(<em key={at}>{m[3]}</em>)
    else out.push(<a key={at} href={m[5]} target="_blank" rel="noopener noreferrer nofollow">{m[4]}</a>)
    last = at + m[0].length
  }
  if (last < t.length) out.push(t.slice(last))
  return out
}

function BodyBlock({ b }: { b: Block }) {
  switch (b.type) {
    case 'h2': return b.text.trim() ? <h2>{b.text}</h2> : null
    case 'p': return b.text.trim() ? <p>{inline(b.text)}</p> : null
    case 'quote': return b.text.trim() ? <blockquote>{inline(b.text)}</blockquote> : null
    case 'ul': {
      const items = b.text.split('\n').filter(x => x.trim())
      return items.length ? <ul>{items.map((x, i) => <li key={i}>{inline(x)}</li>)}</ul> : null
    }
    case 'img':
      return b.src ? (
        <figure>
          {/* 브라우저 안의 임시 사진(blob:)이라 next/image 를 쓰지 않는다 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.src} alt={b.text || '본문 사진'} />
          {b.text.trim() && <figcaption>{b.text}</figcaption>}
        </figure>
      ) : null
    case 'table': {
      const rows = b.rows ?? []
      if (!rows.some(r => r.some(c => c.trim()))) return null
      const [head, ...body] = rows
      return (
        <div className="dm-art-table">
          <table>
            <thead><tr>{head.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
            <tbody>{body.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{inline(c)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )
    }
  }
}

/** 완성된 글 화면 — 편집 중 미리보기와 발행 뒤 화면이 같이 쓴다 */
function Article({ d }: { d: Draft }) {
  const thumb = THUMBS.find(t => t.key === d.thumb) ?? THUMBS[0]
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  return (
    <article className="dm-art">
      <p className="dm-art-cat">{d.category}</p>
      <h1>{d.title || '제목을 입력해 주세요'}</h1>
      <p className="dm-art-meta">{d.author} · {TODAY}</p>
      {/* 대표 이미지 — 사진을 올렸으면 사진, 아니면 제목이 들어간 색 카드 */}
      {d.thumb === 'photo' && d.thumbSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="dm-art-photo" src={d.thumbSrc} alt={d.title || '썸네일'} />
      ) : (
      <div className="dm-art-thumb" style={{ background: thumb.bg, color: thumb.ink }}>
        <span>{d.category}</span>
        <strong>{d.title || '제목'}</strong>
        <em>우리안과 웹블로그 · 예시</em>
      </div>
      )}
      {(d.summary || d.points.length > 0) && (
        <div className="dm-art-sum">
          <b>핵심 요약</b>
          {d.summary && <p>{d.summary}</p>}
          {d.points.some(p => p.text.trim()) && (
            <ul>{d.points.filter(p => p.text.trim()).map(p => <li key={p.id}>{p.text}</li>)}</ul>
          )}
        </div>
      )}
      <div className="dm-art-body">
        {d.blocks.map(b => <BodyBlock key={b.id} b={b} />)}
      </div>
      {d.faq.some(f => f.q.trim()) && (
        <div className="dm-art-faq">
          <h2>자주 묻는 질문</h2>
          {d.faq.filter(f => f.q.trim()).map(f => (
            <div key={f.id} className={openFaq === f.id ? 'is-open' : undefined}>
              <button type="button" onClick={() => setOpenFaq(openFaq === f.id ? null : f.id)} aria-expanded={openFaq === f.id}>
                <span>Q. {f.q}</span> <ChevronDown size={18} />
              </button>
              {openFaq === f.id && <p>{f.a}</p>}
            </div>
          ))}
        </div>
      )}
      {d.sources.some(x => x.label.trim()) && (
        <div className="dm-art-src">
          <b>참고한 공신력 있는 자료</b>
          <ul>{d.sources.filter(x => x.label.trim()).map(x => <li key={x.id}>{x.label}</li>)}</ul>
        </div>
      )}
      {d.tags.length > 0 && (
        <p className="dm-art-tags">{d.tags.map(t => <span key={t}>#{t}</span>)}</p>
      )}
      {d.related.length > 0 && (
        <div className="dm-art-rel">
          <h2>함께 읽으면 좋은 글</h2>
          {d.related.map(r => <p key={r}>{r} <ChevronRight size={16} /></p>)}
        </div>
      )}
    </article>
  )
}

export default function DemoClient() {
  const [d, setD] = useState<Draft>(INITIAL)
  const [tab, setTab] = useState<TabKey>('category')
  const [view, setView] = useState<'edit' | 'preview' | 'done'>('edit') // preview 는 좁은 화면에서만 쓴다
  const [tagInput, setTagInput] = useState('')
  const [titleErr, setTitleErr] = useState(false)
  const [slugEdit, setSlugEdit] = useState<string | null>(null) // null 이면 제목에서 자동으로 만든다
  const [publishAt, setPublishAt] = useState('') // 비우면 즉시 발행, 미래 시각이면 예약 발행
  const [toast, setToast] = useState('')
  const [savedAt, setSavedAt] = useState<number | null>(null)
  const nextId = useRef(100)
  const id = () => nextId.current++

  // 체험판에서 열리지 않는 메뉴·도구를 누르면 짧게 안내한다
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(t)
  }, [toast])
  const locked = () => setToast('체험판에서는 글쓰기만 가능해요')

  // '자동 저장' 표시 — 실제 관리자는 3초마다 저장한다. 체험판은 저장하지 않고 표시만 흉내 낸다
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setTimeout(() => setSavedAt(Date.now()), 3000)
    return () => clearTimeout(t)
  }, [d])
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 10000)
    return () => clearInterval(t)
  }, [])

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setD(v => ({ ...v, [key]: value }))
  const patchBlock = (bid: number, patch: Partial<Block>) => setD(v => ({ ...v, blocks: v.blocks.map(x => (x.id === bid ? { ...x, ...patch } : x)) }))
  const removeBlock = (b: Block) => {
    if (b.src) URL.revokeObjectURL(b.src)
    set('blocks', d.blocks.filter(x => x.id !== b.id))
  }
  const addBlock = (b: Omit<Block, 'id'>) => {
    if (d.blocks.length >= BLOCK_MAX) { setToast(`본문 블록은 체험판에서 ${BLOCK_MAX}개까지예요`); return }
    set('blocks', [...d.blocks, { id: id(), ...b }])
  }

  // ── 도구막대 — 마지막으로 누른 문단·인용·목록 칸의 고른 글자를 꾸민다 ──
  const active = useRef<{ id: number; el: HTMLTextAreaElement } | null>(null)
  const [linkFor, setLinkFor] = useState<{ id: number; el: HTMLTextAreaElement; s: number; e: number } | null>(null)
  const [linkUrl, setLinkUrl] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const thumbRef = useRef<HTMLInputElement>(null)
  const onPickThumb = (f: File | undefined) => {
    if (!f) return
    if (!f.type.startsWith('image/')) { setToast('사진 파일만 넣을 수 있어요'); return }
    if (f.size > 15 * 1024 * 1024) { setToast('15MB 이하 사진만 넣을 수 있어요'); return }
    if (d.thumbSrc) URL.revokeObjectURL(d.thumbSrc)
    setD(v => ({ ...v, thumb: 'photo', thumbSrc: URL.createObjectURL(f) }))
  }
  const pickSelection = () => {
    const a = active.current
    if (!a || !a.el.isConnected) { setToast('문단 칸에서 꾸밀 글자를 먼저 골라 주세요'); return null }
    const s = a.el.selectionStart, e = a.el.selectionEnd
    if (s === e) { setToast('꾸밀 글자를 드래그해서 골라 주세요'); return null }
    return { ...a, s, e }
  }
  const replaceSel = (bid: number, el: HTMLTextAreaElement, s: number, e: number, next: string, selFrom: number, selTo: number) => {
    const v = el.value
    patchBlock(bid, { text: v.slice(0, s) + next + v.slice(e) })
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(selFrom, selTo) })
  }
  // 굵게(**)·기울임(*)은 누를 때마다 켜고 끈다. 고른 글자 바깥이나 안쪽 끝에 이미 표시가 있으면 지운다.
  // 별 개수로 구분한다 — 2개 이상이면 굵게, 홀수(1·3)면 기울임 (***글*** 은 굵게+기울임)
  const has = (n: number, m: number) => (m === 2 ? n >= 2 : n % 2 === 1)
  const stars = (t: string, fromEnd: boolean) => {
    let n = 0
    while (n < 3 && t[fromEnd ? t.length - 1 - n : n] === '*') n++
    return n
  }
  const wrapSel = (mark: string) => {
    const a = pickSelection()
    if (!a) return
    const m = mark.length
    const v = a.el.value
    const sel = v.slice(a.s, a.e)
    // 1) 바깥에 표시: **[글]**
    if (has(stars(v.slice(0, a.s), true), m) && has(stars(v.slice(a.e), false), m)) {
      replaceSel(a.id, a.el, a.s - m, a.e + m, sel, a.s - m, a.e - m)
      return
    }
    // 2) 표시까지 같이 고름: [**글**]
    if (sel.length > m * 2 && has(stars(sel, false), m) && has(stars(sel, true), m)) {
      const ls = stars(sel, false), rs = stars(sel, true)
      // 표시는 글자에 붙은 쪽부터 지운다 (***글*** 에서 굵게를 끄면 *글* 이 남는다)
      const inner = sel.slice(0, ls - m) + sel.slice(ls, sel.length - rs) + sel.slice(sel.length - rs + m)
      replaceSel(a.id, a.el, a.s, a.e, inner, a.s, a.s + inner.length)
      return
    }
    replaceSel(a.id, a.el, a.s, a.e, mark + sel + mark, a.s + m, a.e + m)
  }
  const startLink = () => {
    const a = pickSelection()
    if (!a) return
    setLinkFor(a)
    setLinkUrl('https://')
  }
  const applyLink = () => {
    if (!linkFor) return
    let url = linkUrl.trim()
    if (url && !/^https?:\/\//.test(url)) url = `https://${url}`
    if (!/^https?:\/\/[^\s)]+\.[^\s)]+$/.test(url)) { setToast('링크 주소를 확인해 주세요'); return }
    const { id: bid, el, s, e } = linkFor
    const sel = el.value.slice(s, e)
    const next = `[${sel}](${url})`
    replaceSel(bid, el, s, e, next, s, s + next.length)
    setLinkFor(null)
  }
  const onPickImage = (f: File | undefined) => {
    if (!f) return
    if (!f.type.startsWith('image/')) { setToast('사진 파일만 넣을 수 있어요'); return }
    if (f.size > 15 * 1024 * 1024) { setToast('15MB 이하 사진만 넣을 수 있어요'); return }
    addBlock({ type: 'img', text: '', src: URL.createObjectURL(f) })
  }
  const textField = (b: Block, placeholder: string, rows = 3) => (
    <textarea
      value={b.text}
      aria-label={placeholder}
      placeholder={placeholder}
      rows={rows}
      maxLength={800}
      onFocus={e => { active.current = { id: b.id, el: e.currentTarget } }}
      onChange={e => patchBlock(b.id, { text: e.target.value })}
    />
  )

  const publish = () => {
    if (!d.title.trim()) {
      setTitleErr(true)
      setView('edit')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    setView('done')
    window.scrollTo({ top: 0 })
  }
  const backToEdit = () => {
    setView('edit')
    window.scrollTo({ top: 0 })
  }
  const reset = () => {
    d.blocks.forEach(b => b.src && URL.revokeObjectURL(b.src))
    if (d.thumbSrc) URL.revokeObjectURL(d.thumbSrc)
    setD(INITIAL)
    setTab('category')
    setSlugEdit(null)
    setPublishAt('')
    setTitleErr(false)
    backToEdit()
  }
  const addTag = () => {
    const t = tagInput.trim().replace(/^#/, '')
    if (t && !d.tags.includes(t) && d.tags.length < 10) set('tags', [...d.tags, t.slice(0, 20)])
    setTagInput('')
  }

  const autoSlug = d.title.trim().replace(/[?!.,'"]/g, '').replace(/\s+/g, '-').slice(0, 40) || '글-주소'
  const slug = slugEdit ?? autoSlug
  const scheduled = !!publishAt && new Date(publishAt).getTime() > now
  const scheduledLabel = scheduled
    ? new Date(publishAt).toLocaleString('ko-KR', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    : ''
  const savedLabel = savedAt == null ? '' : now - savedAt < 15000 ? '방금' : `${Math.max(1, Math.round((now - savedAt) / 60000))}분 전`

  return (
    <div className={`dm dm--${view}`}>
      {/* ── 위 띠 — 관리자 화면처럼. 왼쪽 돌아가기, 오른쪽 발행 ── */}
      <header className="dm-top">
        <Link href="/clinic-blog" className="dm-brand">
          <Image src="/logo.png" alt="" width={24} height={24} style={{ filter: 'brightness(0)' }} />
          WEFLOW <i /> <span>웹블로그 관리자</span> <em>체험판</em>
        </Link>
        {view !== 'done' ? (
          <div className="dm-top-actions">
            {/* 체험판은 저장하지 않는다 — '저장됨'이라고 쓰면 위 안내와 어긋나니, 실제 관리자의 동작으로만 말한다 */}
            <span className="dm-saved"><Check size={14} strokeWidth={3} /> 실제 관리자페이지는 쓰는 동안 자동 저장</span>
            <button type="button" className="dm-publish" onClick={publish}>{scheduled ? <CalendarClock size={16} /> : <Send size={16} />} {scheduled ? '예약 발행' : '발행'}</button>
          </div>
        ) : (
          <a href={CONTACT} className="dm-publish">우리 병원에도 도입하기 <ArrowRight size={16} /></a>
        )}
      </header>

      {view !== 'done' && (
        <p className="dm-note">
          <Info size={15} /> 체험용 화면입니다. 입력한 내용은 어디에도 저장되지 않고, 새로고침하면 처음으로 돌아갑니다.
        </p>
      )}

      {view !== 'done' ? (
        <div className="dm-shell">
        {/* ── 왼쪽 메뉴 — 실제 관리자와 같은 메뉴. 체험판에서는 '글'만 열린다 (넓은 화면에서만 보인다) ── */}
        <nav className="dm-side" aria-label="관리자 메뉴">
          {NAV.map(g => (
            <div key={g.group}>
              <p>{g.group}</p>
              {g.items.map(({ key, label, Icon }) => (
                key === 'posts' ? (
                  <span key={key} className="is-on"><Icon size={17} /> {label}</span>
                ) : (
                  <button key={key} type="button" onClick={locked}><Icon size={17} /> {label} <Lock size={12} className="dm-side-lock" /></button>
                )
              ))}
            </div>
          ))}
        </nav>
        <div className="dm-main">
        {/* ── 위치 · 상태 줄 ── */}
        <div className="dm-crumb">
          <span>글</span> <ChevronRight size={14} /> <b>새 글</b>
          <em className={scheduled ? 'is-sched' : undefined}>{scheduled ? '예약 대기' : '임시저장'}</em>
          {savedLabel && <small><Check size={13} strokeWidth={3} /> 자동 저장됨 · {savedLabel}</small>}
        </div>
        <div className="dm-work">
          {/* ── 왼쪽: 글쓰기 ── */}
          <section className="dm-editor" aria-label="글쓰기">
            <label className="dm-label" htmlFor="dm-title">제목</label>
            <input
              id="dm-title"
              className={`dm-title${titleErr && !d.title.trim() ? ' is-err' : ''}`}
              value={d.title}
              onChange={e => set('title', e.target.value)}
              placeholder="환자가 검색하는 말 그대로 써 보세요"
              maxLength={60}
            />
            {titleErr && !d.title.trim() && <p className="dm-err">* 제목을 입력해 주세요</p>}

            <div className="dm-tabs" role="tablist">
              {TABS.map(t => (
                <button key={t.key} type="button" role="tab" aria-selected={tab === t.key} className={tab === t.key ? 'is-on' : undefined} onClick={() => setTab(t.key)}>
                  {t.label}
                </button>
              ))}
            </div>

            {tab === 'category' && (
              <div className="dm-panel">
                <p className="dm-help">글을 쓰기 전에 먼저 정합니다. 카테고리와 작성자를 고르면 미리보기에 바로 반영됩니다.</p>
                <div className="dm-row">
                  <div>
                    <label className="dm-label" htmlFor="dm-cat">카테고리</label>
                    <select id="dm-cat" value={d.category} onChange={e => set('category', e.target.value)}>
                      {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="dm-label" htmlFor="dm-author">작성자 (의료진)</label>
                    <select id="dm-author" value={d.author} onChange={e => set('author', e.target.value)}>
                      {AUTHORS.map(a => <option key={a}>{a}</option>)}
                    </select>
                  </div>
                </div>
                <span className="dm-label">썸네일 이미지 (목록 카드·공유 미리보기)</span>
                <div className="dm-thumbs">
                  <button type="button" className={d.thumb === 'photo' ? 'is-on' : undefined} onClick={() => (d.thumbSrc ? set('thumb', 'photo') : thumbRef.current?.click())} aria-pressed={d.thumb === 'photo'}>
                    {d.thumbSrc
                      // eslint-disable-next-line @next/next/no-img-element
                      ? <img src={d.thumbSrc} alt="" />
                      : <i className="dm-thumb-up"><ImageIcon size={20} /></i>}
                    {d.thumbSrc ? '내 사진' : '사진 올리기'}
                  </button>
                  {THUMBS.map(t => (
                    <button key={t.key} type="button" className={d.thumb === t.key ? 'is-on' : undefined} onClick={() => set('thumb', t.key)} aria-pressed={d.thumb === t.key}>
                      <i style={{ background: t.bg }} /> {t.name}
                    </button>
                  ))}
                  <input ref={thumbRef} type="file" accept="image/*" hidden onChange={e => { onPickThumb(e.target.files?.[0]); e.target.value = '' }} />
                </div>
                {d.thumbSrc && (
                  <button type="button" className="dm-set-reset dm-thumb-change" onClick={() => thumbRef.current?.click()}><ImageIcon size={13} /> 다른 사진으로 바꾸기</button>
                )}
                <p className="dm-help dm-help--sm">체험판 사진은 서버에 올리지 않고 이 화면에서만 보여요. 실제 관리자에서는 올린 사진이 알맞은 크기로 자동 변환됩니다.</p>
              </div>
            )}

            {tab === 'summary' && (
              <div className="dm-panel">
                <label className="dm-label" htmlFor="dm-summary">핵심 요약 <small>글 맨 위 요약 상자 · 검색·AI 검색 노출용, 1~2문장</small></label>
                <textarea id="dm-summary" value={d.summary} onChange={e => set('summary', e.target.value.slice(0, SUMMARY_MAX))} rows={4} placeholder="질문에 대한 답을 먼저, 한두 문장으로" />
                <p className="dm-count">{d.summary.length} / {SUMMARY_MAX}자</p>
                <span className="dm-label">핵심 포인트 <small>요약 상자 아래 불릿, 3~5개 권장</small></span>
                {d.points.map((p, i) => (
                  <div key={p.id} className="dm-line">
                    <input value={p.text} aria-label={`핵심 포인트 ${i + 1}`} onChange={e => set('points', d.points.map(x => (x.id === p.id ? { ...x, text: e.target.value } : x)))} maxLength={80} />
                    <button type="button" aria-label="삭제" onClick={() => set('points', d.points.filter(x => x.id !== p.id))}><Trash2 size={16} /></button>
                  </div>
                ))}
                {d.points.length < 5 && (
                  <button type="button" className="dm-add" onClick={() => set('points', [...d.points, { id: id(), text: '' }])}><Plus size={16} /> 핵심 포인트 추가</button>
                )}
              </div>
            )}

            {tab === 'content' && (
              <div className="dm-panel">
                <p className="dm-help">소제목과 문단을 차례로 채웁니다. 소제목은 환자가 묻는 질문처럼 쓰면 검색과 AI가 읽기 좋습니다.</p>
                {/* 도구막대 — 굵게·기울임·링크는 문단에서 고른 글자에, 목록·인용·사진·표는 새 블록으로 붙는다 */}
                <div className="dm-tools-wrap">
                  <div className="dm-tools" role="toolbar" aria-label="본문 도구">
                    <button type="button" title="굵게" aria-label="굵게" onMouseDown={e => e.preventDefault()} onClick={() => wrapSel('**')}><Bold size={16} /></button>
                    <button type="button" title="기울임" aria-label="기울임" onMouseDown={e => e.preventDefault()} onClick={() => wrapSel('*')}><Italic size={16} /></button>
                    <button type="button" title="링크" aria-label="링크" onMouseDown={e => e.preventDefault()} onClick={startLink}><Link2 size={16} /></button>
                    <i aria-hidden />
                    <button type="button" title="목록" aria-label="목록 추가" onClick={() => addBlock({ type: 'ul', text: '' })}><List size={16} /></button>
                    <button type="button" title="인용" aria-label="인용 추가" onClick={() => addBlock({ type: 'quote', text: '' })}><Quote size={16} /></button>
                    <button type="button" title="사진" aria-label="사진 추가" onClick={() => fileRef.current?.click()}><ImageIcon size={16} /></button>
                    <button type="button" title="표" aria-label="표 추가" onClick={() => addBlock({ type: 'table', text: '', rows: [['항목', '내용'], ['', ''], ['', '']] })}><Table size={16} /></button>
                    <input ref={fileRef} type="file" accept="image/*" hidden onChange={e => { onPickImage(e.target.files?.[0]); e.target.value = '' }} />
                  </div>
                  {linkFor && (
                    <div className="dm-link-pop">
                      <input
                        autoFocus
                        value={linkUrl}
                        aria-label="링크 주소"
                        onChange={e => setLinkUrl(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); applyLink() }
                          if (e.key === 'Escape') setLinkFor(null)
                        }}
                      />
                      <button type="button" className="is-fill" onClick={applyLink}>넣기</button>
                      <button type="button" onClick={() => setLinkFor(null)}>취소</button>
                    </div>
                  )}
                </div>
                {d.blocks.map(b => (
                  <div key={b.id} className={`dm-block dm-block--${b.type}`}>
                    <span className="dm-block-tag">
                      {b.type === 'h2' && <><Heading2 size={14} /> 소제목</>}
                      {b.type === 'p' && <><Pilcrow size={14} /> 문단</>}
                      {b.type === 'ul' && <><List size={14} /> 목록 <small>한 줄에 하나씩</small></>}
                      {b.type === 'quote' && <><Quote size={14} /> 인용</>}
                      {b.type === 'img' && <><ImageIcon size={14} /> 사진 <small>체험판에서는 서버에 올리지 않고 이 화면에서만 보여요</small></>}
                      {b.type === 'table' && <><Table size={14} /> 표 <small>첫 줄은 제목 줄</small></>}
                    </span>
                    {b.type === 'h2' && (
                      <input value={b.text} aria-label="소제목" onChange={e => patchBlock(b.id, { text: e.target.value })} placeholder="소제목" maxLength={60} />
                    )}
                    {b.type === 'p' && textField(b, '내용을 입력하세요')}
                    {b.type === 'quote' && textField(b, '인용할 말', 2)}
                    {b.type === 'ul' && textField(b, '목록 항목을 한 줄에 하나씩', 3)}
                    {b.type === 'img' && (
                      <div className="dm-img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        {b.src && <img src={b.src} alt="" />}
                        <input value={b.text} aria-label="사진 설명" placeholder="사진 설명 (검색·AI가 읽는 설명)" onChange={e => patchBlock(b.id, { text: e.target.value })} maxLength={80} />
                      </div>
                    )}
                    {b.type === 'table' && (() => {
                      const rows = b.rows ?? [['', '']]
                      const cols = rows[0]?.length ?? 2
                      const setRows = (r: string[][]) => patchBlock(b.id, { rows: r })
                      return (
                        <div className="dm-tbl">
                          <div className="dm-tbl-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
                            {rows.map((r, i) => r.map((c, j) => (
                              <input
                                key={`${i}-${j}`}
                                className={i === 0 ? 'is-head' : undefined}
                                value={c}
                                aria-label={`${i + 1}행 ${j + 1}열`}
                                maxLength={60}
                                onChange={e => setRows(rows.map((rr, ii) => (ii === i ? rr.map((cc, jj) => (jj === j ? e.target.value : cc)) : rr)))}
                              />
                            )))}
                          </div>
                          <div className="dm-tbl-ctl">
                            <button type="button" disabled={rows.length >= 8} onClick={() => setRows([...rows, Array(cols).fill('')])}><Plus size={13} /> 줄</button>
                            <button type="button" disabled={rows.length <= 2} onClick={() => setRows(rows.slice(0, -1))}>줄 빼기</button>
                            <button type="button" disabled={cols >= 4} onClick={() => setRows(rows.map(r => [...r, '']))}><Plus size={13} /> 칸</button>
                            <button type="button" disabled={cols <= 2} onClick={() => setRows(rows.map(r => r.slice(0, -1)))}>칸 빼기</button>
                          </div>
                        </div>
                      )
                    })()}
                    <button type="button" aria-label="블록 삭제" onClick={() => removeBlock(b)}><Trash2 size={16} /></button>
                  </div>
                ))}
                {d.blocks.length < BLOCK_MAX && (
                  <div className="dm-add-row">
                    <button type="button" className="dm-add" onClick={() => addBlock({ type: 'h2', text: '' })}><Plus size={16} /> 소제목</button>
                    <button type="button" className="dm-add" onClick={() => addBlock({ type: 'p', text: '' })}><Plus size={16} /> 문단</button>
                  </div>
                )}
              </div>
            )}

            {tab === 'faq' && (
              <div className="dm-panel">
                <p className="dm-help">환자가 자주 묻는 질문과 답을 적습니다. <br className="cb-mo" />발행하면 AI와 검색엔진이 읽는 형식으로 자동으로 함께 올라갑니다.</p>
                {d.faq.map((f, i) => (
                  <div key={f.id} className="dm-faq">
                    <div className="dm-faq-head">
                      <b>질문 {i + 1}</b>
                      <button type="button" aria-label="질문 삭제" onClick={() => set('faq', d.faq.filter(x => x.id !== f.id))}><Trash2 size={16} /></button>
                    </div>
                    <input value={f.q} aria-label="질문" placeholder="질문" onChange={e => set('faq', d.faq.map(x => (x.id === f.id ? { ...x, q: e.target.value } : x)))} maxLength={80} />
                    <textarea value={f.a} aria-label="답변" placeholder="답변" rows={3} onChange={e => set('faq', d.faq.map(x => (x.id === f.id ? { ...x, a: e.target.value } : x)))} maxLength={400} />
                  </div>
                ))}
                {d.faq.length < 6 && (
                  <button type="button" className="dm-add" onClick={() => set('faq', [...d.faq, { id: id(), q: '', a: '' }])}><Plus size={16} /> 질문 추가</button>
                )}
                <span className="dm-label dm-label--gap">참고한 공신력 있는 자료 <small>글 끝 출처 목록 · 의료 정보의 신뢰를 보여 줍니다</small></span>
                {d.sources.map((x, i) => (
                  <div key={x.id} className="dm-src">
                    <input value={x.label} aria-label={`자료명 ${i + 1}`} placeholder="자료명 (기관명)" onChange={e => set('sources', d.sources.map(y => (y.id === x.id ? { ...y, label: e.target.value } : y)))} maxLength={60} />
                    <input value={x.href} aria-label={`링크 ${i + 1}`} placeholder="https://" onChange={e => set('sources', d.sources.map(y => (y.id === x.id ? { ...y, href: e.target.value } : y)))} maxLength={120} />
                    <button type="button" aria-label="자료 삭제" onClick={() => set('sources', d.sources.filter(y => y.id !== x.id))}><Trash2 size={16} /></button>
                  </div>
                ))}
                {d.sources.length < 4 && (
                  <button type="button" className="dm-add" onClick={() => set('sources', [...d.sources, { id: id(), label: '', href: '' }])}><Plus size={16} /> 자료 추가</button>
                )}
              </div>
            )}

            {tab === 'tags' && (
              <div className="dm-panel">
                <span className="dm-label">관련 검색어 <small>글 끝 해시태그 칩</small></span>
                <div className="dm-tags">
                  {d.tags.map(t => (
                    <span key={t}>#{t} <button type="button" aria-label={`${t} 삭제`} onClick={() => set('tags', d.tags.filter(x => x !== t))}><X size={13} strokeWidth={3} /></button></span>
                  ))}
                </div>
                <div className="dm-line">
                  <input
                    value={tagInput}
                    aria-label="태그 입력"
                    placeholder="태그를 쓰고 Enter"
                    onChange={e => setTagInput(e.target.value)}
                    onKeyDown={e => {
                      // 한글 조합 중 Enter 는 글자 확정이라 건너뛴다 (태그가 두 번 들어가는 것을 막는다)
                      if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                        e.preventDefault()
                        addTag()
                      }
                    }}
                    maxLength={20}
                  />
                  <button type="button" className="dm-line-add" onClick={addTag}>추가</button>
                </div>
                <span className="dm-label dm-label--gap">함께 읽으면 좋은 글 <small>글 끝에 이어서 보여 줄 글 · 최대 3개</small></span>
                <div className="dm-rel">
                  {RELATED_POOL.map(r => {
                    const on = d.related.includes(r)
                    return (
                      <button
                        key={r}
                        type="button"
                        className={on ? 'is-on' : undefined}
                        aria-pressed={on}
                        onClick={() => set('related', on ? d.related.filter(x => x !== r) : d.related.length < 3 ? [...d.related, r] : d.related)}
                      >
                        <i>{on && <Check size={13} strokeWidth={3} />}</i> {r}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <p className="dm-auto"><CheckCircle2 size={16} /> 사이트맵 · 구조화 데이터 · 검색 미리보기는 발행할 때 자동으로 만들어집니다.</p>
          </section>

          {/* ── 오른쪽 위: 글 설정 — 실제 관리자의 발행일(예약 가능) · URL 경로 칸 ── */}
          <section className="dm-settings" aria-label="글 설정">
            <p className="dm-settings-head">글 설정</p>
            <div className="dm-set-row">
              <span>상태</span>
              <b className={scheduled ? 'is-sched' : undefined}>{scheduled ? `예약 · ${scheduledLabel}` : '임시저장 (아직 공개 전)'}</b>
            </div>
            <label className="dm-set-row" htmlFor="dm-when">
              <span>발행일 <small>예약 가능</small></span>
              <input id="dm-when" type="datetime-local" value={publishAt} onChange={e => setPublishAt(e.target.value)} />
            </label>
            <p className="dm-set-help">비워 두면 발행 버튼을 누르는 즉시 올라가고, 앞으로의 날짜를 고르면 그 시각에 자동으로 올라갑니다.</p>
            <label className="dm-set-row" htmlFor="dm-slug">
              <span>URL 경로</span>
              <div className="dm-set-slug">
                <em>/blog/</em>
                <input id="dm-slug" value={slug} onChange={e => setSlugEdit(e.target.value.replace(/\s+/g, '-').slice(0, 60))} />
              </div>
            </label>
            {slugEdit != null && (
              <button type="button" className="dm-set-reset" onClick={() => setSlugEdit(null)}><RotateCcw size={13} /> 제목에서 다시 만들기</button>
            )}
          </section>

          {/* ── 오른쪽: 미리보기 (좁은 화면에서는 아래 바의 '미리보기'로 전환) ── */}
          <aside className="dm-preview" aria-label="미리보기">
            <p className="dm-preview-bar"><Eye size={15} /> 미리보기 <span>ourclinic.co.kr/blog/{slug}</span></p>
            <div className="dm-preview-body"><Article d={d} /></div>
          </aside>
        </div>
        </div>
        </div>
      ) : (
        /* ── 발행 뒤: 함께 만들어진 것 + 완성된 글 + 상담 ── */
        <div className="dm-done">
          <div className="dm-done-head">
            <span className="dm-done-icon"><Check size={26} strokeWidth={3} /></span>
            <h1>{scheduled ? '예약 완료, 이렇게 올라갑니다' : '방금 쓴 글, 이렇게 올라갑니다'}</h1>
            {scheduled && <p className="dm-done-sched"><CalendarClock size={15} /> {scheduledLabel}에 자동으로 공개됩니다</p>}
            <p>실제 웹블로그라면 이 순간, <br className="cb-mo" />아래 세 가지가 글과 함께 자동으로 만들어집니다.</p>
            <ul className="dm-made">
              <li><Check size={15} strokeWidth={3} /> 사이트맵에 새 글 추가</li>
              <li><Check size={15} strokeWidth={3} /> 글·FAQ 구조화 데이터</li>
              <li><Check size={15} strokeWidth={3} /> 검색·공유 미리보기</li>
            </ul>
          </div>

          {/* 검색 결과에 보이는 모습 — 제목과 핵심 요약이 그대로 쓰인다 */}
          <div className="dm-serp">
            <p className="dm-serp-label"><Search size={15} /> 검색 결과에는 이렇게 준비됩니다</p>
            <div>
              <small>우리안과 · ourclinic.co.kr › blog</small>
              <strong>{d.title}</strong>
              <p>{d.summary || '핵심 요약을 쓰면 이 자리에 보입니다.'}</p>
            </div>
            <em>검색 순위나 노출을 약속하는 화면은 아닙니다. 검색엔진이 읽어 갈 제목과 요약이 글과 함께 준비된다는 예시입니다.</em>
          </div>

          <div className="dm-done-art"><Article d={d} /></div>

          <div className="dm-cta">
            <h2>우리 병원 웹블로그도 <br className="cb-mo" />이렇게 쓸 수 있습니다</h2>
            <p>진료과목에 맞춘 카테고리와 글쓰기 화면을 <br className="cb-mo" />병원에 맞게 만들어 드립니다.</p>
            <div>
              <a href={`tel:${TEL}`} data-call-location="cta" className="dm-cta-line"><Phone size={16} fill="currentColor" /> 전화 상담</a>
              <a href={CONTACT} className="dm-cta-fill">우리 병원에도 도입하기 <ArrowRight size={17} /></a>
            </div>
            <p className="dm-cta-links">
              <button type="button" onClick={backToEdit}><ArrowLeft size={15} /> 글 다시 고치기</button>
              <button type="button" onClick={reset}><RotateCcw size={15} /> 처음부터 다시</button>
            </p>
          </div>
        </div>
      )}

      {/* ── 좁은 화면 아래 바 — 편집 ↔ 미리보기 전환, 발행 ── */}
      {view !== 'done' && (
        <div className="dm-bar">
          {view === 'edit' ? (
            <button type="button" onClick={() => { setView('preview'); window.scrollTo({ top: 0 }) }}><Eye size={18} /> 미리보기</button>
          ) : (
            <button type="button" onClick={backToEdit}><Pencil size={17} /> 계속 쓰기</button>
          )}
          <button type="button" className="is-fill" onClick={publish}>{scheduled ? <CalendarClock size={17} /> : <Send size={17} />} {scheduled ? '예약 발행' : '발행하기'}</button>
        </div>
      )}

      {toast && <p className="dm-toast" role="status"><Lock size={14} /> {toast}</p>}

      <style>{`
        .dm { min-height: 100vh; background: #f4f5f7; }
        .dm-top { position: sticky; top: 0; z-index: 20; display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 60px; padding: 0 clamp(14px, 3vw, 28px); background: #fff; border-bottom: 1px solid var(--cb-line); }
        .dm-brand { display: inline-flex; align-items: center; gap: 8px; min-width: 0; color: var(--cb-text); font-weight: 800; font-size: 1.1rem; letter-spacing: -0.02em; text-decoration: none; white-space: nowrap; }
        .dm-brand i { width: 1px; height: 13px; background: #d5d9df; }
        .dm-brand span { font-weight: 600; font-size: .95rem; color: var(--cb-sub); }
        .dm-brand em { font-style: normal; padding: 3px 8px; border-radius: 999px; background: #e8f0fc; color: var(--cb-accent); font-size: .74rem; font-weight: 800; }
        @media (max-width: 480px) { .dm-brand span, .dm-brand i { display: none; } }
        .dm-top-actions { display: flex; align-items: center; gap: 14px; }
        .dm-saved { display: none; align-items: center; gap: 5px; color: var(--cb-muted); font-size: .85rem; font-weight: 600; }
        @media (min-width: 640px) { .dm-saved { display: inline-flex; } }
        .dm-saved svg { color: #16a34a; }
        .dm-publish { display: inline-flex; align-items: center; gap: 6px; height: 40px; padding: 0 18px; border: 0; border-radius: 10px; background: var(--cb-accent); color: #fff; font: inherit; font-size: .95rem; font-weight: 700; text-decoration: none; cursor: pointer; white-space: nowrap; transition: background .15s; }
        .dm-publish:hover { background: #1852b5; }
        /* 휴대폰 — 발행 뒤 띠의 '우리 병원에도 도입하기'가 길어 로고와 붙는다. 버튼을 작게 하고 띠 사이 간격을 확보한다 */
        @media (max-width: 480px) { .dm-top { gap: 14px; } .dm-publish { height: 36px; padding: 0 12px; gap: 4px; font-size: .82rem; } .dm-publish svg { width: 14px; height: 14px; } }
        .dm-note { display: flex; align-items: center; justify-content: center; gap: 6px; margin: 0; padding: 9px 16px; background: #fff8e6; color: #8a6116; font-size: .86rem; font-weight: 600; text-align: center; word-break: keep-all; }
        .dm-note svg { flex: none; }

        /* 왼쪽 메뉴 + 본 화면 — 메뉴는 넓은 화면(1280px~)에서만 */
        .dm-shell { display: block; }
        .dm-side { display: none; }
        @media (min-width: 1280px) {
          .dm-shell { display: grid; grid-template-columns: 220px minmax(0, 1fr); align-items: start; }
          .dm-side { display: grid; gap: 18px; position: sticky; top: 60px; height: calc(100vh - 60px); padding: 22px 14px; border-right: 1px solid var(--cb-line); background: #fff; overflow-y: auto; }
        }
        .dm-side p { margin: 0 0 6px; padding: 0 10px; font-size: .74rem; font-weight: 800; letter-spacing: .04em; color: var(--cb-muted); }
        .dm-side span, .dm-side button { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px; border: 0; border-radius: 10px; background: none; font: inherit; font-size: .93rem; font-weight: 600; color: var(--cb-sub); text-align: left; cursor: pointer; }
        .dm-side button:hover { background: var(--cb-soft); color: var(--cb-text); }
        .dm-side span.is-on { background: #e8f0fc; color: var(--cb-accent); font-weight: 800; cursor: default; }
        .dm-side-lock { margin-left: auto; color: #b8bfc9; }
        .dm-main { min-width: 0; }
        .dm-crumb { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; max-width: 1360px; margin: 0 auto; padding: 18px clamp(12px, 3vw, 28px) 0; color: var(--cb-muted); font-size: .9rem; font-weight: 600; }
        .dm-crumb b { color: var(--cb-text); font-weight: 800; }
        .dm-crumb em { margin-left: 6px; padding: 3px 10px; border-radius: 999px; background: #eef0f3; color: var(--cb-sub); font-style: normal; font-size: .78rem; font-weight: 800; }
        .dm-crumb em.is-sched { background: #fff4dc; color: #9a6a12; }
        .dm-crumb small { display: inline-flex; align-items: center; gap: 4px; margin-left: auto; font-size: .82rem; font-weight: 600; }
        .dm-crumb small svg { color: #16a34a; }

        .dm-work { display: grid; gap: 20px; max-width: 1360px; margin: 0 auto; padding: 14px clamp(12px, 3vw, 28px) 110px; align-items: start; }
        @media (min-width: 1024px) {
          .dm-work { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: auto auto; grid-template-areas: 'editor preview' 'settings preview'; padding-bottom: 60px; }
          .dm-editor { grid-area: editor; }
          .dm-settings { grid-area: settings; }
          .dm-preview { grid-area: preview; }
        }

        .dm-settings { display: grid; gap: 12px; min-width: 0; padding: 18px 20px; border: 1px solid var(--cb-line); border-radius: 16px; background: #fff; }
        .dm-settings-head { margin: 0; font-size: .95rem; font-weight: 800; color: var(--cb-text); }
        .dm-set-row { display: grid; grid-template-columns: 96px minmax(0, 1fr); align-items: center; gap: 10px; margin: 0; }
        .dm-set-row > span { font-size: .88rem; font-weight: 700; color: var(--cb-sub); }
        .dm-set-row > span small { display: block; font-size: .74rem; font-weight: 600; color: var(--cb-muted); }
        .dm-set-row > b { font-size: .9rem; font-weight: 700; color: var(--cb-text); }
        .dm-set-row > b.is-sched { color: #9a6a12; }
        .dm-set-row input { width: 100%; height: 42px; padding: 0 12px; border: 1px solid #dfe3e8; border-radius: 10px; background: #fff; font: inherit; font-size: .92rem; color: var(--cb-text); }
        .dm-set-row input:focus { outline: 0; border-color: var(--cb-accent); box-shadow: 0 0 0 3px rgba(31,99,214,.14); }
        .dm-set-slug { display: flex; align-items: center; min-width: 0; border: 1px solid #dfe3e8; border-radius: 10px; overflow: hidden; }
        .dm-set-slug em { flex: none; padding: 0 2px 0 12px; font-style: normal; font-size: .88rem; color: var(--cb-muted); }
        .dm-set-row .dm-set-slug input { border: 0; border-radius: 0; padding-left: 2px; }
        .dm-set-row .dm-set-slug input:focus { box-shadow: none; }
        .dm-set-slug:focus-within { border-color: var(--cb-accent); box-shadow: 0 0 0 3px rgba(31,99,214,.14); }
        .dm-set-help { margin: -4px 0 0 106px; color: var(--cb-muted); font-size: .8rem; line-height: 1.55; word-break: keep-all; }
        /* 아이폰 사파리는 날짜 칸을 자체 모양으로 그려 폭을 채우지 않는다 — 기본 모양을 끄고 폭을 채운다 */
        .dm-set-row input[type='datetime-local'] { -webkit-appearance: none; appearance: none; display: block; min-width: 0; text-align: left; line-height: 42px; }
        .dm-set-row input[type='datetime-local']::-webkit-date-and-time-value { text-align: left; }
        @media (max-width: 480px) { .dm-set-row { grid-template-columns: 1fr; gap: 6px; } .dm-set-help { margin-left: 0; } }
        .dm-set-reset { justify-self: end; display: inline-flex; align-items: center; gap: 4px; border: 0; background: none; font: inherit; font-size: .8rem; font-weight: 600; color: var(--cb-muted); cursor: pointer; }
        .dm-set-reset:hover { color: var(--cb-accent); }

        .dm-tools-wrap { position: sticky; top: 68px; z-index: 5; display: grid; gap: 6px; }
        .dm-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; padding: 6px; border: 1px solid var(--cb-line); border-radius: 10px; background: #f7f8fa; }
        .dm-tools > i { width: 1px; height: 18px; margin: 0 4px; background: #d5d9df; }
        .dm-link-pop { display: flex; gap: 6px; padding: 8px; border: 1px solid var(--cb-line); border-radius: 10px; background: #fff; box-shadow: 0 8px 20px rgba(17,20,24,.08); }
        .dm-editor .dm-link-pop input { flex: 1; min-width: 0; height: 40px; padding: 0 12px; font-size: .92rem; }
        .dm-link-pop button { flex: none; padding: 0 14px; border: 1px solid #dfe3e8; border-radius: 10px; background: #fff; font: inherit; font-size: .88rem; font-weight: 700; color: var(--cb-sub); cursor: pointer; }
        .dm-link-pop button.is-fill { border-color: var(--cb-accent); background: var(--cb-accent); color: #fff; }
        .dm-block-tag small { margin-left: 4px; font-weight: 500; }
        .dm-block--quote textarea { border-left: 3px solid var(--cb-accent); }
        .dm-img { display: grid; gap: 8px; }
        .dm-img img { display: block; width: 100%; max-height: 260px; object-fit: cover; border-radius: 10px; border: 1px solid var(--cb-line); }
        .dm-tbl { display: grid; gap: 8px; min-width: 0; }
        .dm-tbl-grid { display: grid; gap: 4px; }
        .dm-editor .dm-tbl-grid input { padding: 9px 10px; font-size: .9rem; border-radius: 8px; }
        .dm-editor .dm-tbl-grid input.is-head { background: var(--cb-soft); font-weight: 700; }
        .dm-tbl-ctl { display: flex; flex-wrap: wrap; gap: 6px; }
        .dm-tbl-ctl button { display: inline-flex; align-items: center; gap: 3px; padding: 6px 10px; border: 1px solid #dfe3e8; border-radius: 8px; background: #fff; font: inherit; font-size: .8rem; font-weight: 700; color: var(--cb-sub); cursor: pointer; }
        .dm-tbl-ctl button:disabled { opacity: .4; cursor: default; }
        .dm-tools button { display: inline-flex; width: 34px; height: 34px; align-items: center; justify-content: center; border: 0; border-radius: 8px; background: none; color: var(--cb-sub); cursor: pointer; }
        .dm-tools button:hover { background: #fff; color: var(--cb-text); }
        .dm-label--gap { margin-top: 14px !important; }
        .dm-src { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 44px; gap: 8px; }
        .dm-src > button { display: inline-flex; align-items: center; justify-content: center; border: 1px solid #dfe3e8; border-radius: 10px; background: #fff; color: var(--cb-muted); cursor: pointer; }
        .dm-src > button:hover { color: #d64545; border-color: #f0b4b4; }
        @media (max-width: 560px) { .dm-src { grid-template-columns: minmax(0, 1fr) 44px; } .dm-src input:nth-child(2) { grid-column: 1; } .dm-src > button { grid-row: 1 / 3; grid-column: 2; } }
        .dm-rel { display: grid; gap: 6px; }
        .dm-rel button { display: flex; align-items: center; gap: 10px; padding: 11px 12px; border: 1px solid #dfe3e8; border-radius: 10px; background: #fff; font: inherit; font-size: .93rem; font-weight: 600; color: var(--cb-sub); text-align: left; cursor: pointer; word-break: keep-all; }
        .dm-rel button i { flex: none; display: inline-flex; width: 20px; height: 20px; align-items: center; justify-content: center; border: 1.5px solid #cdd3db; border-radius: 6px; color: #fff; }
        .dm-rel button.is-on { border-color: var(--cb-accent); color: var(--cb-text); }
        .dm-rel button.is-on i { border-color: var(--cb-accent); background: var(--cb-accent); }

        .dm-editor, .dm-preview { min-width: 0; border: 1px solid var(--cb-line); border-radius: 16px; background: #fff; }
        .dm-editor { padding: 22px 18px; }
        @media (min-width: 640px) { .dm-editor { padding: 28px; } }
        .dm-label { display: block; margin: 0 0 7px; font-size: .9rem; font-weight: 700; color: var(--cb-text); }
        .dm-label small { margin-left: 6px; font-size: .8rem; font-weight: 500; color: var(--cb-muted); }
        .dm-editor input, .dm-editor select, .dm-editor textarea { width: 100%; padding: 12px 14px; border: 1px solid #dfe3e8; border-radius: 10px; background: #fff; font: inherit; font-size: 1rem; line-height: 1.6; color: var(--cb-text); transition: border-color .15s, box-shadow .15s; }
        .dm-editor textarea { resize: vertical; display: block; }
        /* 드롭다운 — 브라우저 기본 화살표를 지우고 얇은 꺾쇠를 오른쪽에 그린다 (랜딩 상담 폼의 드롭다운과 같은 모양). 높이는 입력칸과 같게 */
        .dm-editor select { appearance: none; -webkit-appearance: none; height: 50px; padding: 0 44px 0 14px; cursor: pointer; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%238a919c' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 16px center; background-size: 12px 8px; text-overflow: ellipsis; }
        .dm-editor input:focus, .dm-editor select:focus, .dm-editor textarea:focus { outline: 0; border-color: var(--cb-accent); box-shadow: 0 0 0 3px rgba(31,99,214,.14); }
        .dm-editor .dm-title { padding: 14px 16px; font-size: 1.25rem; font-weight: 800; letter-spacing: -0.02em; }
        .dm-title.is-err { border-color: #e05252; }
        .dm-err { margin: 6px 2px 0; color: #d64545; font-size: .85rem; font-weight: 600; }

        .dm-tabs { display: flex; gap: 4px; margin: 22px 0 0; border-bottom: 1px solid var(--cb-line); overflow-x: auto; scrollbar-width: none; }
        .dm-tabs::-webkit-scrollbar { display: none; }
        .dm-tabs button { flex: none; padding: 11px 14px; border: 0; border-bottom: 2px solid transparent; margin-bottom: -1px; background: none; font: inherit; font-size: .97rem; font-weight: 700; color: var(--cb-muted); cursor: pointer; white-space: nowrap; }
        .dm-tabs button.is-on { color: var(--cb-accent); border-bottom-color: var(--cb-accent); }
        .dm-panel { display: grid; gap: 12px; padding-top: 20px; }
        .dm-panel > .dm-label { margin: 8px 0 -5px; }
        .dm-help { margin: 0; padding: 11px 14px; border-radius: 10px; background: var(--cb-soft); color: var(--cb-sub); font-size: .9rem; line-height: 1.6; word-break: keep-all; }
        .dm-help--sm { padding: 0; background: none; color: var(--cb-muted); font-size: .84rem; }
        .dm-row { display: grid; gap: 12px; }
        @media (min-width: 560px) { .dm-row { grid-template-columns: 1fr 1fr; } }
        .dm-thumbs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
        @media (max-width: 480px) { .dm-thumbs { grid-template-columns: repeat(2, 1fr); } }
        .dm-thumbs button img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 8px; }
        .dm-thumbs button i.dm-thumb-up { display: flex; align-items: center; justify-content: center; border: 1.5px dashed #cdd3db; background: var(--cb-soft); color: var(--cb-muted); }
        .dm-thumb-change { justify-self: start; margin-top: -4px; }
        .dm-art-photo { display: block; width: 100%; aspect-ratio: 16 / 9; margin: 22px 0 0; object-fit: cover; border-radius: 14px; }
        .dm-thumbs button { display: grid; gap: 8px; padding: 8px 8px 10px; border: 1.5px solid #dfe3e8; border-radius: 12px; background: #fff; font: inherit; font-size: .88rem; font-weight: 700; color: var(--cb-sub); cursor: pointer; }
        .dm-thumbs button i { display: block; aspect-ratio: 16 / 10; border-radius: 8px; }
        .dm-thumbs button.is-on { border-color: var(--cb-accent); color: var(--cb-accent); box-shadow: 0 0 0 3px rgba(31,99,214,.14); }
        .dm-count { margin: -6px 2px 0; text-align: right; color: var(--cb-muted); font-size: .82rem; }
        .dm-line { display: flex; gap: 8px; }
        .dm-line > button, .dm-block > button, .dm-faq-head button { flex: none; width: 44px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid #dfe3e8; border-radius: 10px; background: #fff; color: var(--cb-muted); cursor: pointer; transition: color .15s, border-color .15s; }
        .dm-line > button:hover, .dm-block > button:hover, .dm-faq-head button:hover { color: #d64545; border-color: #f0b4b4; }
        .dm-line .dm-line-add { width: auto; padding: 0 16px; font: inherit; font-size: .92rem; font-weight: 700; color: var(--cb-text); }
        .dm-line .dm-line-add:hover { color: var(--cb-accent); border-color: var(--cb-accent); }
        .dm-add { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 12px 14px; border: 1.5px dashed #cdd3db; border-radius: 10px; background: #fff; font: inherit; font-size: .93rem; font-weight: 700; color: var(--cb-sub); cursor: pointer; transition: color .15s, border-color .15s; }
        .dm-add:hover { color: var(--cb-accent); border-color: var(--cb-accent); }
        .dm-add-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .dm-block { display: grid; grid-template-columns: minmax(0, 1fr) 44px; gap: 6px 8px; }
        .dm-block-tag { grid-column: 1 / -1; display: inline-flex; align-items: center; gap: 4px; font-size: .78rem; font-weight: 700; color: var(--cb-muted); }
        .dm-block--h2 input { font-size: 1.08rem; font-weight: 800; }
        .dm-block > button { align-self: stretch; min-height: 44px; }
        .dm-faq { display: grid; gap: 8px; padding: 14px; border: 1px solid var(--cb-line); border-radius: 12px; background: var(--cb-soft); }
        .dm-faq-head { display: flex; align-items: center; justify-content: space-between; }
        .dm-faq-head b { font-size: .88rem; color: var(--cb-accent); }
        .dm-faq-head button { width: 34px; height: 34px; }
        .dm-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .dm-tags span { display: inline-flex; align-items: center; gap: 4px; padding: 6px 6px 6px 12px; border-radius: 999px; background: #e8f0fc; color: var(--cb-accent); font-size: .9rem; font-weight: 700; }
        .dm-tags button { display: inline-flex; width: 20px; height: 20px; align-items: center; justify-content: center; border: 0; border-radius: 50%; background: rgba(31,99,214,.14); color: var(--cb-accent); cursor: pointer; }
        .dm-auto { display: flex; align-items: flex-start; gap: 8px; margin: 24px 0 0; padding: 14px 16px; border-radius: 12px; background: #eefbf3; color: #166534; font-size: .9rem; font-weight: 600; line-height: 1.6; word-break: keep-all; }
        .dm-auto svg { flex: none; margin-top: 3px; }

        .dm-preview { overflow: hidden; }
        /* 넓은 화면 — 미리보기는 왼쪽(편집칸 + 글 설정) 높이에 맞춰 늘어나고, 넘치는 글은 안에서 스크롤한다.
           contain: size 로 미리보기 내용이 줄 높이를 키우지 않게 하고, 늘이기(stretch)로 왼쪽 높이를 채운다 */
        @media (min-width: 1024px) { .dm-preview { align-self: stretch; contain: size; min-height: 640px; display: flex; flex-direction: column; } .dm-preview-body { flex: 1 1 0; min-height: 0; overflow-y: auto; } }
        .dm-preview-bar { display: flex; align-items: center; gap: 6px; margin: 0; padding: 11px 16px; border-bottom: 1px solid var(--cb-line); background: var(--cb-soft); color: var(--cb-sub); font-size: .85rem; font-weight: 700; }
        .dm-preview-bar span { margin-left: auto; min-width: 0; padding: 4px 10px; border-radius: 999px; background: #fff; border: 1px solid var(--cb-line); color: var(--cb-muted); font-size: .78rem; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        /* 좁은 화면 — 편집과 미리보기 중 하나만 보인다 */
        @media (max-width: 1023px) {
          .dm--edit .dm-preview { display: none; }
          .dm--preview .dm-editor, .dm--preview .dm-settings, .dm--preview .dm-crumb { display: none; }
        }

        .dm-art { padding: 26px 20px 30px; }
        @media (min-width: 640px) { .dm-art { padding: 34px 36px 40px; } }
        .dm-art-cat { display: inline-block; margin: 0 0 12px; padding: 5px 12px; border-radius: 999px; background: #e8f0fc; color: var(--cb-accent); font-size: .82rem; font-weight: 800; }
        .dm-art h1 { margin: 0; font-size: clamp(1.45rem, 3vw, 1.9rem); line-height: 1.35; font-weight: 800; letter-spacing: -0.03em; word-break: keep-all; }
        .dm-art-meta { margin: 10px 0 0; color: var(--cb-muted); font-size: .88rem; }
        .dm-art-thumb { display: grid; align-content: center; gap: 10px; aspect-ratio: 16 / 9; margin: 22px 0 0; padding: 8% 9%; border-radius: 14px; }
        @media (min-width: 768px) { .dm-art-thumb { padding-left: 6.5%; padding-right: 6.5%; } } /* 넓은 화면에서는 글을 왼쪽으로 조금 당긴다 */
        .dm-art-thumb span { justify-self: start; padding: 5px 12px; border-radius: 999px; background: rgba(255,255,255,.75); font-size: .8rem; font-weight: 800; }
        .dm-art-thumb strong { font-size: clamp(1.2rem, 3.2vw, 1.8rem); line-height: 1.35; font-weight: 800; letter-spacing: -0.03em; word-break: keep-all; }
        .dm-art-thumb em { font-style: normal; font-size: .82rem; font-weight: 600; opacity: .75; }
        .dm-art-sum { margin: 24px 0 0; padding: 20px 22px; border-radius: 14px; background: #f1f6fe; border: 1px solid #dbe7fb; }
        .dm-art-sum b { display: block; margin-bottom: 8px; color: var(--cb-accent); font-size: .88rem; font-weight: 800; }
        .dm-art-sum p { margin: 0; font-weight: 600; line-height: 1.75; word-break: keep-all; }
        /* 핵심 포인트 — 줄 앞에 파란 점 (사이트 공통 스타일이 목록 기호를 지워서 직접 그린다) */
        .dm-art-sum ul { list-style: none; margin: 12px 0 0; padding: 0; display: grid; gap: 5px; color: var(--cb-sub); font-size: .95rem; line-height: 1.65; }
        .dm-art-sum li { position: relative; padding-left: 16px; }
        .dm-art-sum li::before { content: ''; position: absolute; left: 3px; top: .68em; width: 5px; height: 5px; border-radius: 50%; background: var(--cb-accent); }
        .dm-art-body h2, .dm-art-faq h2 { margin: 32px 0 10px; font-size: 1.25rem; font-weight: 800; letter-spacing: -0.02em; word-break: keep-all; }
        .dm-art-body p { margin: 14px 0 0; color: #2b313a; font-size: 1.02rem; line-height: 1.85; word-break: keep-all; white-space: pre-line; }
        .dm-art-body a { color: var(--cb-accent); text-decoration: underline; text-underline-offset: 3px; }
        .dm-art-body strong { font-weight: 800; color: var(--cb-text); }
        .dm-art-body ul { list-style: none; margin: 14px 0 0; padding: 0; display: grid; gap: 6px; color: #2b313a; font-size: 1.02rem; line-height: 1.75; }
        .dm-art-body li { position: relative; padding-left: 18px; word-break: keep-all; }
        .dm-art-body li::before { content: ''; position: absolute; left: 4px; top: .72em; width: 6px; height: 6px; border-radius: 50%; background: var(--cb-accent); }
        .dm-art-body blockquote { margin: 18px 0 0; padding: 4px 0 4px 16px; border-left: 3px solid var(--cb-accent); color: var(--cb-sub); font-size: 1.02rem; line-height: 1.8; word-break: keep-all; white-space: pre-line; }
        .dm-art-body figure { margin: 20px 0 0; }
        .dm-art-body figure img { display: block; width: 100%; height: auto; border-radius: 12px; }
        .dm-art-body figcaption { margin-top: 8px; color: var(--cb-muted); font-size: .86rem; text-align: center; }
        .dm-art-table { margin: 18px 0 0; overflow-x: auto; border: 1px solid var(--cb-line); border-radius: 12px; }
        .dm-art-table table { width: 100%; border-collapse: collapse; font-size: .95rem; }
        .dm-art-table th, .dm-art-table td { padding: 11px 14px; border-bottom: 1px solid var(--cb-line); text-align: left; line-height: 1.6; word-break: keep-all; }
        .dm-art-table th { background: var(--cb-soft); font-weight: 800; color: var(--cb-text); }
        .dm-art-table tr:last-child td { border-bottom: 0; }
        .dm-art-table td:first-child { font-weight: 700; white-space: nowrap; }
        .dm-art-faq > div { border-bottom: 1px solid var(--cb-line); }
        .dm-art-faq button { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; padding: 15px 2px; border: 0; background: none; font: inherit; font-size: 1rem; font-weight: 700; color: var(--cb-text); text-align: left; cursor: pointer; word-break: keep-all; }
        .dm-art-faq button svg { flex: none; color: var(--cb-muted); transition: transform .2s; }
        .dm-art-faq .is-open button svg { transform: rotate(180deg); }
        .dm-art-faq div p { margin: 0; padding: 0 2px 16px; color: var(--cb-sub); line-height: 1.75; word-break: keep-all; }
        .dm-art-tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 26px 0 0; }
        .dm-art-tags span { padding: 6px 12px; border-radius: 999px; background: var(--cb-soft); color: var(--cb-sub); font-size: .88rem; font-weight: 600; }
        .dm-art-src { margin: 26px 0 0; padding: 16px 18px; border-radius: 12px; border: 1px solid var(--cb-line); }
        .dm-art-src b { display: block; margin-bottom: 6px; font-size: .86rem; font-weight: 800; color: var(--cb-sub); }
        .dm-art-src ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; color: var(--cb-sub); font-size: .9rem; line-height: 1.6; }
        .dm-art-src li { position: relative; padding-left: 14px; }
        .dm-art-src li::before { content: ''; position: absolute; left: 2px; top: .7em; width: 4px; height: 4px; border-radius: 50%; background: var(--cb-muted); }
        .dm-art-rel { margin-top: 26px; }
        .dm-art-rel h2 { margin: 0 0 4px; font-size: 1.25rem; font-weight: 800; letter-spacing: -0.02em; }
        .dm-art-rel p { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 0; padding: 13px 2px; border-bottom: 1px solid var(--cb-line); font-weight: 700; word-break: keep-all; }
        .dm-art-rel p svg { flex: none; color: var(--cb-muted); }

        .dm-done { max-width: 820px; margin: 0 auto; padding: 36px clamp(12px, 3vw, 28px) 80px; display: grid; gap: 18px; }
        .dm-done-head { text-align: center; padding: 14px 0 6px; }
        .dm-done-icon { display: inline-flex; width: 60px; height: 60px; align-items: center; justify-content: center; border-radius: 50%; background: var(--cb-accent); color: #fff; animation: dmPop .5s cubic-bezier(.34,1.56,.64,1) both; }
        @keyframes dmPop { from { transform: scale(.4); opacity: 0; } to { transform: none; opacity: 1; } }
        .dm-done-head h1 { margin: 16px 0 8px; font-size: min(1.8rem, 6.4vw); font-weight: 800; letter-spacing: -0.03em; white-space: nowrap; }
        .dm-done-head p { margin: 0; color: var(--cb-sub); line-height: 1.7; word-break: keep-all; }
        .dm-done-head .dm-done-sched { display: inline-flex; align-items: center; gap: 6px; margin: 0 0 10px; padding: 6px 14px; border-radius: 999px; background: #fff4dc; color: #9a6a12; font-size: .9rem; font-weight: 700; }
        /* 칩 셋 — 모두 가장 긴 칩의 폭에 맞춘다 (폭을 내용만큼만 잡은 격자의 1fr 칸은 서로 같아진다). 넓은 화면은 한 줄에 셋 */
        .dm-made { list-style: none; margin: 18px auto 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; width: fit-content; max-width: 100%; }
        .dm-made li { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 9px 14px; border-radius: 999px; background: #eefbf3; color: #166534; font-size: .92rem; font-weight: 700; white-space: nowrap; }
        /* 휴대폰 — 위에 하나, 아래에 둘. 네 칸으로 나눠 칩마다 두 칸씩 쓰면 위의 하나도 아래 둘과 같은 폭으로 가운데에 온다 */
        @media (max-width: 560px) {
          .dm-made { grid-template-columns: repeat(4, 1fr); gap: 8px 6px; }
          .dm-made li { grid-column: span 2; padding: 9px 10px; font-size: .86rem; }
          .dm-made li:first-child { grid-column: 2 / 4; }
        }
        .dm-serp, .dm-done-art, .dm-cta { border: 1px solid var(--cb-line); border-radius: 16px; background: #fff; }
        .dm-serp { padding: 20px 22px; }
        .dm-serp-label { display: flex; align-items: center; gap: 6px; margin: 0 0 12px; color: var(--cb-sub); font-size: .88rem; font-weight: 700; }
        .dm-serp div { padding: 16px 18px; border-radius: 12px; background: var(--cb-soft); }
        .dm-serp small { display: block; color: var(--cb-muted); font-size: .84rem; }
        .dm-serp strong { display: block; margin: 4px 0; color: #1a0dab; font-size: 1.15rem; font-weight: 600; line-height: 1.4; word-break: keep-all; }
        .dm-serp div p { margin: 0; color: var(--cb-sub); font-size: .93rem; line-height: 1.65; word-break: keep-all; }
        .dm-serp em { display: block; margin-top: 10px; font-style: normal; color: var(--cb-muted); font-size: .8rem; line-height: 1.6; word-break: keep-all; }
        /* 마지막 상담 상자 — 파스텔 블루 그라데이션 (검은 바탕은 무거워 보여 바꿨다) */
        .dm-cta { padding: 38px 22px; text-align: center; background: linear-gradient(135deg, #dbe9ff 0%, #eaf2ff 50%, #f3f0ff 100%); border-color: #d5e3fa; color: var(--cb-text); }
        .dm-cta h2 { margin: 0; font-size: clamp(1.4rem, 3.4vw, 1.8rem); line-height: 1.38; font-weight: 800; letter-spacing: -0.03em; white-space: pre-line; }
        .dm-cta > p { margin: 12px 0 22px; color: var(--cb-sub); line-height: 1.7; word-break: keep-all; }
        /* 버튼 둘을 같은 폭으로 — 폭을 내용만큼만 잡은 두 칸 격자라 긴 쪽(왼쪽)에 오른쪽이 맞춰진다. 휴대폰에서는 위아래로 쌓아 화면 폭을 채운다 */
        .dm-cta > div { display: inline-grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        @media (max-width: 560px) { .dm-cta > div { display: grid; grid-template-columns: 1fr; } }
        .dm-cta-fill, .dm-cta-line { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 15px 24px; border-radius: 999px; font-weight: 700; font-size: 1.02rem; text-decoration: none; white-space: nowrap; }
        .dm-cta-fill { background: #1f63d6; color: #fff; }
        .dm-cta-fill:hover { background: #1852b5; }
        .dm-cta-line { border: 1.5px solid #c9d6ea; background: #fff; color: var(--cb-text); }
        .dm-cta-line svg { color: #16a34a; }
        .dm-cta .dm-cta-links { display: flex; justify-content: center; gap: 18px; margin: 22px 0 0; }
        .dm-cta-links button { display: inline-flex; align-items: center; gap: 5px; border: 0; background: none; font: inherit; font-size: .9rem; font-weight: 600; color: #6b7686; cursor: pointer; }
        .dm-cta-links button:hover { color: var(--cb-text); }

        .dm-bar { display: none; position: fixed; left: 0; right: 0; bottom: 0; z-index: 30; gap: 8px; padding: 10px 12px max(10px, env(safe-area-inset-bottom)); background: #fff; box-shadow: 0 -6px 20px rgba(17,20,24,.1); }
        @media (max-width: 1023px) { .dm-bar { display: grid; grid-template-columns: 1fr 1fr; } }
        .dm-bar button { display: inline-flex; align-items: center; justify-content: center; gap: 7px; height: 52px; border: 1.5px solid #d5d9df; border-radius: 14px; background: #fff; font: inherit; font-size: 1rem; font-weight: 700; color: var(--cb-text); cursor: pointer; }
        .dm-bar button.is-fill { border-color: var(--cb-accent); background: var(--cb-accent); color: #fff; }
        .dm-toast { position: fixed; left: 50%; bottom: 28px; z-index: 40; display: inline-flex; align-items: center; gap: 6px; margin: 0; padding: 12px 18px; border-radius: 999px; background: rgba(17,20,24,.88); color: #fff; font-size: .9rem; font-weight: 600; transform: translateX(-50%); white-space: nowrap; box-shadow: 0 8px 24px rgba(17,20,24,.2); }
        @media (max-width: 1023px) { .dm-toast { bottom: 92px; } }
        @media (prefers-reduced-motion: reduce) { .dm-done-icon { animation: none; } }
      `}</style>
    </div>
  )
}
