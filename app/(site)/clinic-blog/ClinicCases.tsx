'use client'
import { useState } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * 제작 사례 — 히어로 바로 아래. 실제로 운영 중인 병원 웹블로그를 화면 여러 장의 슬라이더로 보여 준다.
 * 웹블로그 메인(/blog)의 'WEFLOW가 만든 웹블로그'(blog/components/home/WebBlogCasesSection.tsx)와 같은 방식:
 * 사진은 저절로 끝없이 넘어가고 커서를 올리면 멈춘다. 사진이나 이름 줄을 누르면 그 웹블로그가 새 창으로 열린다.
 * 병의원 페이지라 병원 사례만 싣는다 — 사례가 늘면 CASES 에 더하면 된다. PC 는 두 장 나란히.
 * 사례 아래 가운데 '실제 사례 더보기' — 제작 사례 목록(/cases)을 새 탭으로 연다.
 */

// label: 사진·링크 설명에 이름 대신 쓸 말 (모두의안과 — data/cases.ts 의 label 참고)
// images: 따로 고른 사진 목록 — 있으면 image/count 대신 이 순서대로 쓴다 (전주푸른안과: 홈페이지 25장 + 웹블로그 5장)
type Case = { name: string; label?: string; category: string; desc: string; href: string; image: string; count: number; images?: string[] }

// 사진: public/images/cases/webblog/{image}-01.webp ~ 순서대로 (웹블로그 메인과 같은 파일)
const CASES: Case[] = [
  {
    name: '모두의안과',
    label: '포트폴리오',
    category: '병의원 · 안과 웹블로그',
    desc: '의료진이 직접 쓰는 안과 지식 가이드',
    href: 'https://modooeyeblog.kr/',
    image: 'eyeclinic',
    count: 7,
  },
  {
    name: '전주푸른안과',
    category: '병의원 · 안과 홈페이지 + 웹블로그',
    desc: '홈페이지와 의료진이 직접 쓰는 웹블로그를 한 주소로',
    href: 'https://jjpureun.co.kr/',
    image: 'pureun',
    count: 30,
    images: [
      '/images/cases/cases-pureun/cases-pureun-01.webp',
      '/images/cases/cases-pureun/cases-pureun-02.webp',
      '/images/cases/cases-pureun/cases-pureun-03.webp',
      '/images/cases/cases-pureun/cases-pureun-04.webp',
      '/images/cases/cases-pureun/cases-pureun-05.webp',
      '/images/cases/cases-pureun/cases-pureun-06.webp',
      '/images/cases/cases-pureun/cases-pureun-07.webp',
      '/images/cases/cases-pureun/cases-pureun-08.webp',
      '/images/cases/cases-pureun/cases-pureun-09.webp',
      '/images/cases/cases-pureun/cases-pureun-10.webp',
      '/images/cases/cases-pureun/cases-pureun-11.webp',
      '/images/cases/cases-pureun/cases-pureun-12.webp',
      '/images/cases/cases-pureun/cases-pureun-13.webp',
      '/images/cases/cases-pureun/cases-pureun-14.webp',
      '/images/cases/cases-pureun/cases-pureun-15.webp',
      '/images/cases/cases-pureun/cases-pureun-16.webp',
      '/images/cases/cases-pureun/cases-pureun-17.webp',
      '/images/cases/cases-pureun/cases-pureun-18.webp',
      '/images/cases/cases-pureun/cases-pureun-19.webp',
      '/images/cases/cases-pureun/cases-pureun-20.webp',
      '/images/cases/cases-pureun/cases-pureun-21.webp',
      '/images/cases/cases-pureun/cases-pureun-22.webp',
      '/images/cases/cases-pureun/cases-pureun-23.webp',
      '/images/cases/cases-pureun/cases-pureun-24.webp',
      '/images/cases/cases-pureun/cases-pureun-25.webp',
      '/images/cases/webblog/pureun-01.webp',
      '/images/cases/webblog/pureun-02.webp',
      '/images/cases/webblog/pureun-03.webp',
      '/images/cases/webblog/pureun-04.webp',
      '/images/cases/webblog/pureun-05.webp',
    ],
  },
]

