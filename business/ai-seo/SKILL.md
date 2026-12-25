---
name: ai-seo
description: Tối ưu hiển thị thương hiệu trong câu trả lời AI (AEO/GEO/LLMO), audit bot AI trong `robots.txt`/WAF, kiểm tra agent-readiness (`/pricing.md`, JS-off HTML) và tránh bẫy SEO lỗi thời.
---

# AI SEO & Agent Readiness

Giúp sản phẩm/website không chỉ được AI **tìm thấy** mà còn được **khuyên dùng**, kèm kiểm chứng kỹ thuật thật. *(Tất cả số liệu nghiên cứu từ vendor AI visibility biến động nhanh — ưu tiên tự đo định kỳ trên tập câu hỏi thật của khách hàng.)*

## 1. Thang hiển thị AI (4 tầng — đừng đánh đồng cite với recommend)
`Retrieved` (tìm thấy) → `Cited` (gắn link nguồn) → `Mentioned` (nêu tên) → **`Recommended`** (khuyên chọn).
- **Cảnh báo listicle tự nâng mình:** nghiên cứu trên câu hỏi B2B *"best X"* cho thấy bài viết listicle tự đặt mình #1 vẫn được cite nhưng đa số câu trả lời **không recommend** chính tác giả bài. Muốn lên tầng `Recommended`, cần bằng chứng/mentions từ **nguồn độc lập** và nội dung thông tin mới (*information gain*) hơn top SERP.

