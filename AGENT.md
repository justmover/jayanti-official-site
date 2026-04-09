# Jayanti Official Site Revamp Project

## Project Overview
Revamping the old Jayanti official site (https://jayantihk.com/) with a new 11ty-based site using the Crafto Beauty Salon template.

## Reference Links
- **Old Site:** https://jayantihk.com/
- **Old Product WordPress:** https://product.jayantihk.com/
- **Retail Site:** https://www.jayantiorganic.com
- **Source Repository:** https://github.com/justmover/jayanti-landing-src

## Brand Information

### Company Details
- **Brand Name:** Jayanti 賽雅媞
- **Company:** Wino Trading Limited
- **Tagline:** 全手工製作、百分百天然的非一般產品
- **Address:** Flat 10, 12/F., Favor Industrial Center, 2-6 Kin Hong Street, Kwai Chung, Hong Kong
- **Email:** info@jayantihk.com
- **Phone:** 3421 1587
- **WhatsApp:** 9288 0542

### Social Media
- **Facebook:** https://www.facebook.com/jayanti.hk
- **Instagram:** https://www.instagram.com/jayanti.organic/
- **YouTube:** https://www.youtube.com/@jayanti5462

### Product Lines
1. **BIO REGULATION** - 有機浄化控油系列 (Purifying & Balancing)
2. **BIO PROTECTION** - 有機豐營修護系列 (Nourishing & Repair)
3. **BIO VITA** - 有機活顔亮肌系列 (Anti-aging & Brightening)
4. **Hydro Plus** - 花露保濕系列 (Hydrating)
5. **能量產品** - 七輪療效油、五行精油 (Energy Products)
6. **純露系列** - Hydrosol Collection

### Certifications
- ICEA Organic Certification (ICEA有機環保認證)
- Dermatologically Tested (通過皮膚測試)
- Hypoallergenic Tested (通過防過敏測試)
- Not Tested on Animals (無動物測試)
- 100% Natural (100%純天然)
- Made in Italy (意大利製造)

## Extracted Assets from Original Site

### Logo & Branding
- **Main Logo:** `/img/home/logo.png` (185KB PNG)
- **Home Banner:** `/img/home/home_banner.jpg` (297KB)
- **GDV Banner:** `/img/home/rebalancing set.jpg`
- **Shop Banner:** `/img/home/shop.jpg`

### Certification Icons (About Page)
Located in `/img/about/`:
- `bollino-icea-verde.bio-01.scale-fill-empty.500x500.png` - ICEA Certification
- `dermatologically-verde-nero.scale-fill-empty.500x500.png` - Dermatologically Tested
- `hypo-allergenic-colorato.scale-fill-empty.500x500.png` - Hypoallergenic Tested
- `coniglio.scale-fill-empty.500x500.png` - Not Tested on Animals
- `eco-100.crop-center.500x500.png` - 100% Natural
- `made-in-italy.crop-center.500x500.png` - Made in Italy

### GDV Images
Located in `/img/gdv/`:
- `1.jpg`, `2.gif`, `3.gif`, `4.gif`, `5.jpg`, `7.jpg`
- Mobile versions: `1.jpg` through `6.jpg`

### Promotional Images
Located in `/img/promotions/` and `/uploads/`:
- Facebook promotional images from 2018-2019
- Format: `fb-YYYY-MM-DD.jpg`

### Video Content
- **Causeway Bay Store:** `/img/contact/Jayanti_CausewayBay.mp4`

## Site Structure

### Navigation Menu
1. 首頁 (Home)
2. 關於JAYANTI (About)
3. 氣能掃描 (GDV Energy Scan)
4. 產品介紹 (Products)
5. 公司資料 (Contact)

### Pages
| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Hero banner, features, product categories, CTAs |
| About | `/about/` | Brand story, certifications |
| Products | `/products/` | Product categories overview |
| GDV | `/gdv/` | Energy scan service info, privacy policy |
| Contact | `/contact/` | Company info, contact details, business hours |

## Technical Stack
- **Static Site Generator:** 11ty (Eleventy)
- **Template Engine:** Nunjucks (.njk)
- **Base Template:** Crafto Beauty Salon (Themeforest)
- **CSS Framework:** Bootstrap 5
- **Animation:** Anime.js
- **Icons:** Font Awesome + Feather Icons

## Build Commands
```bash
npm run build    # Build the site to _site/
npm run serve    # Dev server with hot reload
```

## Content Source
- Original content extracted from: https://github.com/justmover/jayanti-landing-src
- Product data available in: `product_data/wix_catalog_products.checked.csv` (outdated, not used)

## Notes
- Product page data is outdated and skipped as per requirements
- Original site was built with Hugo
- New site uses 11ty for better flexibility
- All original images preserved in `src/images/original/`
