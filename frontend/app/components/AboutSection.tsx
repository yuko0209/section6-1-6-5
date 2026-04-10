import Image from "next/image";

// 型定義
type Achievement = {
  id: number;
  title: string;
  createdAt: string;
};

type Skill = {
  id: number;
  name: string;
  createdAt: string;
};

export default async function AboutSection() {
  // デフォルト値
  let profile = {
    name: "Yuko Takada",
    bio: "プロフィール情報を取得できませんでした。",
    imageUrl: "/profile.jpg",
  };

  let achievements: Achievement[] = [];
  let skills: Skill[] = [];

  // プロフィール取得
  try {
    const res = await fetch("http://localhost:3001/profile", {
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      profile = { ...profile, ...data };
    }
  } catch (error) {
    console.error("Profile fetch failed:", error);
  }

  // Achievements取得
  try {
    const res = await fetch("http://localhost:3000/api/achievements", {
      cache: "no-store",
    });
    if (res.ok) achievements = await res.json();
  } catch (error) {
    console.error("Achievements fetch failed:", error);
  }

  // Skills取得
  try {
    const res = await fetch("http://localhost:3000/api/skills", {
      cache: "no-store",
    });
    if (res.ok) skills = await res.json();
  } catch (error) {
    console.error("Skills fetch failed:", error);
  }

  return (
    <section className="relative z-0 w-full max-w-7xl mx-auto px-6 py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start relative z-30">
        
        {/* 写真 */}
        <div className="absolute -left-10 top-0 z-20">
          <Image
            src={profile.imageUrl}
            alt={profile.name}
            width={600}
            height={800}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* 左カラム */}
        <div></div>

        {/* テキスト */}
        <div className="bg-pink-50 p-10 h-full w-full">
          <div className="space-y-6">
            <h2 className="text-5xl font-light tracking-wide text-black mb-2">
              {profile.name}
            </h2>

            <p className="text-4xl font-light text-rose-300">
              {profile.name}
            </p>

            <p className="text-gray-600 leading-relaxed font-light text-lg mt-20">
              Beauty Creator / Web Creator
            </p>

            <p className="text-gray-700 leading-relaxed font-light text-xl whitespace-pre-line">
              {profile.bio}
              <br />
              美容とデザインを通して、日常にそっと寄り添う{"\n"}
              世界観をつくっています。
            </p>

            {/* Achievements */}
            <div className="pt-10 space-y-6">
              <div>
                <h3 className="text-2xl font-light tracking-wide text-black mb-2">
                  Achievements
                </h3>

                {achievements.length === 0 ? (
                  <div className="text-gray-500">準備中…</div>
                ) : (
                  <ul className="space-y-6">
                    {achievements.map((a) => (
                      <li key={a.id}>
                        <ul className="list-disc pl-5 space-y-1">
                          {a.title
                            .split("\n")
                            .filter((line) => line.trim() !== "")
                            .map((line, index) => (
                              <li
                                key={index}
                                className="text-gray-700 leading-relaxed"
                              >
                                {line}
                              </li>
                            ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Skills */}
              <div>
                <h3 className="text-2xl font-light tracking-wide text-black mb-2">
                  Skills
                </h3>

{skills.length === 0 ? (
  <div className="text-gray-500">準備中…</div>
) : (
  <ul className="space-y-6">
    {skills.map((s) => (
      <li key={s.id}>
        <ul className="list-disc pl-5 space-y-1">
          {s.name
            .split("\n")
            .filter((line) => line.trim() !== "")
            .map((line, index) => (
              <li key={index} className="text-gray-700 leading-relaxed">
                {line}
              </li>
            ))}
        </ul>
      </li>
    ))}
  </ul>
)}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}