# 靈魂旅人 Soul Traveler — 官網（重製優化版）

以 [soultravelertw.com](https://soultravelertw.com/) 為設計參考，重新實作並優化的靜態品牌網站。純手工 HTML / CSS / JavaScript，無需建置工具，可直接部署在 GitHub Pages。

## 特色

- **沉浸式視覺**：深夜藍 + 金色主色調，星盤（Astrolabe）動態圖、宇宙塵粒子背景、捲動淡入動畫。
- **四種內在狀態**：清晰（聚財之眼）／安定（靜域之心）／復燃（回火之心）／休息（靜息之森），每個狀態都有原創 SVG 情境插畫。
- **互動測驗**：Find Your State 靈魂指南針，五題測驗純前端運算，無需後端。
- **AI SEO 結構優化**：語意化 HTML5（header/nav/main/section/footer）、每頁 JSON-LD 結構化資料（Organization、WebSite、BreadcrumbList、ItemList、FAQPage）、OG/Twitter 卡片、sitemap.xml、robots.txt、skip-link 無障礙設計。
- **響應式設計**：手機 / 平板 / 桌機皆已測試，含漢堡選單滑入動畫。

## 檔案結構

```
soul-traveler/
├── index.html          首頁
├── about.html           關於品牌
├── philosophy.html      品牌哲學
├── states.html          狀態宇宙（四態詳細介紹）
├── fragrance.html       香氣系列（三大產品線）
├── quiz.html            Find Your State 測驗
├── policies.html        購物須知 / 隱私權 / FAQ
├── 404.html
├── sitemap.xml
├── robots.txt
└── assets/
    ├── css/style.css    設計系統（色彩 / 字體 / 間距 token + 元件樣式）
    ├── js/main.js       導覽列、捲動淡入
    ├── js/quiz.js       測驗邏輯
    └── img/favicon.svg
```

## 網址設定

全站的 canonical / OG / JSON-LD / sitemap.xml / robots.txt 已統一設定為：

```
https://cheney-13.github.io/project/soul-traveler/
```

若實際帳號或 repo 名稱不同，全站搜尋取代這個網址即可（所有內部連結都是相對路徑，不受影響）。

## 上線前請記得

1. `fragrance.html` 內的系列、產品、價格為示範用途，請替換為實際上架資訊；若要串接金流 / 購物車，需另外串接電商服務（本站為純展示用靜態頁）。
2. `policies.html` 內的退換貨、隱私權、FAQ 為通用範本文字，請依照實際公司政策調整。

## 部署到 GitHub Pages

這個網站是放在 `cheney-13/project` 這個共用 repo 底下的 `soul-traveler/` 子資料夾（與 `kangxuan-quiz4`、`visual-spec-qc` 等其他小專案並列），該 repo 的 GitHub Pages 已經啟用、以 `project` 分支為來源。上線後網址為
`https://cheney-13.github.io/project/soul-traveler/`。

## 本機預覽

```bash
python3 -m http.server 4173
# 瀏覽 http://localhost:4173
```
