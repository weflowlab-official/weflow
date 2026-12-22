'use client'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { portfolios, categoryOrder, inCategory, type Portfolio } from '@/data/cases'
import { isNearby } from './CaseSlideshow'

const ROTATE_MS = 3500
// 사진마다 비율이 조금씩 달라(약 2.0~2.2:1) 중간값으로 고정하고 cover 로 채운다
const PHOTO_ASPECT = '2.05 / 1'

function PortfolioCard({ p, from }: { p: Portfolio; from?: string }) {
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)

  // 화면에 들어왔는지 — 안 보이는 카드는 돌리지 않는다.
  //
  // 목록에 카드가 마흔 개인데 전부 동시에 돌면, 스크롤해서 보지도 않은 카드까지
  // 3.5초마다 다음 사진을 받아 온다. 열어 두기만 해도 사진이 계속 내려오는 셈이다.
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => setOnScreen(e.isIntersecting),
      // 화면에 닿기 조금 전부터 준비시켜 스크롤하다 멈췄을 때 끊겨 보이지 않게 한다
      { rootMargin: '200px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // 사진 자동 전환 (마우스를 올리거나 화면 밖이면 멈춘다)
  useEffect(() => {
    if (hovered || !onScreen || p.images.length < 2) return
    const t = setInterval(() => setIndex(i => (i + 1) % p.images.length), ROTATE_MS)
    return () => clearInterval(t)
  }, [hovered, onScreen, p.images.length])

  return (
    <div
      ref={boxRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        borderRadius: 'var(--radius-2xl)',
        overflow: 'hidden',
        border: `1.5px solid ${hovered ? 'var(--accent)' : 'var(--border)'}`,
        background: 'var(--surface)',
        transition: 'border-color 0.2s',
      }}
    >
      {/* 사진 자리 — 겹쳐놓고 페이드로 전환 */}
      <div style={{ position: 'relative', width: '100%', aspectRatio: PHOTO_ASPECT, background: 'var(--surface-container)' }}>
        {p.images.map((src, i) =>
          !isNearby(i, index, p.images.length) ? null : (
            <Image
              key={src}
              src={src}
              alt={`${p.label ?? p.name} ${i + 1}번째 화면`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              priority={i === 0}
              style={{
                objectFit: 'cover',
                opacity: i === index ? 1 : 0,
                transition: 'opacity 0.6s ease',
              }}
            />
          ),
        )}

        {/* 어떤 플랜으로 만든 사례인지 — 가격표와 같은 이름을 쓴다.
            띄우지만 z-index는 올리지 않는다 (위를 덮은 카드 링크가 계속 눌려야 한다) */}
        <span
          className="footnote"
          style={{
            position: 'absolute',
            top: '0.8rem',
            left: '0.8rem',
            padding: '0.32rem 0.8rem',
            borderRadius: '9999px',
            fontWeight: 700,
            color: '#fff',
            background: 'var(--accent)',
            boxShadow: '0 4px 14px rgba(0,0,0,0.35)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          {p.plan}
        </span>

        {/* 현재 사진 표시 — 눌러서 바로 넘길 수도 있다 (카드 링크보다 위에 둔다) */}
        {p.images.length > 1 && (
          <div style={{
            position: 'absolute', bottom: '0.7rem', left: '50%', transform: 'translateX(-50%)',
            display: 'flex', gap: '0.35rem', zIndex: 3,
          }}>
            {p.images.map((src, i) => (
              <button
                key={src}
                onClick={() => setIndex(i)}
                aria-label={`${i + 1}번째 사진 보기`}
                style={{
                  width: i === index ? 18 : 6, height: 6, padding: 0,
                  borderRadius: '9999px', border: 'none', cursor: 'pointer',
                  background: i === index ? '#fff' : 'rgba(255,255,255,0.5)',
                  transition: 'width 0.3s, background 0.3s',
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* 설명 — 새 창으로 나간다는 뜻의 아이콘은 뺐다.
          지금은 카드를 누르면 사이트 안의 상세 페이지로 들어오기 때문이다. */}
      <div style={{ padding: '0.95rem 1.1rem' }}>
        <p className="subhead emphasized c-primary" style={{ margin: '0 0 0.2rem' }}>{p.name}</p>
        <p className="footnote c-muted" style={{ margin: 0 }}>{p.desc}</p>
      </div>

      {/* 카드 전체를 링크로 덮는다 — 사진 넘기는 점은 위(zIndex 3)에 있어 안 가로챈다.
          상세 내용이 있으면 상세 페이지로 보내 사이트 안에 머물게 하고,
          아직 없는 사례는 예전처럼 실제 사이트를 새 창으로 연다.
          참고용 샘플(placeholder)은 링크를 덮지 않아 눌리지 않는다. */}
      {p.placeholder ? null : p.detail ? (
        <Link
          href={from ? `/cases/${p.slug}?from=${encodeURIComponent(from)}` : `/cases/${p.slug}`}
          aria-label={`${p.label ?? p.name} 제작 사례 자세히 보기`}
          style={{ position: 'absolute', inset: 0, zIndex: 2 }}
        />
      ) : (
        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${p.label ?? p.name} 사이트 새 창에서 열기`}
          style={{ position: 'absolute', inset: 0, zIndex: 2 }}
        />
      )}
    </div>
  )
}

// 업종 칩 — '전체' + categoryOrder 전체 (사례가 아직 없는 업종도 노출) + 목록에 없는 업종이 사례에 있으면 뒤에 붙인다
const ALL = '전체'
// 금색 칩 — 웹블로그(제품 칩)와 병의원(주력 업종, 2026-12-22)을 금색으로 칠해 다른 칩과 구분한다
const GOLD_CHIPS = new Set(['웹블로그', '병의원'])
const rank = (c: string) => {
  const i = categoryOrder.indexOf(c)
  return i === -1 ? categoryOrder.length : i
}
const CATEGORIES = [
  ALL,
  ...Array.from(new Set([...categoryOrder, ...portfolios.flatMap(p => [p.category, ...(p.alsoIn ?? [])])])).sort(
    (a, b) => rank(a) - rank(b)
  ),
]

/** 주소의 cat 값이 아는 업종이면 그대로, 아니면 '전체' */
const validCategory = (cat?: string | null) => (cat && CATEGORIES.includes(cat) ? cat : ALL)

/** 실제 제작 사례 — 업종 칩으로 거르고, 한 줄에 두 칸(화면 반)씩 채운다 */
export default function PortfolioShowcase({ initialCategory }: { initialCategory?: string }) {
  // 서버가 주소(?cat=)에서 읽어 넘긴 업종으로 첫 화면부터 시작한다 — '전체'가 먼저 보이는 깜빡임이 없다
  const [active, setActive] = useState(() => validCategory(initialCategory))
  // 두 칩에 속한 사례(alsoIn)도 '전체'에서는 한 번만 나온다 — portfolios 에 한 번만 적혀 있어서다
  const filtered = active === ALL ? portfolios : portfolios.filter(p => inCategory(p, active))

  // 고른 칩을 주소(?cat=업종)에 남긴다 — 상세로 들어갔다 뒤로 가거나 '← 제작 사례'로 돌아와도 같은 칩이 열려 있게.
  // 브라우저가 이전 화면을 그대로 되살려 서버 값이 없을 때를 대비해, 그리기 전에 주소를 한 번 더 확인한다.
  useLayoutEffect(() => {
    const fromUrl = validCategory(new URLSearchParams(window.location.search).get('cat'))
    setActive(prev => (prev === fromUrl ? prev : fromUrl))
  }, [])
  const choose = (cat: string) => {
    setActive(cat)
    const url = new URL(window.location.href)
    if (cat === ALL) url.searchParams.delete('cat')
    else url.searchParams.set('cat', cat)
    window.history.replaceState(window.history.state, '', url)
  }

  return (
    <div>
      {/* 업종 칩 */}
      <div className="portfolio-chips">
        {CATEGORIES.map(cat => {
          const isActive = cat === active
          const isBlog = GOLD_CHIPS.has(cat)
          return (
            <button
              key={cat}
              onClick={() => choose(cat)}
              className={`subhead portfolio-chip${isBlog ? ' portfolio-chip--gold' : ''}${isBlog && isActive ? ' is-active' : ''}`}
              style={isBlog ? { flexShrink: 0, cursor: 'pointer', whiteSpace: 'nowrap', borderRadius: '9999px', fontWeight: 700 } : {
                flexShrink: 0,
                background: isActive ? 'var(--accent)' : 'var(--surface)',
                border: 'none',
                borderRadius: '9999px',
                cursor: 'pointer',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? 'var(--on-accent)' : 'var(--text-muted)',
                transition: 'all 0.18s ease',
                whiteSpace: 'nowrap',
              }}
            >
              {isBlog && !isActive ? <span className="portfolio-chip__gold">{cat}</span> : cat}
            </button>
          )
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="portfolio-grid">
          {filtered.map(p => (
            <PortfolioCard key={p.slug} p={p} from={active === ALL ? undefined : active} />
          ))}
        </div>
      ) : (
        /* 아직 공개 사례가 없는 업종 — 빈 화면 대신 견적 요청으로 잇는다 */
        <div
          style={{
            background: 'var(--surface)',
            border: '1.5px solid var(--border)',
            borderRadius: '16px',
            padding: '3rem 1.5rem',
            textAlign: 'center',
          }}
        >
          <p className="headline emphasized c-primary" style={{ margin: '0 0 0.5rem' }}>
            {active} 사례는 공개 준비 중입니다
          </p>
          <p className="footnote c-muted" style={{ margin: 0, lineHeight: 1.7, wordBreak: 'keep-all' }}>
            견적을 요청해 주시면 유사 업종 시안과 함께 안내드릴게요.
          </p>
        </div>
      )}

      <style>{`
        .portfolio-chips {
          display: flex;
          gap: 0.4rem;
          flex-wrap: wrap;
          margin-bottom: 1.25rem;
        }
        .portfolio-chip { padding: 0.4rem 1rem; }
        /* 웹블로그 칩 — 사이트 금색(.c-gold 와 같은 #b8976b · #c9a262).
           고르기 전: 연한 금색 바탕 + 금색 테두리, 글씨에 금장 광택이 좌우로 오간다.
           고르면: 한 가지 금색 바탕에 흰 글씨 (그라데이션을 쓰면 칩 양 끝 색이 달라 보여 단색으로 둔다) */
        .portfolio-chip--gold {
          background: #fffaf0;
          border: 1.5px solid #c9a262;
          color: #a8823f;
          transition: background 0.18s ease, box-shadow 0.18s ease;
        }
        .portfolio-chip--gold:hover { background: #fbf1dc; }
        .portfolio-chip__gold {
          display: inline-block;
          background: linear-gradient(110deg, #a8823f 0%, #c9a262 41%, #fff3d0 50%, #c9a262 59%, #a8823f 100%);
          background-size: 250% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: chipGoldSheen 1.8s ease-in-out infinite alternate;
        }
        @keyframes chipGoldSheen {
          from { background-position: 100% center; }
          to { background-position: 0% center; }
        }
        .portfolio-chip--gold.is-active {
          background: #c4a062;
          border-color: #c4a062;
          color: #fff;
          box-shadow: 0 4px 12px rgba(201, 162, 98, 0.35);
        }
        @media (prefers-reduced-motion: reduce) {
          .portfolio-chip__gold { animation: none; }
        }
        /* 모바일 — 한 줄에 네 개씩 같은 폭으로. 가장 긴 이름(헬스/피트니스 · 웨딩/스튜디오)이 칸에 들어가도록
           글씨를 화면 폭에 맞춰 줄이고 좌우 여백을 거의 없앤다 (360px 폰에서 칸 폭 약 77px, 글씨 약 11px) */
        @media (max-width: 768px) {
          .portfolio-chips {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 0.4rem;
          }
          .portfolio-chip {
            min-width: 0;
            padding: 0.5rem 0.15rem;
            font-size: min(3.1vw, 0.8rem);
            letter-spacing: -0.02em;
            text-align: center;
          }
        }
        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.1rem;
          align-items: start;
        }
        @media (max-width: 768px) {
          .portfolio-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}
