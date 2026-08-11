"use client";

import { useEffect, useRef } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** 出現を遅らせるミリ秒。連続するブロックをずらして出したいときに使う。 */
  delay?: number;
};

/** 観測が何らかの理由で発火しなかった場合に、強制的に表示するまでの時間 */
const FALLBACK_MS = 1200;

/**
 * 画面に入ったら中身をフェードアップさせる。
 * 動き自体は globals.css の .reveal-item が持っており、ここは .is-visible を付けるだけ。
 *
 * 内容が見えなくなる事故を避けるため、二重の保険をかけている。
 *   1. 隠す CSS は html.js の配下にのみ効く（JS が動かない環境では最初から見えている）
 *   2. 観測が発火しなくても FALLBACK_MS 後には必ず表示する
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const show = () => element.classList.add("is-visible");

    if (typeof IntersectionObserver === "undefined") {
      show();
      return;
    }

    const timer = window.setTimeout(show, FALLBACK_MS);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
