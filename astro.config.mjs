// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 正式站在 muzichengan.com 根目錄；GitHub Pages 的自訂網域在 repo 設定頁設定
export default defineConfig({
  site: 'https://muzichengan.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
