# Lưu kết quả vào Vault (ủy quyền cho `memory-vault`, chỉ khi `vault + web`)

**Nguyên tắc:** `idea-check` chỉ chuẩn bị **payload đã chắt lọc** (không lưu lịch sử chat thừa); mọi thao tác tìm trùng, đặt `aliases:`, nối `[[wikilink]]`, ghi `sources:` tương đối, cập nhật folder index và 1 dòng `INGEST` vào `04 - Resources/log.md` tuân theo **quy ước hiện hành trong `VAULT-INDEX.md` và `memory-vault` (`WIKI-INGEST`)**.

Luôn hỏi xác nhận trước khi ghi. Chat trả gọn (Clean Terse), nhưng nội dung lưu vào file `.md` phải **đủ ý và ngữ cảnh** để đọc lại sau nhiều tháng vẫn hiểu ngay.

## Chọn đúng vị trí theo `VAULT-INDEX.md` (chống lưu rác vào `brain`)
- **`scan`:** **KHÔNG ghi vào `brain`.** Chỉ phân loại trên Google Keep (`GRILL` / `PARK` / `DROP`).
- **`idea` (`status: idea`, chưa qua `grill`):** **KHÔNG tạo hồ sơ trong `02 - Projects/`** để giữ sạch bản đồ dự án. Chỉ lưu vào `04 - Resources/synthesis/<slug>.md` (hoặc `/ingest`) nếu có **tri thức/nghiên cứu đáng tích lũy lâu dài**.
- **`grill` (`status: active`, đã chốt `GO` + `Kill Line`):** **Lưu tách 2 file liên kết chéo** (giữ thẻ Telegram gọn mà không mất bối cảnh gốc):
  1. `02 - Projects/<slug>.md` — **Thẻ điều hành** (dùng khối `Title: ... / Origin: ... / Baseline: ... / Goal / Kill Line / Bottleneck / Next Steps <= 5` trên `flowbot`).
  2. `02 - Projects/dossiers/<slug>-grill.md` — **Hồ sơ Grill đầy đủ** (lưu nguyên vẹn Origin, Baseline `L0/L1/L2`, Web 3 tầng + URL, Panel 5 góc nhìn, Unit Economics, kịch bản biên, lý do chọn/loại phương án; link ngược `[[<slug>]]` và được link từ `<slug>.md` qua `[[<slug>-grill]]`).
  - Cân nhắc thêm 1 dòng vào **`Active Priorities.md`** nếu là Main Quest.
- **`DROP`:** chỉ khi người dùng muốn, ghi 2–3 dòng lý do loại bỏ vào `00 - Inbox/` hoặc note cũ để tránh nghĩ lại vòng tròn.

## Payload tối giản cần lưu
### Sau chế độ `idea`
- Frontmatter chuẩn (`status: idea`, `project: <slug>`, `type: plan`, `aliases: [...]`, `sources: [...]`, `updated: YYYY-MM-DD`).
- **Tóm tắt & Mô hình lõi:** loại sản phẩm, mục tiêu, 2–4 thành phần lõi + sơ đồ ASCII (5–8 dòng).
- **Đối chiếu Nguyên tắc & Thị trường:** `[[wikilink]]` nguyên tắc khớp/vi phạm + đối thủ/khoảng trống (kèm URL) + Eureka (nếu có).
- **Phương án chọn / loại** (kèm lý do) + **Kết luận (`GO`/`MAYBE`)** + **1 việc làm ngay** (ngày + con số).
- *(Nhánh pivot: lưu bản quyết định 1 trang gồm vấn đề, hướng chọn, tiêu chí dừng có ngày + con số, việc làm ngay.)*

### Sau chế độ `grill` (Smart Merge theo `memory-vault`)
Gộp gọn đúng 5 khối vào ghi chú dự án (chỉ hỏi lại khi mâu thuẫn trực tiếp với nội dung cũ):

```markdown
## Quyết định đã khóa (ADR)
- **Phương án chọn:** [A/B/C] — *vì sao chọn*
- **Phương án loại bỏ:** [tên] — *vì sao bỏ*
- **Thực thể / thành phần lõi:** [2–4 khái niệm đã gọt]
- **Đối chiếu nguyên tắc:** [[...]] *(khớp / lưu ý)*

## Luồng vận hành & Kịch bản biên
- [Sơ đồ ASCII 5–8 dòng có nhánh lỗi chính]

## Kinh tế & Phạm vi giai đoạn 1 (NOT in scope)
- **Unit Economics (nếu có):** [Giá bán − Chi phí/giờ công = Lãi ròng / đơn; trần công suất]
- **NOT in scope:** [việc cố tình chưa làm]

## Điểm gãy & Điểm còn mở (Failure Modes & Unresolved)
- **Rủi ro lớn nhất:** [...]
- **Còn mở:** [...]

## Vạch sống còn & Handoff (Kill / Success Line)
- **Mốc kiểm tra:** `YYYY-MM-DD` — **Tiêu chí `CONTINUE`:** [con số/bằng chứng cụ thể]; không đạt → `KILL` / pivot.
- **Việc làm ngay:** [1 hành động nhỏ nhất]
- **Handoff:** [Software → `grill-with-docs` · Vật lý/Dịch vụ → mẫu thử/quy trình batch 1]
```
