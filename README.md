# Skills

Kho skills cá nhân được phân nhóm theo **chức năng** (`<nhóm>/<skill>`). Mọi skill vay mượn cần theo dõi cập nhật upstream đều được đăng ký trong `system/skill-manager/sources.json`; các bộ mượn tạm theo project nằm trong `system/skill-manager/packs.json`.

## Bản đồ Skills

| Skill | Nhóm | Xuất xứ | Tác dụng |
| :--- | :--- | :--- | :--- |
| `memory-vault` | `system/` | Tự xây | Kho bộ nhớ Obsidian 3 lớp (`_raw/`, tri thức biên dịch, `log.md`) với 3 lệnh `WIKI-INGEST`, `WIKI-QUERY`, `WIKI-LINT` |
| `skill-manager` | `system/` | Tự xây | Quản lý vòng đời skills (`pack` mượn tạm bản mới nhất · `keep` giữ lâu dài & đồng bộ 1 lượt) qua `scripts/manage.js` |
| `idea-check` | `productivity/` | Tự xây (chắt lọc) | Khơi thông, mô hình hóa & phản biện ý tưởng đa lĩnh vực (`idea` / `grill`) kết hợp Vault (`Principles Gate`) + Web/Research mới nhất |
| `repo-study` | `productivity/` | Tự xây | Quét nhanh và học 1 repo qua hỏi đáp từng vòng, đối chiếu `vault`/`skills` và chốt `KEEP / SKIP` |
| `grill-me` | `productivity/` | Vay mượn (`sources.json`) | Phỏng vấn nhanh theo Design Tree + Frontier (`➡️ Đề xuất`) để chốt sạch kế hoạch/thiết kế trước khi làm |
| `handoff` | `productivity/` | Vay mượn (`sources.json`) | Đóng gói phiên hiện tại thành bản bàn giao gọn, che secret (lưu `$TMPDIR`, an toàn cho repo công ty) kèm `Suggested Skills` |
| `reframe` | `productivity/` | Vay mượn (`sources.json`) | Gọi đúng thuật ngữ chuyên gia, mượn góc nhìn ngành lân cận và viết lại mô tả bằng từ vựng chuẩn |
| `sharpen` | `productivity/` | Vay mượn (`sources.json`) | Đào sâu đề bài/prompt cấp chuyên gia (sâu hơn, không to hơn) trước khi giao việc |
| `md-report` | `productivity/` | Tự xây | Xuất báo cáo dữ liệu HTML độc lập từ file Markdown (bảng sort, mục lục, callout, in PDF) + chia sẻ qua Cloudflare Quick Tunnel (`--share`) |
| `marketing` | `business/` | Tự xây | Bộ tài liệu & nguyên lý marketing (offer, định giá, lead magnet, nội dung, chuyển đổi) |
| `ai-seo` | `business/` | Vay mượn (`sources.json`) | Tối ưu hiển thị AI (AEO/GEO), audit crawler `robots.txt`/WAF (`check-ai-crawlers.mjs`), agent-readiness & tránh bẫy SEO cũ |
| `competitor-teardown` | `business/` | Vay mượn (`sources.json`) | Phân tích ngược đối thủ (`teardown.mjs` 22 subcommands), cluster 6 tuần, chuẩn bằng chứng & battle card trung thực |
| `measurement-tracking` | `business/` | Vay mượn (`sources.json`) | Conversion tracking, attribution, analytics 4 luật, A/B testing (ASA p-value) & audit paid ads (`Unknown ≠ Fail`) |
| `marketing-ops` | `business/` | Vay mượn (`sources.json`) | Shared context `product-marketing.md` (`Costs us` + `Learnings`), agent loops 9 phần, repo-to-launch/claim-drift, dissenter & cold email guardrails |
| `seo-audit` | `business/` | Vay mượn (`sources.json`) | Audit SEO kỹ thuật & nội dung 9 hạng mục, SEO Drift 17 rule diff, SERP-overlap clustering, SXO & cổng đủ dữ liệu backlink |
| `ship-judge` | `dev/` | Tự xây (chắt lọc) | Kiểm định độc lập trước khi ship: Judge + triage bằng bằng chứng, Stranger Test từ bản sạch, Cut Plan khi gấp deadline |
| `law-check` | `dev/` | Tự xây (chắt lọc) | Kiểm tra tuân thủ pháp luật mới nhất theo quốc gia (`vi/`) cho repo/website/mobile app, kèm cơ chế tự kiểm chứng độ mới nguồn luật |
| `code-review` | `dev/` | Vay mượn (`sources.json`) | Review diff/PR hoặc audit repo theo rủi ro thực tế (caller ngoài diff, expected load, finding 4 phần) + quét sổ nợ `shortcut:` |
| `unslop-ui` | `dev/` | Tự xây (chắt lọc) | Biến giao diện AI/vibecoded thành UI có cá tính riêng qua Audit → Direction 5 dòng → 9 lượt thiết kế chuẩn |
| `agent-guards` | `dev/` | Vay mượn (`sources.json`) | Mẫu guard bảo mật tất định cho AI agent (read-only SQL, budget gate, credential isolation, SSRF DNS-pinning, safe Git/PR publishing) |
| `humanizer` | `content/` | Vay mượn (`sources.json`) | Cắt mùi "văn AI" & biên tập văn xuôi **tiếng Việt + tiếng Anh** (hợp nhất `unslop` + `blader/humanizer` v5.0.2): 26 patterns A–F, bảo vệ nghĩa/quote, voice matching, 4 chế độ output |
| `short-form` | `content/` | Vay mượn (`sources.json`) | Tạo kịch bản video ngắn + beat sheet (`hooks.md` 26 công thức), carousel, caption (Job A/B), stories & repurpose (kèm `content/templates/voice.md`) |
| `social-growth` | `content/` | Vay mượn (`sources.json`) | Chiến lược tăng trưởng: nghiên cứu outlier & swipe file, kế hoạch tuần từ chuyện thật, hậu kiểm (hook vs profile) và rubric profile 100 điểm |
| `social-engage` | `content/` | Vay mượn (`sources.json`) | Tương tác thật: 9 kiểu comment, triage reply 6 bucket (`QUESTION → REEL`), DM theo trigger + 2 follow-up (chống spam/ToS) |
| `visual-prompt` | `content/` | Tự xây (chắt lọc) | Làm rõ ý thiết kế ảnh & video AI (kiểu `grill-me`) → Visual Spec + prompt 6 khóa (tách vai `@image`, khóa màu/chất liệu, camera/lens, negative space, shot sequence) |

