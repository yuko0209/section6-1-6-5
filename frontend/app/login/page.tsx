// app/login/page.tsx
"use client";
import { getFirebaseAuth } from "@/lib/firebase/client";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    const userCredential = await signInWithEmailAndPassword(
      getFirebaseAuth(),
      email,
      password,
    );
    const token = await userCredential.user.getIdToken();
    document.cookie = `token=${token}; path=/`;
    router.push("/admin");
  };

  return (
    <div>
      <input placeholder="メール" onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="パスワード" type="password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>ログイン</button>
    </div>
  );
}