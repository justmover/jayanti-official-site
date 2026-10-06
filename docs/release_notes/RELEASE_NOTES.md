# Release Notes — Jayanti Official Site

Release history of the Jayanti 賽雅媞 official site (11ty rebuild of jayantihk.com). Newest version on top.

---

## v1.0 — 2026-10-06

First release of the new site, including the September 2026 client update to the GDV page and product catalogue.

### Added
- **New official site.** An 11ty rebuild of jayantihk.com on the Crafto Beauty Salon theme, with five pages: Home 首頁, About 關於JAYANTI, GDV 氣能掃描, Products 產品介紹 and Contact 公司資料.
- **Wholesale product catalogue built from the CSV.** Products load from `data/product/wix_catalog_products.updated.csv` at build time. The catalogue has a category overview, a page per collection, and a detail page for each product showing its product code and full description. No prices are shown.
- **GDV 生活方式 (Lifestyle) card.** A new card in the GDV 檢測範圍 section, using the GDV lifestyle graphic.
- **4 new Naturac Lab products:**
  - NL261002 Balancing & Lightening Aroma Face Oil 調亮浄白面部精華油 30ml
  - NL261001 Anti Age & Regenerating Aroma Face Oil 逆齡再生面部精華油 30ml
  - NL251009 Centifolia Rose Hydrosol 千葉玫瑰純露 150ml
  - NL251010 Australian Sandalwood Hydrosol 澳洲檀香純露 150ml
- **2 new Healing Products 心靈療癒產品:**
  - BA03095 Zen Awakening Hydrosol 禪悅覺醒純露 220ml
  - BA03094 Zen Rosa Hydrosol 禪悅玫瑰純露 220ml

### Changed
- **New GDV video.** The GDV page now embeds https://www.youtube.com/watch?v=rfxNpGXxzok.
- **GDV 壓力水平 is now 壓力分析.** The card is renamed and shows the new GDV analysis screenshot, which covers stress, energy, autonomic balance, resilience and energy reserve.
- **Naturac Lab Hydrosol renamed to Naturac Lab.** The collection now includes face oils as well as hydrosols. Its URL changes from `/products/naturac-lab-hydrosol/` to `/products/naturac-lab/`.
- **Healing Products renamed to Healing Products 心靈療癒產品.** Its URL `/products/healing-products/` stays the same.
- **3 oils moved from Pure Essential Oils Blends 複方純精油 to Pure Essential Oils 純精油:** BA03034 Clove 丁香, BA03036 Lemongrass 檸檬香茅 and BA03039 Patchouli 廣藿香.
- **46070 hidden.** The All In One Face Serum 全效喚肌修護精華 + Hydro Plus Hydrosol bundle no longer appears in the catalogue.
- **DCO organic certification.** References to the ICEA certification now show DCO 有機認證, and the home page uses the DCO logo.
- **Larger product codes** on the product list pages.

### Internal / ops (not user-facing)
- Deploys to GitHub Pages through GitHub Actions on the custom domain `new.jayantihk.com`. Steps are in `DEPLOY.md`.
- Added the missing icon fonts (Font Awesome, Bootstrap Icons, Themify) and replaced Feather icons with Font Awesome.
- Renamed `AGENT.md` to `AGENTS.md` and added the agent skills config in `docs/agents/`.

### Notes
- The catalogue now has 192 visible products in 14 collections.
- Any links or bookmarks to `/products/naturac-lab-hydrosol/` need updating to `/products/naturac-lab/`. The old URL is not redirected.
- The descriptions and images for the 6 new products come from their product pages on jayantiorganic.com. Images load from the Wix CDN.
