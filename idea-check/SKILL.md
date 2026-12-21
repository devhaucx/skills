---
name: idea-check
description: Đánh giá và phản biện ý tưởng/dự án bằng vault và web search mới nhất. Dùng với 2 chế độ: `idea` (kiểm tra nhanh tính thực tế) và `grill` (chất vấn gắt, chốt phạm vi & vạch sống còn).
---

# Idea Check

Kiểm tra xem một ý tưởng hay dự án có thực sự đáng làm không bằng **bộ nhớ trong vault** + **dữ liệu web mới nhất**. File này chỉ là bộ khung điều hướng; **đọc đúng file trong `sections/` theo chế độ trước khi chạy**.

## Preflight (xác định trước khi chạy)
1. **Chế độ dữ liệu:**
   - **`vault + web` (mặc định khi có vault):** dùng vault người dùng chỉ định hoặc `VAULT-INDEX.md` trong workspace (chưa có thì hỏi đường dẫn hoặc gợi ý chạy `memory-vault`).
   - **`web-only`:** bỏ qua mọi bước đọc/ghi vault, chỉ tra web và trả kết quả trong chat.
2. **Chế độ đánh giá:**
   - **`idea`** — ý tưởng mới nhen nhóm → đọc [sections/idea.md](sections/idea.md).
   - **`grill`** — đã tìm hiểu và chuẩn bị triển khai → đọc [sections/grill.md](sections/grill.md).
3. **Lưu trữ cuối phiên** *(chỉ khi `vault + web`)* → đọc [sections/vault-output.md](sections/vault-output.md).

## Nguyên tắc chung
- **Chỉ đánh giá & chốt quyết định:** chưa viết code hay dựng dự án.
- **Bằng chứng thực tế:** tra vault bằng chuẩn tìm 3 bước trước; khi tra web, chỉ dùng **từ khóa ngành/danh mục chung** (giữ kín tên nội bộ và bí mật).
- **Phản biện gọn sắc (Clean Terse):** đáp án trước → lý do ngắn → bước tiếp; bỏ xã giao và rào đón.

## Điều kiện hoàn tất
- Đã đọc và thực thi đủ section tương ứng với chế độ đã chọn.
- `idea` kết thúc bằng `GO / MAYBE / DROP` + 1 bước thử nhỏ nhất; `grill` kết thúc bằng phương án đã chọn + `NOT in scope` + `Kill / Success Line` (có ngày và con số cụ thể).
- Mọi thao tác ghi/cập nhật vault đã được người dùng xác nhận.
