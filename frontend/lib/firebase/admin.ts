import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";

/**
 * Firebase Admin はモジュール読み込み時ではなく、呼び出された時点で初期化する。
 *
 * トップレベルで初期化すると、環境変数が無い環境ではモジュールを読み込んだだけで
 * 例外になる。Next.js のビルド（ページデータの収集）でもモジュールは読み込まれるため、
 * 認証情報を持たないビルド環境ではビルドごと失敗してしまう。
 */
function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`環境変数 ${name} が設定されていません`);
  }
  return value;
}

export function getAdminAuth(): Auth {
  if (getApps().length === 0) {
    initializeApp({
      credential: cert({
        projectId: requireEnv("FIREBASE_PROJECT_ID"),
        clientEmail: requireEnv("FIREBASE_CLIENT_EMAIL"),
        privateKey: requireEnv("FIREBASE_PRIVATE_KEY").replace(/\\n/g, "\n"),
      }),
    });
  }

  return getAuth();
}
