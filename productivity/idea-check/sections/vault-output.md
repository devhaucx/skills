# Lưu kết quả vào Vault (ủy quyền cho `memory-vault`, chỉ khi `vault + web`)

**Nguyên tắc:** `idea-check` chỉ chuẩn bị **payload đã chắt lọc** (không lưu lịch sử chat thừa); mọi thao tác tìm trùng, đặt `aliases:`, nối `[[wikilink]]`, ghi `sources:` tương đối, cập nhật folder index và 1 dòng `INGEST` vào `04 - Resources/log.md` tuân theo **quy ước hiện hành trong `VAULT-INDEX.md` và `memory-vault` (`WIKI-INGEST`)**.

Luôn hỏi xác nhận trước khi ghi. Chat trả gọn (Clean Terse), nhưng nội dung lưu vào file `.md` phải **đủ ý và ngữ cảnh** để đọc lại sau nhiều tháng vẫn hiểu ngay.

## Chọn đúng vị trí theo `VAULT-INDEX.md`
- **`idea` (`status: idea`, chưa triển khai chính thức):** lưu vào `00 - Inbox/<slug>.md` (hoặc `04 - Resources/synthesis/<slug>.md` nếu đã chốt phương án rõ).
- **`grill` (`status: active`, đã chốt triển khai):** Smart Merge vào ghi chú dự án đã có; nếu là dự án mới, đề xuất tạo thư mục dự án theo quy ước `VAULT-INDEX.md`, hỏi xác nhận thêm 1 dòng vào **`Active Priorities.md`** và mục `## Projects` (không tự sửa `VAULT-INDEX.md` nếu chưa được duyệt).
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
