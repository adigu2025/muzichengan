# 木子澄安診所官網（試作）

Astro 靜態網站，版型引用共用的 `site-theme`（github:adigu2025/site-theme）。試作期間全站 noindex（`src/site.ts` 的 `NOINDEX`）。

- 診所資料、11 個醫療服務、醫師：`src/site.ts`
- 門診時刻表：建置時讀 book 預約頁的排班（`src/schedule.ts`），讀不到就建置失敗
- 本機：`npm install` → `npm run build` → 在上層資料夾用 launch.json 的 `muzichengan` 預覽（網址帶 `/muzichengan/`）
- 發布：push 到 main，GitHub Actions 建置後放上 GitHub Pages
