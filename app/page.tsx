import AboutSection from "./components/AboutSection";

export default function Home() {
  return (
    <div className="flex w-full min-h-screen">

      {/* 左側：大きいCREATOR */}
      <div className="w-1/6 bg-white  flex items-center justify-center">
        <span className="text-gray-700 text-[180px] font-extrabold tracking-widest leading-[0.8] [writing-mode:vertical-rl] rotate-180 opacity-20">
          CREATOR
        </span>
      </div>

      {/* 右側：AboutSection */}
      <div className="flex-1 bg-pink-50">
        <AboutSection />
      </div>

    </div>
  );
}
