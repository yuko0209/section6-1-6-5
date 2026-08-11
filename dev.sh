#!/bin/bash
# バックエンド(:3001)とフロントエンド(:3000)を1つのターミナルでまとめて起動する。
# 使い方: bash dev.sh   /   終了: Ctrl+C（両方まとめて止まる）
set -uo pipefail
cd "$(dirname "$0")"

# Ctrl+C や終了時に、このスクリプトのプロセスグループごと止める
trap 'trap - EXIT; kill 0' EXIT INT TERM

# ログの行頭にどちらのサーバーかを付ける（awk の fflush で即時出力）
(cd backend && npm run start:dev 2>&1 | awk '{print "[backend]  " $0; fflush()}') &
(cd frontend && npm run dev 2>&1 | awk '{print "[frontend] " $0; fflush()}') &

wait