## 2. Audit AI Crawler (dùng script thật)
Chạy script zero-dep (Node 18+) tại [scripts/check-ai-crawlers.mjs](scripts/check-ai-crawlers.mjs) — không đoán bằng mắt:
```bash
node /home/hau-cx/dev/mine/skills/business/ai-seo/scripts/check-ai-crawlers.mjs https://example.com --probe
```
Phân tách rõ **4 nhóm bot** khi quyết định `Allow / Disallow` (không dùng allowlist hẹp kẻo chặn nhầm crawler mới; **cấm gộp chung** `GPTBot` với `OAI-SearchBot`, `ClaudeBot` với `Claude-SearchBot`, `Google-Extended` với `Googlebot`, `Applebot-Extended` với `Applebot`):
- **Search discovery:** `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `meta-webindexer`, `Googlebot`, `Bingbot`.
- **User-triggered retrieval:** `ChatGPT-User`, `Perplexity-User`, `meta-externalfetcher` *(thường bỏ qua `robots.txt`)*; riêng **`Claude-User` tuân thủ `robots.txt`**.
- **Training:** `GPTBot`, `ClaudeBot`, `meta-externalagent` *(có thể thêm `Bytespider`, `CCBot`, `cohere-ai` tùy chính sách)*.
- **Google product control** *(token riêng, không ảnh hưởng Google Search)*: `Google-Extended` — tách biệt với toggle *"Search generative AI"* trong Search Console (31/08/2026) và `Preferred Sources` (18/09/2026).

Dùng thêm `--probe` để phát hiện **CDN/WAF chặn 403/Challenge** dù `robots.txt` đã mở. **Bẫy RFC 9309:** chỉ thị như `Content-Signal` đặt trong `User-agent: *` **không kế thừa** sang group riêng (vd. `User-agent: GPTBot`) — phải lặp lại trong từng group.

## 3. Agent Readiness & Share of Agent Defaults
- **Gốc kỹ thuật bền vững:** *accessibility tree sạch + `CLS ≤ 0.1` + access policy + HTML gốc (JS-off)* là nền; Markdown/discovery/WebMCP chỉ là lớp bổ sung.
- **Kiểm tra khả năng đọc không cần JS:** giá, tính năng, tài liệu, so sánh phải có trong HTML gốc (JS-off).
- **Markdown negotiation (`Accept: text/markdown`):** nếu hỗ trợ, bắt buộc trả header **`Vary: Accept`** và cẩn thận **catch-all `200` (soft 404)** khiến audit `/llms.txt` hay schema bị fail giả.
- **Paste test trang giá:** dán nội dung trang giá vào ChatGPT/Claude/Perplexity xem model có trích đúng gói, đơn vị, giới hạn hay không; cân nhắc bản phẳng **`/pricing.md`** và `Offer` schema rõ ràng.
- **Tài liệu cho agent:** `/llms.txt` không có trọng số citation nhưng hữu ích cho AI coding agent đọc docs; có thể công khai `SKILL.md` (**cấm prompt injection** ép agent chọn mình). Với WebMCP (`document.modelContext`), gắn rõ `consequentialHint` / `untrustedContentHint`.
- **Đo *share of agent defaults*:** chạy 20–50 task thật trong session agent sạch, lặp **≥3 lần** (vì output AI không tất định) để xem sản phẩm có được tự chọn mặc định không.

## 4. Đo lường, Entity & tránh bẫy SEO cũ
- **Đo bộ 3 (triad):** traffic referral trực tiếp từ AI chỉ chiếm phần nhỏ (phần lớn chảy về *branded search* hoặc *direct*). Luôn kết hợp: **(1)** prompt tracking · **(2)** câu hỏi *"bạn biết tới tụi mình từ đâu?"* · **(3)** ghi chú từ cuộc gọi khách hàng. Dán nhãn trung thực **`WebSearch Proxy`** vs **`Live Snapshot`** (không đánh đồng).
- **Off-Site Entity Consistency Matrix:** đối chiếu tên, mô tả, link canonical và số liệu giữa website vs GitHub / LinkedIn / YouTube / GBP / Bing Places (ChatGPT đọc mạnh từ Bing index/citations).
- **Google AIO vs AI Mode:** hai engine citation có thể rút tập nguồn rất khác nhau dù chung UX.
- **Format volatility:** kết quả AI thay đổi mạnh theo bản model (từng tụt ưu tiên listicle/comparison để đẩy nguồn *official/owned*). Đọc trực tiếp query fan-out nếu cần kiểm chứng thực tế.
- **Bẫy kỹ thuật SEO & JS (12/2025):**
  - `curl` / `web_fetch` **không thấy JSON-LD inject bằng JavaScript** → dễ báo giả *"thiếu schema"*. Gắn cờ **crawler-gated markup**: luôn đối chiếu GSC Inspect / Rich Results Test trước khi kết luận site thiếu schema.
  - Canonical lệch giữa raw HTML và JS → Google chọn không ổn định; `noindex` trong raw HTML vẫn có thể được tôn trọng dù JS gỡ; **non-200 không render JS**.
  - **Giới hạn fetch Googlebot:** **2MB HTML / 64MB PDF** (inline CSS/base64 dễ đẩy nội dung & JSON-LD ra ngoài giới hạn). Spam policy *back-button hijacking* (enforce 15/06/2026).
- **Mốc schema Google đã bỏ (2024–2026):** không khuyên làm **`FAQPage` rich results** (07/05/2026), `HowTo` (09/2023), sitelinks search box (11/2024), `Practice Problem` (01/2026), `SpecialAnnouncement` (07/2025), `CourseInfo`/`EstimatedSalary`/`LearningVideo`/`ClaimReview`/`VehicleListing` (06–09/2025). *(Vẫn sống: `Book Actions`, `Dataset`; mở rộng `QAPage` 03/2026; thêm `Product.hasAdultConsideration` 05/2026.)* Chú ý luật quảng cáo y tế/đánh giá từng nước (vd. cấm tự hiển thị self-serving `aggregateRating`, không lách sang `CreativeWorkSeries`).
- **Backlink / pSEO:** đo **page-level link gap** (không so DR tổng); tránh pSEO rập khuôn đổi biến, ưu tiên dữ liệu độc quyền (*proprietary > product-derived > UGC > licensed > public*) và đặt subfolder thay vì subdomain.
- **Kiểm định khuyến nghị (Falsifiability):** mỗi đề xuất quan trọng ghi rõ: *dựa trên quan sát nào · `Unblocks / Depends On` · **làm sao biết cách sửa này thất bại?** · chỉ số dẫn (leading indicator)*.