function CaseCard({ c }: { c: Case }) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null)
  const [index, setIndex] = useState(0)
  const srcs = c.images ?? Array.from({ length: c.count }, (_, i) => `/images/cases/webblog/${c.image}-${String(i + 1).padStart(2, '0')}.webp`)

  return (
    <div className="cc-card">
      {/* 커서가 화살표 위에 있을 때도 멈춰 있도록 Swiper 가 아니라 바깥 상자에서 멈춘다 */}
      <div
        className="cc-frame"
        onMouseEnter={() => swiper?.autoplay?.pause()}
        onMouseLeave={() => swiper?.autoplay?.resume()}
      >
        <Swiper
          modules={[Autoplay]}
          loop
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          onSwiper={setSwiper}
          onSlideChange={s => setIndex(s.realIndex)}
        >
          {srcs.map((src, i) => (
            <SwiperSlide key={src}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" draggable={false} aria-label={`${c.label ?? c.name + ' 웹블로그'} 새 창으로 열기`} className="cc-shot">
                <Image
                  src={src}
                  alt={`${c.label ?? c.name + ' 웹블로그'} 화면 ${i + 1}`}
                  fill
                  sizes="(min-width: 960px) 560px, 100vw"
                  draggable={false}
                  style={{ objectFit: 'cover', objectPosition: 'top' }}
                />
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
        <button type="button" aria-label="이전 화면" onClick={() => swiper?.slidePrev()} className="cc-nav cc-nav--prev">
          <ChevronLeft size={20} />
        </button>
        <button type="button" aria-label="다음 화면" onClick={() => swiper?.slideNext()} className="cc-nav cc-nav--next">
          <ChevronRight size={20} />
        </button>
        <span className="cc-count">{index + 1} / {srcs.length}</span>
      </div>
      <a href={c.href} target="_blank" rel="noopener noreferrer" className="cc-info">
        <span>
          <em>{c.category}</em>
          <strong>{c.name}</strong>
          <small>{c.desc}</small>
        </span>
      </a>
    </div>
  )
}

export default function ClinicCases() {
  return (
    <section id="cases" className="cc" aria-labelledby="cc-title">
      <div className="cb-wrap">
        <p className="cb-chapter">CASES</p>
        <h2 id="cc-title" className="cb-h2">WEFLOW가 만든 <br className="cb-mo" />실제 제작 사례</h2>
        <div className="cc-list">
          {CASES.map(c => <CaseCard key={c.name} c={c} />)}
        </div>
        <a href="/cases" target="_blank" rel="noopener noreferrer" className="cc-more">
          실제 사례 더보기 <ArrowUpRight size={17} />
        </a>
      </div>

      <style>{`
        .cc { padding: 88px 0 96px; text-align: center; border-top: 1px solid var(--cb-line); }
        @media (min-width: 960px) { .cc { padding: 120px 0 140px; } }
        /* minmax(0, 1fr) + min-width: 0 — 없으면 슬라이더(Swiper)가 사진 전체 폭만큼 칸을 밀어내 화면 밖으로 커진다 */
        .cc-list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; max-width: 1160px; margin: 44px auto 0; text-align: left; }
        @media (min-width: 960px) { .cc-list { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px; } }
        .cc-card { min-width: 0; }
        .cc-frame .swiper { width: 100%; }
        .cc-frame { position: relative; overflow: hidden; border-radius: 16px; border: 1px solid var(--cb-line); background: var(--cb-soft); box-shadow: 0 24px 60px rgba(17,20,24,.08); }
        .cc-shot { position: relative; display: block; aspect-ratio: 2 / 1; }
        .cc-nav { position: absolute; top: 50%; z-index: 2; width: 38px; height: 38px; display: flex; align-items: center; justify-content: center; transform: translateY(-50%); border: 0; border-radius: 50%; background: rgba(255,255,255,.92); color: var(--cb-text); box-shadow: 0 4px 14px rgba(17,20,24,.16); cursor: pointer; transition: background .15s, color .15s; }
        .cc-nav:hover { background: var(--cb-accent); color: #fff; }
        .cc-nav--prev { left: 10px; }
        .cc-nav--next { right: 10px; }
        .cc-count { position: absolute; right: 10px; bottom: 10px; z-index: 2; padding: 3px 9px; border-radius: 999px; background: rgba(17,20,24,.6); color: #fff; font-size: .78rem; font-weight: 700; }
        /* 이름 줄 — 병원 정보. 줄 전체가 링크 */
        .cc-info { display: flex; align-items: center; gap: 16px; margin-top: 18px; padding: 0 4px; color: var(--cb-text); text-decoration: none; }
        .cc-info span { display: grid; gap: 2px; min-width: 0; }
        .cc-info em { font-style: normal; font-size: .9rem; font-weight: 700; color: var(--cb-accent); }
        .cc-info strong { font-size: 1.3rem; font-weight: 800; letter-spacing: -0.02em; }
        .cc-info small { font-size: .95rem; color: var(--cb-sub); }
        .cc-info:hover strong { color: var(--cb-accent); }
        /* 사례 아래 가운데 — 제작 사례 목록으로 */
        .cc-more { display: inline-flex; align-items: center; gap: 6px; margin-top: 48px; padding: 14px 26px; border-radius: 999px; border: 1.5px solid var(--cb-text); background: #fff; color: var(--cb-text); font-size: 1rem; font-weight: 700; text-decoration: none; white-space: nowrap; transition: border-color .15s, color .15s; }
        .cc-more:hover { border-color: var(--cb-accent); color: var(--cb-accent); }
        @media (max-width: 560px) { .cc-nav { width: 32px; height: 32px; } }
      `}</style>
    </section>
  )
}