## 3 Luồng điều phối chuẩn & Phân ranh cặp dễ nhầm
- **Build / Dev:** `idea-check` → `reframe` / `sharpen` → `grill-me` → *(code)* → `code-review` → `ship-judge` → `handoff`
- **Content / Growth:** `social-growth` → `short-form` / `visual-prompt` → `humanizer` *(VN + EN, đã gộp `unslop`)* → `social-engage` / `measurement-tracking`
- **Research / Knowledge:** `repo-study` / `competitor-teardown` → `memory-vault` (`WIKI-INGEST`) → `md-report`

| Cặp dễ nhầm | Khác biệt cốt lõi |
| :--- | :--- |
| `idea-check` vs `grill-me` | `idea-check`: chưa chắc có nên làm không (soi thị trường, bằng chứng, `Kill Line`) · `grill-me`: đã quyết làm, chốt sạch thiết kế/kế hoạch |
| `sharpen` vs `reframe` | `sharpen`: làm sâu đề bài/prompt trước khi giao AI · `reframe`: chuẩn hóa từ vựng chuyên gia & góc nhìn ngành lân cận |

## Setup máy mới (1 lệnh)
Clone repo `devhaucx/skills` rồi chạy:
```bash
node system/skill-manager/scripts/manage.js link
```
Tự động symlink toàn bộ skills vào `~/.claude/skills`, `~/.agents/skills`, `~/.gemini/antigravity-cli/skills` và symlink `system/GLOBAL-RULES.md` vào `~/.claude/CLAUDE.md`, `~/.agents/AGENTS.md`, `~/.gemini/config/AGENTS.md`.

## Quy ước mở rộng
- Thêm lĩnh vực mới (ví dụ `finance/`) ngang hàng với `system/`, `productivity/`, `business/`, `content/`, `dev/`.
- Cập nhật bảng trên và `system/skill-manager/sources.json` (nếu là skill vay mượn) khi thêm hoặc gỡ skill.
