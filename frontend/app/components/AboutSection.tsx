import Image from "next/image";
import { prisma } from "@/lib/prisma";
import Reveal from "./Reveal";
import { ArrowUpRight, CodeBrackets, GitHubMark } from "./Icons";
import { GITHUB_PROFILE_URL, GITHUB_REPO_URL } from "../lib/links";

type Achievement = {
  id: number;
  title: string;
  createdAt: Date;
};

type Skill = {
  id: number;
  name: string;
  createdAt: Date;
};

/**
 * 管理画面では複数行をまとめて1レコードに入力できるため、
 * 改行で分割して1件ずつの項目に開く。
 */
function toLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");
}

export default async function AboutSection() {
  let profile: {
    name: string;
    title: string | null;
    bio: string;
    imageUrl: string | null;
  } = {
    name: "Yuko Takada",
    title: "Frontend Engineer",
    bio: "プロフィール情報を取得できませんでした。",
    imageUrl: "/profile.jpg",
  };

  let achievements: Achievement[] = [];
  let skills: Skill[] = [];

  try {
    const data = await prisma.profile.findFirst();
    if (data) {
      profile = { ...profile, ...data };
    }
  } catch (error) {
    console.error("Profile fetch failed:", error);
  }

  try {
    achievements = await prisma.achievement.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Achievements fetch failed:", error);
  }

  try {
    skills = await prisma.skill.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Skills fetch failed:", error);
  }

  const achievementItems = achievements.flatMap((a) => toLines(a.title));
  const skillItems = skills.flatMap((s) => toLines(s.name));

  // 肩書きは英字のセリフ体で 2 行に組む。単語が増えても崩れないよう分割する。
  const titleWords = (profile.title ?? "").split(/\s+/).filter(Boolean);

  return (
    <div className="grid gap-0 md:grid-cols-[minmax(0,56fr)_minmax(0,44fr)] md:items-start">
      {/*
        テキストカード（md 以上では左）。
        右にはみ出させて写真に重ねる。重なりの分だけ写真の見え幅が減るので、
        画面幅に応じて 2rem → 4rem → 6rem と段階的に広げる。
        DOM ではカードを先に置いたまま、スマホでは order で写真を先に見せる。
        読み上げ順は常にカードが先になる。
      */}
      <Reveal className="relative z-10 order-2 -mt-8 md:order-1 md:mt-0 md:-mr-8 lg:-mr-16 xl:-mr-24">
        <div className="reveal-item rounded-lg bg-white p-6 shadow-[0_24px_60px_-24px_rgba(191,58,104,0.28)] ring-1 ring-brand-100 sm:p-8 lg:p-12">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-brand-500">
            About me
          </p>

          {/*
            名前と肩書きはひとつの見出しにまとめる。
            名前は字間を広げた小さめのサンセリフ、肩書きは大きなセリフ体にして、
            サイズではなく書体と字間で階層をつける。
          */}
          <h1 className="mt-5">
            <span className="block text-base tracking-[0.2em] text-ink sm:text-lg">
              {profile.name}
            </span>
            <span className="mt-3 block font-display text-[clamp(2.5rem,5vw,4rem)] font-light leading-[0.98] tracking-[-0.01em] text-ink">
              {titleWords.map((word) => (
                <span key={word} className="block">
                  {word}
                </span>
              ))}
            </span>
          </h1>

          <div className="mt-6 h-px w-10 bg-brand-300" />

          <p className="mt-6 whitespace-pre-line text-base leading-[1.9] text-ink-muted sm:text-lg">
            {profile.bio}
          </p>

          {/* GitHub 導線。サイト内でここ1箇所に集約している。 */}
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-8">
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 self-start text-sm text-ink transition-colors hover:text-brand-600"
            >
              <GitHubMark className="h-5 w-5" />
              <span className="link-underline">@yuko0209</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 self-start text-sm text-ink transition-colors hover:text-brand-600"
            >
              <CodeBrackets className="h-5 w-5" />
              <span className="link-underline">このサイトのソースコード</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Achievements */}
          <section className="mt-14" aria-labelledby="achievements-heading">
            <h2
              id="achievements-heading"
              className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-brand-500"
            >
              Achievements
            </h2>

            {achievementItems.length === 0 ? (
              <p className="mt-5 text-sm text-ink-muted">準備中…</p>
            ) : (
              <ul className="mt-5 space-y-3.5">
                {achievementItems.map((item, index) => (
                  <li
                    key={item}
                    style={
                      {
                        "--reveal-delay": `${index * 60}ms`,
                      } as React.CSSProperties
                    }
                    className="reveal-item relative pl-5 text-base leading-relaxed text-ink-muted before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Skills（Achievements とは細い罫線で区切り、上下の余白を変えてリズムをつける） */}
          <section
            className="mt-16 border-t border-brand-100 pt-10"
            aria-labelledby="skills-heading"
          >
            <h2
              id="skills-heading"
              className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-brand-500"
            >
              Skills
            </h2>

            {skillItems.length === 0 ? (
              <p className="mt-5 text-sm text-ink-muted">準備中…</p>
            ) : (
              <ul className="mt-5 flex flex-wrap gap-2">
                {skillItems.map((item, index) => (
                  <li
                    key={item}
                    style={
                      {
                        "--reveal-delay": `${index * 40}ms`,
                      } as React.CSSProperties
                    }
                    className="reveal-item cursor-default rounded-full bg-brand-50 px-3.5 py-1.5 text-sm text-brand-700 ring-1 ring-brand-200 transition-all duration-300 hover:-translate-y-px hover:bg-brand-100 hover:ring-brand-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </Reveal>

      {/*
        写真（md 以上では右、スマホでは先頭）。
        md 以上は縦 600px 前後の自然な比率。スマホでは高さを 45vh で頭打ちにして、
        肩書きと bio がファーストビューに収まるようにする（顔が残る位置で切り抜く）。
        md 未満ではこの下端にカードが食い込み、重なりの意匠を保つ。
      */}
      <div className="group relative order-1 mx-auto w-full max-w-sm overflow-hidden rounded-lg shadow-[0_24px_60px_-28px_rgba(191,58,104,0.45)] md:order-2 md:mx-0 md:mt-10 md:max-w-none lg:mt-12">
        <Image
          src={profile.imageUrl ?? "/profile.jpg"}
          alt={`${profile.name} のプロフィール写真`}
          width={600}
          height={800}
          priority
          sizes="(min-width: 768px) 40vw, (min-width: 640px) 24rem, 100vw"
          className="h-auto max-h-[45vh] w-full object-cover object-[50%_20%] transition-transform duration-900 ease-out will-change-transform group-hover:scale-[1.03] md:max-h-none md:object-center"
        />
      </div>
    </div>
  );
}
