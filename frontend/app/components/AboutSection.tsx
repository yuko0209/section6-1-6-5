import Image from "next/image";
import { prisma } from "@/lib/prisma";

// 型定義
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

export default async function AboutSection() {
  // デフォルト値
let profile: {
  name: string;
  title: string | null;
  bio: string;
  imageUrl: string | null;
} = {
  name: "Yuko Takada",
  title: null,
  bio: "プロフィール情報を取得できませんでした。",
  imageUrl: "/profile.jpg",
};

  let achievements: Achievement[] = [];
  let skills: Skill[] = [];

  // プロフィール取得
  try {
    const data = await prisma.profile.findFirst();
    if (data) {
      profile = { ...profile, ...data };
    }
  } catch (error) {
    console.error("Profile fetch failed:", error);
  }

  // Achievements取得
  try {
    achievements = await prisma.achievement.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Achievements fetch failed:", error);
  }

  // Skills取得
  try {
    skills = await prisma.skill.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Skills fetch failed:", error);
  }

  return (
    <section className="relative z-0 w-full max-w-7xl mx-auto px-6 py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start relative z-30">
        {/* 写真 */}
        <div className="absolute -left-10 top-0 z-20 max-w-md">
          <Image
            src={profile.imageUrl ?? "/profile.jpg"}
            alt={profile.name}
            width={300}
            height={400}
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

            <p className="text-4xl font-light text-rose-300">{profile.title}</p>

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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
