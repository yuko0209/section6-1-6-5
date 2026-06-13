import AboutSection from "./components/AboutSection";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex w-full min-h-screen">
      {/* 左側：CREATOR */}
      <div className="w-1/6 bg-white flex justify-center relative">
        <span className="absolute -top-5 text-gray-700 text-[180px] font-extrabold tracking-widest leading-[0.8] [writing-mode:vertical-rl] rotate-180 opacity-20">
          CREATOR
        </span>
      </div>
      {/* 右側：メインコンテンツ */}
      <div className="flex-1 bg-pink-50">
        <AboutSection />

        {/* 🔶 Contact ボタン */}
        <div className="py-20 flex flex-col items-center mr-50">
          <p className="text-gray-700 mb-4 text-lg">お問い合わせはこちら</p>

          <Link href="/contact">
            <button className="bg-rose-300 text-white py-3 px-10 rounded-md hover:bg-rose-400 transition">
              Contact
            </button>
          </Link>
        </div>
      </div>{" "}
      {/* ← これが抜けてた！ */}
    </div>
  );
}
