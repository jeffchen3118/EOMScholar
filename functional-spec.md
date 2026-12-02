# Scholar 職醫精選：功能規格與來源對照

版本日期：2026-12-02。原站：https://binusa101106159-oss.github.io/workspace_blank/#forms

固定來源版本：https://github.com/binusa101106159-oss/workspace_blank/tree/73c9dbf7691adbbcc67bf1eef04b72a9c381b900

## 交付範圍

交付可操作靜態網站、可搜尋知識庫、Markdown 文字抽取、JSONL 記錄、功能規格及來源清單。保留原版模組的主要互動與資料；以新的導覽外殼移除指定功能。這是公開版固定快照的蒸餾，不包含原站後台、私人帳號資料、未下載的外部網站內容或後續自動更新。

排除 Wordle、Crossword、Sudoku、2048、踩地雷、計算機頁面、個案追蹤及 AMA 閱讀器。表單內的 QuickDASH、AAOS 等計分仍保留。母保罐頭雖位於 cases 資料夾，屬保留模組。

## 模組與操作

| 路由 | 功能與主要操作 | 來源 |
| --- | --- | --- |
| `#forms` | 12 份表單；切換、填答、缺漏檢查、計分、結果複製、清除 | `forms/`、共用 `calculator/aaos.js` 與 `aaos.json` |
| `#certificates` | 5 類、16 份診斷書模板；填變數、產生並編輯文字、複製 | `certificates/` |
| `#calendar` | 月份與日期瀏覽、事件、日期顏色、搜尋、ICS 匯出 | `calendar/`、計算機中的共用日期函式與假日資料 |
| `#laws` | 68 部法規目錄、條文、附表、搜尋與閱讀設定 | `laws/` |
| `#guides` | 196 份目錄項目、全文、附件與表圖、搜尋、閱讀設定 | `guides/` |
| `#checkup` | 貼上原始檢查內容、解析、生成報告草稿、查看依據、罐頭插入、編輯與複製 | `checkup/` |
| `#health` | 64 份特殊作業健康檢查指引項目，含完整與其他版本 | `health/` |
| `#iarc` | 1,060 筆分類記錄；名稱搜尋、Group 篩選、分批顯示 | `iarc/` |
| `#study` / `#review` | 158 篇每日複習信與其他來源全文；版本、排序與搜尋 | `review/` |
| `#notes` | 159 筆共筆內容，主目錄 108 項；搜尋、類型、排序 | `notes/` |
| `#ilo` | 2022 分類教材、23 張標準片、並排對照與閱片練習 | `ilo/` |
| `#ladou` | LaDou 6e 章節閱讀、搜尋及原版閱讀互動 | `ladou/` |
| `#fitness` | Fitness for Work 6e 章節閱讀、搜尋及原版閱讀互動 | `fitness/` |
| `#maternal` | 98 則母保罐頭；搜尋、選取、替換佔位符、編輯、排序、組合與複製 | `cases/maternal-snippets.*` |
| `#customize` | 原版主題、字型、顏色、桌布與動態設定 | `customize.*` |
| `knowledge.html` | 選模組，以多個關鍵字搜尋內容，展開文件並連至固定版本來源 | 新建查詢介面、抽取自保留資料 |

行事曆的病人回診區已隱藏，不提供個案追蹤入口。來源公開版班表本來就是空白，沒有匯入原站班表。

手機表單的完成、清除與複製操作列固定顯示於下方，無須重新打開選單。已在 390 × 844 寬度完成 QuickDASH 填答與結果產生，並抽查法規、指引、健檢報告及職醫練習；詳細範圍見 `mobile-verification.md`。尚未完成實體 iPhone / Android 驗證。

## 表單題目與計分規則

以下描述固定版本程式實際行為。完整題目、選項與來源註記在 `forms/data.json`、`forms/guide-forms.json` 及知識庫的對應文件中。

| 表單 | 規則 | 程式依據 |
| --- | --- | --- |
| BSRS-5 | 前 5 題各 0–4 分，加總 0–20；第 6 題另記，不加總。總分 0–5、6–9、10–14、15–20 對應原版四級結果。缺少前 5 題任一題不計總分；畫面提交仍要求完成附加題 | `forms/forms.js:scoreBSRS` |
| QuickDASH | 11 題，各 1–5 分；至少 10 題有效才能計分；`(有效題平均 − 1) × 25`。原始分數保留，分級查表用四捨五入整數 | `calculator/aaos.js:scoreQuickDASH`、`quickDASHSeverity` |
| AAOS | 7 題依各題 factor 換算；特定缺失代碼排除；有效題數須達 `aaos.json.required`。標準化分數為 `100 − (raw / valid) × 20`，限制在 0–100；原版另有常模換算 | `calculator/aaos.js:scoreAAOS`、`calculator/aaos.json` |
| PDQ | 15 題各 0–10 分，加總 0–150。0 / 1–70 / 71–100 / 101–130 / 131–150 對應 None / Mild / Moderate / Severe / Extreme；題目未全填不計分 | `forms/forms.js:scorePDQ` |
| MMSE | 11 項醫師輸入，個別上限依原始定義，全部有效才加總 0–30；未完成列出進度，不補零 | `forms/clinical.js:scoreMMSE` |
| MSE | 依觀察分類組合文字，不產生總分；Normal / None 與其他選項有互斥處理，Insight / Judgment 為單選 | `forms/clinical.js:choose`、`buildMSE` |
| MIDAS | 前 5 題加總；0–5、6–10、11–20、21 以上為 I–IV；A、B 另記而不納入總分；B 限 0–10 整數 | `forms/midas.js:scoreMIDAS` |
| 肌肉骨骼症狀 | 部位 0–5 分；任一部位 ≥3 回傳 suspect；填完但無 ≥3 回傳 none；首題否可提早結束。保留部位、最大值與未填狀態 | `forms/guide-forms.js:scoreNMQ` |
| 母性健康自我評估 | 保留指引來源題目、勾選與文字內容；不擅自新增總分 | `forms/guide-forms.json` |
| 過勞量表 | 個人 6 題、工作 7 題，選項換算 100/75/50/25/0 分；工作第 7 題反向。各子量表完整才取平均。來源重疊端點的分級會保留所有符合區間 | `forms/guide-forms.js:scoreBurnout`、`band` |
| 過負荷評估問卷 | 沿用原表題目、勾選、文字與輸出；不包含已排除計算機頁面的獨立風險工具 | `forms/guide-forms.json` |
| 職業皮膚病問卷 | 沿用原表題目、輸入與輸出 | `forms/guide-forms.json` |

