---
name: seo-audit
description: Audit SEO kỹ thuật & nội dung theo bằng chứng (9 hạng mục, drift check trước/sau deploy, SERP-overlap clustering, SXO page-type mismatch và cổng đủ dữ liệu backlink). Dùng khi kiểm tra sức khỏe website hoặc rớt traffic.
---

# Technical SEO Audit & Drift

Quy trình audit website thực dụng, không cần runtime nặng (Playwright/WeasyPrint) — ưu tiên **bằng chứng đo được, cấm bịa số liệu** và phát hiện lỗi deploy. *(Phối hợp cùng [business/ai-seo](../ai-seo/SKILL.md) cho phần AI search/schema/crawler.)*

## 1. Khung tư duy 4 pha & Cổng trung thực dữ liệu
`PERCEIVE` (đo thật) → `ANALYZE` (tìm nguyên nhân gốc + đồ thị phụ thuộc `Unblocks / Depends On`) → `VALIDATE` (đối chiếu bằng chứng, cấm đoán) → `ACT` (ưu tiên tác động, nêu rõ *"làm sao biết cách sửa này thất bại?"* + leading indicator).
- **Verified-Facts / `TO CONFIRM`:** cấm tự điền giá, rating, số lượng hay volume/KD từ trí nhớ — thiếu dữ liệu thật thì ép ghi `null` hoặc `[TO CONFIRM]`.
- **Anti-bot backoff:** không spoof User-Agent hay dùng proxy lách WAF; bỏ qua metric đọc từ response non-200 / trang challenge.
- Trước khi đổ lỗi rớt traffic cho thay đổi nội bộ, **đối chiếu mốc cập nhật Google** gần nhất.

## 2. Checklist Kỹ thuật (9 hạng mục)
1. **Crawlability:** `robots.txt`, redirect chain/loop, crawl depth, orphan pages, `sitemap.xml` (hỗ trợ `.xml.gz`, cấm nested sitemap index, soi `lastmod` đồng loạt giống nhau, News sitemap ≤1.000 mục / 2 ngày).
2. **Indexability:** `canonical` (khớp raw HTML vs JS), `noindex`, trùng lặp URL/param, soft-404 catch-all `200`.
3. **Security / Transport:** HTTPS, HSTS, mixed content, header bảo mật cơ bản.
4. **URL & Site Architecture:** cấu trúc phẳng, subfolder thay subdomain, breadcrumb khớp URL.
5. **Mobile & Page Experience:** không che nội dung, không *back-button hijacking*, vùng bấm hợp lý.
6. **Core Web Vitals:** tập trung **`INP`** (cùng `LCP`, `CLS`), ưu tiên CrUX/GSC thực tế thay vì chỉ lab score.
7. **Structured Data:** kiểm trên DOM đã render (hoặc GSC Inspect / Rich Results Test); tra danh sách schema đã khai tử bên `business/ai-seo`.
8. **JS Rendering:** nội dung chính & link có sẵn ở raw HTML; non-200 không render JS; HTML `< 2MB`.
9. **Images & Metadata:** phân **3 loại ảnh** (`content` / `control` / `decorative`) để icon/pixel không làm sai tỷ lệ thiếu alt; kiểm định dạng thực tế bằng magic bytes + `Vary: Accept` (URL `.jpg` có thể đang serve WebP); gắn nhãn IPTC AI cho ảnh sản phẩm tạo bằng AI; bắt lỗi meta description nhại lại title.

## 3. SEO Drift (kiểm trước / sau deploy — 17 rule diff)
Chụp snapshot baseline của các URL trọng yếu (lưu JSON/SQLite cục bộ gồm status, title, meta, H1, canonical, robots/noindex, schema/JSON-LD hash, OG, CWV/Lighthouse, H2, html hash), rồi diff mỗi đợt deploy:
- **Critical (8):** mất schema · đổi/mất canonical · thêm `noindex` · mất H1 · H1 đổi `>50%` · mất title · `2xx → 4xx/5xx`. *(Kiểm cả trường hợp đổi URL/redirect.)*
- **Warning (6):** đổi title/meta · CWV xấu đi `>20%` · Lighthouse giảm `≥10` điểm · mất OG tags · đổi hash JSON-LD · đổi canonical minor.
- **Info (3):** thêm schema mới · đổi H2 · đổi `html_hash`.

## 4. SERP-Overlap Clustering & SXO
- **Gom cụm từ khóa theo SERP thật** (không gom theo mặt chữ): lấy top-10 organic 1 lần cho mỗi từ khóa, tính `overlap = 10 × số URL chung / độ dài SERP dài hơn`:
  - **`7–10`:** gộp cùng 1 bài.
  - **`4–6`:** cùng cụm (hub-and-spoke).
  - **`2–3`:** chỉ interlink.
  - **`0–1`:** tách bài độc lập.
  - *(Không có volume/KD thật → ép `null`; ghi rõ nguồn câu hỏi PAA là live SERP / autocomplete / suy đoán.)*
- **SXO (lệch loại trang):** kỹ thuật 95/100 vẫn không rank nếu bài blog đánh vào SERP toàn trang sản phẩm/so sánh. Đo đồng thuận top-10: `>60%` mạnh · `40–60%` hỗn hợp · `<40%` phân mảnh.

## 5. Backlink Data Sufficiency Gate
- Cần **≥4/7 nhân tố** có dữ liệu thật mới được chấm điểm backlink; thiếu thì xuất **`INSUFFICIENT DATA`**.
- **Chỉ có Common Crawl:** chỉ ghi sự hiện diện/rank cấp domain — **cấm tuyệt đối** mọi điểm số/ước lượng (ép ghi `Not Assessed`).
- Tách bạch trạng thái verify: `unverifiable_js`, `server_error`, `error` **≠ `link_removed` / `lost`**. Kiểm tra cả thẻ `page_nofollow`.

## 6. Đánh giá Content (E-E-A-T)
Chạy test **`Who / How / Why`** của Google trước khi chấm điểm; luôn ghi rõ mọi trọng số điểm là *heuristic nội bộ*, không phải công thức chính thức của Google. Tách riêng `hidden_text` khỏi `collapsed_chars` (FAQ/tab hợp lệ). Với site đa địa phương, chạy **swap test** chống doorway page (cảnh báo từ 30 trang lặp mẫu).
