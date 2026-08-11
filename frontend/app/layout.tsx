import type { Metadata } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteFooter from "./components/SiteFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * 英字の大見出し専用のセリフ体。
 * 日本語と本文は Geist のままにして、読み込むウェイトも 3 つに絞っている。
 */
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Yuko Takada | Frontend Engineer",
    template: "%s | Yuko Takada",
  },
  description:
    "フロントエンドエンジニア Yuko Takada のポートフォリオ。Next.js / TypeScript / NestJS を用いた制作物と、これまでの取り組みを掲載しています。",
  openGraph: {
    title: "Yuko Takada | Frontend Engineer",
    description:
      "フロントエンドエンジニア Yuko Takada のポートフォリオサイトです。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} antialiased`}
      // 下のインラインスクリプトが html の class を書き換えるため、
      // サーバー出力との差分は意図したもの。
      suppressHydrationWarning
    >
      <head>
        {/*
          スクロール連動アニメーションで内容が隠れるのは、JS が動いている環境だけに限定する。
          描画前に同期実行したいのでインラインで置いている。
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
      </head>
      {/*
        body を flex コンテナにしているので、直接の子に mx-auto を付けてはいけない。
        flex アイテムに margin-inline: auto が付くと stretch が効かなくなり、
        内容の最大幅まで膨らんで狭い画面で横にはみ出す。
        中央寄せは各セクションの内側のコンテナで行うこと。
      */}
      <body className="flex min-h-screen flex-col bg-white font-sans text-ink">
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