QuickDASH、AAOS、PDQ 原版部分分級標示引用 AMA。排除的是 AMA 閱讀模組；這些量表原有的分級與來源註記仍保留。

## 健檢報告流程

1. 在原始內容欄貼上檢查資料。
2. 解析器辨認欄位、單位、檢查資訊與來源中繼資料。
3. 依原引擎參考值與規則生成草稿，列出缺漏、建議與觸發依據。
4. 可選擇原版特殊作業與檢查設定、插入罐頭、編輯草稿並複製。

健康管理級數、適任性等原版要求醫師確認的欄位維持人工操作。本次驗證著重程式移植與資料完整性，沒有重新審訂醫學判讀規則或認定它們適用於所有臨床情境。引擎規則另抽取至 `knowledge/derived/checkup-engine.json`。

## 職醫練習

| 路由 | 來源與行為 |
| --- | --- |
| `#iarcquiz` | 由 IARC 資料出分類選擇題；保留各分類的出題策略、答題結果與統計 |
| `#lawmatch` | 由法規條文出題，辨識條次或內容；保留難度與法規選擇 |
| `#connect` | 16 項分 4 組，每組 4 項；題庫由指引分類、法規附表及 IARC 組成 |
| `#lawcloze` | 由條文建立填空，保留原條文與正確答案對照 |
| `#mistakes` | IARC、法規條次、條文填空與每日題答錯後收錄；複習答對移除 |
| `#daily` | 以台北日期產生固定 seed；每天 IARC、法規條次與條文填空各一題，共 3 題 |

統計、錯題與連續天數沿用公開版記憶體保存方式；重新整理後清空，沒有新增跨日永久儲存或跨裝置同步。

## 資料格式、完整性與閱讀方式

- `dist/`：可部署的靜態網站，包含原版保留 JSON、圖像、程式與 CSS。
- `knowledge/`：依原始 JSON 檔案輸出的 Markdown；程式內嵌的 MMSE、MSE、MIDAS 題目及健檢規則另輸出到 `knowledge/derived/`。
- `knowledge-records.jsonl`：每行一筆，欄位為 `id`、`module`、`title`、`source`、`sha`、`text`；共筆、複習信、IARC、表單與診斷書按項目拆分。
- `dist/knowledge/*.json`：網頁查詢用的模組分檔。
- `source-manifest.json`：原始 Git blob SHA、輸出 SHA-256、保留或共用依賴角色與排除範圍。
- `verification.json`：實際執行的邏輯檢查、語法檢查及資源引用檢查結果。

Markdown 和查詢介面屬文字抽取，HTML 樣式、表格視覺位置及影像本身不會變成可靠的純文字語意。原始結構化 JSON、圖片與原版閱讀器一併保留，遇到表圖應對照網站與原檔。沒有對每張圖片新增 OCR 或人工逐頁校對。

## 對外依賴與保存方式

核心內容使用隨網站附上的資料，不連接 Firebase，也不讀取原站私人帳號。字型預覽與部分字型設定可能請求 Google Fonts；外部原文、官方來源與筆記來源連結仍需網路及原網站可存取。完整外部網站未打包。

公開版資料只在頁面記憶體中暫存。診斷書與健檢草稿不送至新增後端。母保組合內容離開模組即清除，延續原版行為。

## 本機執行

透過 HTTP 靜態伺服器開啟 `dist/`，不要直接雙擊 HTML，因為各模組需要 fetch JSON。交付包附 `serve.mjs`，可在安裝 Node.js 的電腦執行：

```sh
node serve.mjs ./dist 8765
```

開啟 `http://127.0.0.1:8765/`。伺服器僅綁定本機介面。

## 驗收邊界

所有來源檔案對照固定 commit 的 Git blob SHA 校驗；保留檔案另有輸出 SHA-256。功能驗收包含模組入口載入、代表性操作、量表邊界、核心圖像引用與窄螢幕抽查。這不等於每一篇資料、每一個附件及所有操作分支都已逐一人工校閱；內容時效仍以來源快照及其原始來源日期為準。
