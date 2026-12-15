// 웹블로그 견적 신청 완료 카드 — 완료 주소(/blog/success)와, 완료 주소로 넘기지 않는 경우의 폼 자리(InquiryForm)가 같이 쓴다.
import { IconCheck } from "@tabler/icons-react";

export function InquiryDone({ name }: { name?: string }) {
  return (
    <div role="status" className="rounded-[20px] border border-neutral-200 bg-white px-6 py-12 text-center shadow-[0_12px_40px_0_var(--brand-primary-10)] md:px-10 md:py-16">
      <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary text-white">
        <IconCheck className="size-8" stroke={3} />
      </span>
      <h3 className="mt-5 text-xl font-bold text-foreground md:text-2xl">{name ? `${name}님, ` : ""}신청이 접수됐어요</h3>
      <p className="mt-2 text-base leading-relaxed text-neutral-600">
        남겨 주신 연락처로
        <br />
        담당자가 확인 후 직접 연락드릴게요.
      </p>
      {/* 지금 어디쯤인지 — 신청은 끝났고, 다음은 담당자 연락 */}
      <ol className="mx-auto mt-8 flex max-w-sm justify-between text-sm">
        {["신청 완료", "담당자 연락", "맞춤 구성 안내"].map((t, i) => (
          <li key={t} className={`flex flex-col items-center gap-1.5 ${i === 0 ? "text-primary" : i === 1 ? "font-semibold text-foreground" : "text-neutral-400"}`}>
            <b className={`flex size-8 items-center justify-center rounded-full text-sm ${i === 0 ? "bg-primary text-white" : i === 1 ? "border-2 border-primary text-primary" : "border border-neutral-300"}`}>
              {i === 0 ? "✓" : i + 1}
            </b>
            {t}
          </li>
        ))}
      </ol>
    </div>
  );
}
