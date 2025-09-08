
# 簡單計時器 PWA（可加到 iPhone 主畫面、離線可用）

## 快速啟動（本機）
1. 安裝 Node.js（含 npm）
2. 在資料夾內執行：
   ```bash
   npx serve -s . -p 5173
   ```
3. iPhone 與電腦在同一網路，用 Safari 打開 `http://<你的電腦IP>:5173/`
4. Safari → 分享 → **加入主畫面** → 從主畫面開啟即是全螢幕 PWA（離線可用）

> Service Worker 僅在 `https://` 或 `http://localhost`/區網可運作

## 部署（GitHub Pages 範例）
1. 新建 GitHub repo，將此專案內容放在根目錄
2. 將 repo 設定 Pages 來源為 `main` 分支（root）
3. 用 iPhone Safari 開啟 Pages 網址 → 分享 → **加入主畫面**

## 功能
- 計時（開始/暫停/重設）
- 圈數記錄（本機儲存）
- 自動離線快取（第一次開啟後即可離線使用）
