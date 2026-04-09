"use client";

import { useState } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { setCookie } from "cookies-next";
import { firebaseClientApp } from "@/lib/firebase/client";

export default function LoginPage() {
  const auth = getAuth(firebaseClientApp);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const user = await signInWithEmailAndPassword(auth, email, password);
      const token = await user.user.getIdToken();

      // Cookie に保存（サーバー側で認証チェックに使う）
      setCookie("token", token, { path: "/" });

      // 管理画面へ遷移
      window.location.href = "/admin";
    } catch (e) {
      setError("ログインに失敗しました。メールアドレスまたはパスワードを確認してください。");
    }
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold">管理者ログイン</h1>

      <input
        className="border p-2 w-full mt-4"
        placeholder="メールアドレス"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="border p-2 w-full mt-4"
        type="password"
        placeholder="パスワード"
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p className="text-red-500 mt-2">{error}</p>}

      <button
        onClick={handleLogin}
        className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
      >
        ログイン
      </button>
    </div>
  );
}
