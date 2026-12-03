// 전체글보기 페이지 (/posts). 빵부스러기 > "전체 콘텐츠" 제목 > 카테고리 탭 > 최신순 카드 그리드 + View more
// 탭은 각 주제 페이지(/slug)로 이동한다 (카테고리 페이지와 동일).
import type { Metadata } from "next";
import { getAllPosts, getCategories } from "@/blog/lib/payload";
import { Breadcrumb } from "@/blog/components/ui/Breadcrumb";
import { PageTitle } from "@/blog/components/posts/PageTitle";
import { CategoryTabs } from "@/blog/components/posts/CategoryTabs";
import { PostBrowser } from "@/blog/components/posts/PostBrowser";

// 최대 1분에 한 번 다시 생성 (예약 발행 글 반영)
// 하루 — 글을 저장하면 저장 훅(blog/lib/revalidate.ts)이 바로 다시 만들어 주므로 시간 주기는 훅이 못 돈 경우의 안전망일 뿐이다.
// 전에는 60초였는데, 검색 로봇이 계속 들르면서 1분마다 글 전체를 DB 에서 다시 읽어 Neon 전송량이 하루 600MB 꼴로 찼다 (2026-12-03). 1시간으로도 한 달 1.5GB 꼴이라 하루로 늘렸다
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "전체 콘텐츠",
  description: "모든 카테고리의 글을 최신순으로 모았습니다.",
  alternates: { canonical: "/blog/posts" },
};

export default async function PostsPage() {
  // getAllPosts 는 발행일 내림차순(최신순)으로 돌려준다
  const [categories, posts] = await Promise.all([getCategories(), getAllPosts()]);

  return (
    <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-site-4xl py-12 md:py-16">
      <Breadcrumb items={[{ label: "홈", href: "/blog" }, { label: "전체 콘텐츠" }]} />
      <PageTitle title="전체 콘텐츠" />

      {/* 탭: 전체(현재) + 각 주제 페이지로 이동 (카테고리 페이지와 같은 동작) */}
      {/* 탭(왼쪽) + 정렬 드롭박스(오른쪽) + 목록 */}
      <PostBrowser posts={posts} tabs={<CategoryTabs basePath="/blog/posts" categories={categories} mode="path" />} />
    </div>
  );
}

