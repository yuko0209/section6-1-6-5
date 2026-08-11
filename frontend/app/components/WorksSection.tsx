import { prisma } from "@/lib/prisma";
import Reveal from "./Reveal";

type Work = {
  id: number;
  title: string;
  detail: string | null;
};

/**
 * detail は「1行目が概要、2行目以降が担当・技術などの補足」という決まりで書く。
 * 管理画面のプレースホルダーにも同じ説明を出している。
 */
function splitDetail(detail: string | null): {
  summary: string | null;
  meta: string[];
} {
  if (!detail) return { summary: null, meta: [] };

  const lines = detail
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");

  return { summary: lines[0] ?? null, meta: lines.slice(1) };
}

export default async function WorksSection() {
  let works: Work[] = [];

  try {
    works = await prisma.work.findMany({ orderBy: { createdAt: "desc" } });
  } catch (error) {
    console.error("Works fetch failed:", error);
  }

  // 登録がないうちはセクションごと出さない（空の枠を見せない）
  if (works.length === 0) return null;

  return (
    <section id="works" className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-6">
        <Reveal>
          <div className="reveal-item">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-brand-500">
              Works
            </p>

            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-tight tracking-[-0.01em] text-ink">
              Selected work
            </h2>

            <div className="mt-6 h-px w-10 bg-brand-300" />
          </div>
        </Reveal>

        <Reveal>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {works.map((work, index) => {
              const { summary, meta } = splitDetail(work.detail);

              return (
                <li
                  key={work.id}
                  style={
                    {
                      "--reveal-delay": `${index * 120}ms`,
                    } as React.CSSProperties
                  }
                  className="reveal-item flex h-full flex-col rounded-lg bg-brand-50 p-6 ring-1 ring-brand-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-24px_rgba(191,58,104,0.4)] hover:ring-brand-200 sm:p-8"
                >
                  <h3 className="font-display text-2xl font-normal tracking-[-0.01em] text-ink sm:text-3xl">
                    {work.title}
                  </h3>

                  {summary && (
                    <p className="mt-4 text-base leading-[1.9] text-ink-muted">
                      {summary}
                    </p>
                  )}

                  {meta.length > 0 && (
                    <dl className="mt-6 space-y-1.5 border-t border-brand-200 pt-5 text-sm text-ink-muted">
                      {meta.map((line) => (
                        <dd key={line}>{line}</dd>
                      ))}
                    </dl>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
