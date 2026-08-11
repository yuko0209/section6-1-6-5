import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

/**
 * Firebase クライアント SDK は、モジュール読み込み時ではなく呼び出し時に初期化する。
 *
 * トップレベルで初期化すると、認証情報を持たない環境でモジュールを読み込んだだけで
 * 例外になる。ログイン画面はビルド時にもプリレンダリングされるため、
 * そこでビルドごと失敗してしまう（実際に使うのはブラウザ上だけ）。
 */
export function getFirebaseApp(): FirebaseApp {
  if (getApps().length === 0) {
    return initializeApp({
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    });
  }

  return getApp();
}

export function getFirebaseAuth(): Auth {
  return getAuth(getFirebaseApp());
}
