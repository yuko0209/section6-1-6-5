import Image from "next/image";

function AboutSection() {
  return (
    <>
      <section className="relative z-0 w-full max-w-7xl mx-auto px-6 py-24">
        {/* 中身（写真＋テキスト） */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start relative z-30">
          {/* 写真 */}
          <div className="absolute -left-10 top-0 z-20">
            <Image
              src="/about-photo.png"
              alt="Yuko Takada"
              width={600}
              height={800}
              className="w-full h-auto object-cover"
            />
          </div>
          {/* 左カラム（空のままにしておく） */}
          <div></div>

          {/* テキスト */}
          <div className="bg-pink-50 p-10 h-full w-full">
            <div className="space-y-6">
              <h2 className="text-5xl font-light tracking-wide text-black mb-2">
                Yuko Takada
              </h2>
              <p className="text-4xl font-light text-rose-300">Yuko Takada</p>
              <p className="text-gray-600 leading-relaxed font-light text-lg mt-20">
                Beauty Creator / Web Creator
              </p>
              <p className="text-gray-700 leading-relaxed font-light text-xl whitespace-pre-line">
                あなたらしさを、美しく。
                <br />
                美容とデザインを通して、日常にそっと寄り添う{"\n"}
                世界観をつくっています。
              </p>
              {/* 👇ここから追加 */}
              <div className="pt-10 space-y-6">
                {/* Achievements */}
                <div>
                  <h3 className="text-2xl font-light tracking-wide text-black mb-2">
                    Achievements
                  </h3>
                  <div className="text-gray-500">準備中…</div>
                </div>

                {/* Skills */}
                <div>
                  <h3 className="text-2xl font-light tracking-wide text-black mb-2">
                    Skills
                  </h3>
                  <div className="text-gray-500">準備中…</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

<AboutSection />;

export default AboutSection;
