// /sitemap.xml 을 만들어 주는 파일 (빌드 시 생성).
// 검색엔진에 공개 페이지 목록과 각 페이지의 중요도·갱신 주기를 넘긴다.
import type { MetadataRoute } from 'next'
import { portfolios } from '@/data/cases'

const BASE = 'https://weflowlab.kr'

/** 사례 상세 페이지들의 갱신일 — 사례 내용을 고쳤을 때 이 날짜만 올리면 된다 */
const CASES_UPDATED = '2027-01-01' // 01-01: 사례 상세마다 검색 설명(업종·플랜·기능)·경로 정보를 넣고 제작기 카드를 붙였다

/**
 * updated 는 그 페이지 내용을 실제로 고친 날짜다 (YYYY-MM-DD).
 *
 * 배포 시각을 그대로 쓰면 한 페이지만 고쳐도 열 페이지가 전부 "방금 바뀜"으로 나가고,
 * 그런 사이트맵을 몇 번 보면 검색엔진이 lastmod 자체를 믿지 않는다.
 * 그러니 페이지 내용을 의미 있게 고쳤을 때만 그 줄의 날짜를 손으로 올린다.
 * (오타 수정·색상 변경처럼 내용이 그대로면 굳이 안 올려도 된다)
 */
const paths: {
  path: string
  updated: string
  priority: number
  freq: MetadataRoute.Sitemap[number]['changeFrequency']
}[] = [
  // 10-04~06 리뉴얼: 메인·사례·왜 WEFLOW·회사소개·사이트 점검 본문을 새로 짜고 플랜을 LANDING·BRAND·SIGNATURE 로 바꿨다.
  // 날짜가 9월에 멈춰 있어 검색엔진이 바뀐 줄 몰랐다 — 각 페이지를 실제로 마지막에 고친 날로 올린다
  // (10-12: /pricing 공유 이미지를 새 가격으로, /benefits 광고 카드 세 장을 지금 혜택으로 바꿨다)
  // 2027-01-01: 10~11월 날짜에 멈춰 있던 줄을 git 기록으로 다시 맞췄다. 광고 추적·완료 주소처럼 화면 내용이 그대로인 변경은 세지 않았다
  // 12-28: 메인 제작 사례 칸과 웹블로그 사례 칸을 정리했다
  { path: '', updated: '2026-12-28', priority: 1.0, freq: 'weekly' },
  //
  // 09-14: 아래 아홉 줄이 한꺼번에 올라간 건 배포 시각을 찍어서가 아니다.
  // 이날 검색 결과에 나가는 그림을 전 페이지에 새로 달았다 —
  //  - /service·/difference·/benefits 는 페이지 전용 캐러셀 카드 다섯 장씩
  //  - 나머지 여섯 페이지는 페이지별 og 이미지 (그전에는 og:image 가 아예 없었다)
  // 검색 결과에 보이는 것이 실제로 바뀐 페이지들이라 날짜를 올린다.
  //
  // 10-04: 서비스 안내(/service)를 WEFLOW 혜택(/benefits)으로 합쳤다 — /service 는 /benefits 로 넘어가므로
  // 목록에서 빼고, 그 자리(우선순위 0.9 · 주 단위)를 /benefits 가 이어받는다
  // 12-11: 유지보수 문구를 '오픈 후 요청 대응'으로, 월 운영관리 안내를 뺐다 (/pricing 도 같은 날)
  { path: '/benefits', updated: '2026-12-11', priority: 0.9, freq: 'weekly' },
  { path: '/difference', updated: '2026-10-05', priority: 0.8, freq: 'monthly' },
  // 10-04: 랜딩페이지 섹션과 자주 묻는 질문을 내리면서 검색 설명을 본문에 맞게 다시 썼다
  { path: '/guide', updated: '2026-10-05', priority: 0.8, freq: 'monthly' },
  { path: '/pricing', updated: '2026-12-11', priority: 0.9, freq: 'weekly' },
  // 12-28: KPSC 사례를 내리고 샘플 사례를 정리했다 (12-22 전주푸른안과 추가)
  { path: '/cases', updated: '2026-12-28', priority: 0.8, freq: 'weekly' },
  { path: '/about', updated: '2026-10-05', priority: 0.7, freq: 'monthly' },
  // 10-04: 이름을 '무료 상담 신청'에서 '맞춤 견적 받기'로 바꾸면서 검색 제목·설명도 같이 바꿨다
  // 12-02: 지출 예산 구간을 병의원 폼과 맞추고 선택 칸으로 바꿨다
  { path: '/diagnosis', updated: '2026-12-02', priority: 0.8, freq: 'monthly' },
  { path: '/check', updated: '2026-10-04', priority: 0.8, freq: 'monthly' },
  // 10-26: 병의원 웹블로그 안내(/clinic-blog)를 넣는다 — 메인 메뉴 '병의원 전문'으로 열린다.
  // 업종 공통 '웹블로그란?'(/webblog)은 메뉴에서 내렸고 내용이 웹블로그(/blog) 메인으로 옮겨가 목록에서 뺐다 (페이지는 주소로만 접근 가능).
  // 웹블로그(/blog)와 글들은 따로 /blog/sitemap.xml 이 맡는다
  // 11-18: 제작 사례·시작 가격·무료 진단·관리자페이지 체험을 넣었다. 병원 홈페이지 무료 진단(/clinic-blog/check)도 검색에 올린다 (체험판 /clinic-blog/demo 는 noindex 라 뺀다)
  // 11-20: 섹션 순서를 다시 짜고 제작 플랜·가격 안내, 'WEFLOW여야만 하는 이유' 카드, 간편 견적을 넣었다. 진단 페이지는 검색 제목·설명을 '무료 진단'으로 맞췄다
  // 12-11: 월 운영관리 안내를 빼고 FAQ를 고쳤다 (12-07 '웹블로그가 뭐예요'·HOW IT WORKS 섹션 추가)
  { path: '/clinic-blog', updated: '2026-12-11', priority: 0.9, freq: 'monthly' },
  { path: '/clinic-blog/check', updated: '2026-11-20', priority: 0.7, freq: 'monthly' },
  // /booking 은 메뉴에서 내리면서 검색 노출도 뺐다 — 페이지는 주소로만 접근 가능
]

/**
 * 제작 사례 상세(/cases/[slug]) — 내용이 채워진 사례만 자동으로 붙는다.
 * 사례를 추가하면 사이트맵에도 따라 들어오므로 이 파일을 손댈 필요가 없다.
 */
const casePaths = portfolios
  .filter(p => p.detail)
  .map(p => ({
    path: `/cases/${p.slug}`,
    updated: CASES_UPDATED,
    priority: 0.7,
    freq: 'monthly' as const,
  }))

// 위 목록을 sitemap 항목으로 변환한다 (관리자 /admin 은 애초에 넣지 않는다)
export default function sitemap(): MetadataRoute.Sitemap {
  return [...paths, ...casePaths].map(({ path, updated, priority, freq }) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(`${updated}T00:00:00Z`),
    changeFrequency: freq,
    priority,
  }))
}