import { cookies } from "next/headers";
import { initAdmin } from "@/lib/firebaseAdmin";
import { getAuth } from "firebase-admin/auth";
import { notFound } from "next/navigation";

import ProfileForm from "./ProfileForm";
import AchievementsForm from "./AchievementsForm";
import SkillsForm from "./SkillsForm";
import WorksForm from "./WorksForm";

export default async function AdminPage() {
  initAdmin();

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    notFound();
  }

  try {
    await getAuth().verifyIdToken(token);
  } catch {
    notFound();
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">管理画面</h1>
      <ProfileForm />
      <AchievementsForm />
      <SkillsForm />
      <WorksForm />
    </div>
  );
}
