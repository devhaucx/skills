# Lưu kết quả vào Vault (chỉ khi `vault + web`)

Luôn hỏi xác nhận trước khi tạo mới hoặc cập nhật ghi chú trong vault.

## Sau chế độ `idea`
- **Nếu `GO` hoặc `MAYBE`:** tạo ghi chú mới (`status: idea` hoặc `active`, `project: <slug>`, `type: plan`, `sources:` gồm các URL web đã kiểm chứng, `updated: YYYY-MM-DD`) chứa:
  - Kết luận (`GO` / `MAYBE`), mục tiêu ban đầu (kiếm tiền / side project / học / vui) và lý do chính
  - Phương án đã chọn và phương án đã loại (kèm lý do)
  - Tóm tắt thị trường, thứ tận dụng lại được, và Eureka (nếu có)
  - Việc làm ngay (1–2 ngày, có ngày và con số)
- **Nếu `DROP`:** chỉ khi người dùng muốn, ghi 2–3 dòng lý do loại bỏ để sau này không nghĩ lại vòng tròn.
- **Nếu đi nhánh pivot:** lưu bản quyết định một trang (vấn đề, hướng chọn, tiêu chí dừng có ngày + con số, việc làm ngay).

## Sau chế độ `grill` (Smart Merge)
Cập nhật trực tiếp vào ghi chú dự án đã có (giữ lịch sử cũ nguyên vẹn trong `_raw/` nếu có, chỉ hỏi lại khi mâu thuẫn trực tiếp) với đúng 4 khối gọn:

```markdown
## Quyết định đã khóa (ADR)
- **Phương án chọn:** [A/B/C] — *vì sao chọn*
- **Phương án loại bỏ:** [tên] — *vì sao bỏ*
- **Thuật ngữ / phạm vi chốt:** [định nghĩa ngắn gọn nếu cần thống nhất]

## Ngoài phạm vi giai đoạn 1 (NOT in scope)
- [việc cố tình chưa làm]

## Điểm gãy & Điểm còn mở (Failure Modes & Unresolved)
- **Rủi ro lớn nhất:** [...]
- **Còn mở:** [...]

## Vạch sống còn (Kill / Success Line)
- **Mốc kiểm tra:** `YYYY-MM-DD` — **Tiêu chí `CONTINUE`:** [con số/bằng chứng cụ thể]; không đạt → `KILL` / pivot.
- **Việc làm ngay:** [1 hành động nhỏ nhất]
```

## Kiểm tra sau khi ghi
- Cập nhật `updated:` + `sources:` (URL hoặc đường dẫn tương đối).
- Cập nhật folder index (`<Folder Name>.md`) với mô tả **≤ 60 ký tự**.
- Thêm đúng 1 dòng `INGEST` vào `04 - Resources/log.md`.
