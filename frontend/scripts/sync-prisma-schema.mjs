/**
 * backend のスキーマを frontend にコピーする。
 *
 * frontend は Vercel にデプロイするため、ビルド時に ../backend を参照できない
 * 前提で組んでいる（Vercel の Root Directory を frontend にすると、既定では
 * その外のファイルがビルドに含まれない）。そのため frontend 側にスキーマの
 * 写しを置き、prisma generate はその写しから行う。
 *
 * 正本は backend/src/prisma/schema.prisma。マイグレーションも backend が持つ。
 * スキーマを変更したら `npm run sync:schema` を実行してこの写しを更新すること。
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, "../../backend/src/prisma/schema.prisma");
const target = resolve(here, "../prisma/schema.prisma");

const raw = readFileSync(source, "utf8");

// generator ブロックをすべて落として、frontend 用のものだけを付け直す
const withoutGenerators = raw.replace(
  /(?:^\/\/.*\n)*generator\s+\w+\s*\{[^}]*\}\s*/gm,
  "",
);

const header = `// このファイルは自動生成されています。直接編集しないこと。
// 正本: backend/src/prisma/schema.prisma
// 更新: frontend で npm run sync:schema

generator client {
  provider = "prisma-client-js"
  output   = "../lib/generated/prisma"
}

`;

writeFileSync(target, header + withoutGenerators.trimStart(), "utf8");
console.log(`synced: ${source} -> ${target}`);
