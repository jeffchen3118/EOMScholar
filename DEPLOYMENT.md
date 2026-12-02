# 發布到 GitHub Pages

目標儲存庫：`jeffchen3118/EOMScholar`。目標網址：`https://jeffchen3118.github.io/EOMScholar/`。

此倉庫保存蒸餾程式與介面，不必手動上傳數百 MB 的圖檔。GitHub Actions 下載固定的公開來源版本 `73c9dbf7691adbbcc67bf1eef04b72a9c381b900`，逐檔校驗 Git blob SHA，產生包含圖檔的完整靜態網站並驗證，再上傳 Pages artifact。

在儲存庫 Settings → Pages 將 Source 設為 GitHub Actions。`main` 的 push 或手動執行 Build and publish Scholar 工作流程會建置與發布。

不需要新增個人 access token 或其他 secret。工作流程僅使用 GitHub 預設的內容讀取、Pages 發布與身分驗證權限。

部署結果使用完整本機圖片，不需要將共筆圖片連到原站；僅建置階段下載固定來源。字型與外部來源連結仍與完整版相同。

手機版本保留 390px 版面及固定表單操作列。瀏覽器測試結果見 `mobile-verification.md`。
