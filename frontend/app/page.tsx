import Link from "next/link";
import AboutSection from "./components/AboutSection";
import Reveal from "./components/Reveal";
import WorksSection from "./components/WorksSection";
import { ArrowUpRight } from "./components/Icons";

/**
 * 本番ではビルド時に静的生成されるため、管理画面で更新しても
 * 再デプロイするまで反映されない。60秒ごとに作り直して追従させる。
 */
export const revalidate = 60;

export default function Home() {
  return (
    <>
      <section
        id="about"
        className="relative overflow-hidden bg-linear-to-b from-brand-50 to-white py-14 sm:py-20 lg:py-24"
      >
        {/*
          背景装飾の縦組みテキスト。絶対配置なのでレイアウトの幅は奪わない。
          読み上げ・選択の対象外にし、lg 未満では非表示。
        */}
        <span
          aria-hidden="true"
          className="decorative pointer-events-none absolute -top-6 left-0 hidden w-[15%] justify-center text-center text-[clamp(6rem,10vw,11rem)] font-extrabold leading-[0.8] tracking-widest text-neutral-400/25 [writing-mode:vertical-rl] lg:flex"
        >
          CREATOR
        </span>

        {/* 装飾と重ならないよう、lg 以上では左に 18% の余白を確保する */}
        <div className="relative mx-auto w-full max-w-7xl px-6 lg:pl-[18%] lg:pr-10">
          <AboutSection />
        </div>
      </section>

      <WorksSection />

      {/* Contact。上に大きな余白を取り、内側は密に詰めて緩急をつける。 */}
      <section className="bg-white pb-24 pt-8 sm:pb-32 lg:pb-40">
        <Reveal>
          <div className="reveal-item mx-auto flex w-full max-w-7xl flex-col items-center px-6 text-center">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-brand-500">
              Contact
            </p>

            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-tight tracking-[-0.01em] text-ink">
              Get in touch
            </h2>

            <div className="mt-6 h-px w-10 bg-brand-300" />

            <p className="mt-6 text-base leading-[1.9] text-ink-muted">
              お仕事のご相談・ご質問はこちらからお願いいたします。
            </p>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-2 rounded-md bg-brand-600 px-10 py-3.5 text-white shadow-[0_10px_24px_-12px_rgba(191,58,104,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-[0_16px_32px_-12px_rgba(191,58,104,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              お問い合わせフォームへ
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
