import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "../components/Reveal";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "Yuko Takada へのお問い合わせフォームです。",
};

const fieldClassName =
  "w-full rounded-md border border-brand-200 bg-white px-3.5 py-3 text-base text-ink transition-colors duration-200 placeholder:text-ink-muted/70 hover:border-brand-300 focus:border-brand-500 focus:outline-2 focus:outline-offset-0 focus:outline-brand-500";

export default function ContactPage() {
  return (
    <div className="bg-linear-to-b from-brand-50 to-white">
      {/* mx-auto はこの内側のコンテナで使う（body 直下の flex アイテムには付けない） */}
      <div className="mx-auto w-full max-w-xl px-6 py-20 sm:py-28">
        <Reveal>
          <div className="reveal-item">
            {/* ヘッダーを置いていないので、ここに戻る導線を用意する */}
            <Link
              href="/"
              className="group inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-brand-600"
            >
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">
                &larr;
              </span>
              <span className="link-underline">ホームに戻る</span>
            </Link>

            <p className="mt-8 text-[0.7rem] font-medium uppercase tracking-[0.28em] text-brand-500">
              Contact
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,3.25rem)] font-light leading-tight tracking-[-0.01em] text-ink">
              Get in touch
            </h1>

            <div className="mt-6 h-px w-10 bg-brand-300" />

            <p className="mt-6 text-base leading-[1.9] text-ink-muted">
              ご連絡いただいた内容には、順次ご返信いたします。
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form
            action="https://formspree.io/f/xnjognog"
            method="POST"
            className="reveal-item mt-10 flex w-full flex-col gap-6 rounded-lg bg-white p-6 shadow-[0_24px_60px_-24px_rgba(191,58,104,0.22)] ring-1 ring-brand-100 sm:p-8"
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-ink">
                お名前
              </label>
              <input
                id="name"
                type="text"
                name="name"
                autoComplete="name"
                placeholder="山田 花子"
                required
                className={fieldClassName}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-ink">
                メールアドレス
              </label>
              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="hello@example.com"
                required
                className={fieldClassName}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-ink">
                お問い合わせ内容
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="ご用件をご記入ください"
                required
                className={`${fieldClassName} resize-y`}
              />
            </div>

            <button
              type="submit"
              className="rounded-md bg-brand-600 py-3.5 text-white shadow-[0_10px_24px_-12px_rgba(191,58,104,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-[0_16px_32px_-12px_rgba(191,58,104,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              送信する
            </button>
          </form>
        </Reveal>
      </div>
    </div>
  );
}
