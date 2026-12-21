---
name: idea-check
description: Đánh giá và phản biện ý tưởng/dự án dựa trên bộ nhớ vault và web search mới nhất. Dùng với 2 chế độ: `idea` (kiểm tra nhanh tính thực tế) và `grill` (chất vấn sâu mức độ khả thi & nghiêm túc).
---

# Idea Check

Kiểm tra xem một ý tưởng hay dự án có thực sự đáng làm hay không bằng **bộ nhớ trong vault** + **dữ liệu web mới nhất**.

## Đầu vào & Preflight
- **Ý tưởng / dự án cần đánh giá** và **chế độ** (`idea` hoặc `grill`).
- **Chế độ dữ liệu (chọn trước khi chạy):**
  - **`vault + web` (mặc định khi có vault):** xác định/setup vault trước (nếu chưa có `VAULT-INDEX.md` trong workspace hoặc chưa nêu đường dẫn, hỏi đường dẫn vault hoặc gợi ý chạy `memory-vault` để setup trước) → tra bộ nhớ + web search → lưu/cập nhật kết quả vào vault.
  - **`web-only` (không cần vault, không lưu trữ):** bỏ qua bước đọc/ghi vault, chỉ đánh giá bằng web search mới nhất và trả kết quả trực tiếp trong chat.
- **Chế độ đánh giá:**
  - `idea` — ý tưởng mới nhen nhóm: kiểm tra nhanh có thực tế và đáng theo không.
  - `grill` — đã tìm hiểu một thời gian: chất vấn gắt để kiểm tra độ khả thi, sự nghiêm túc và độ khớp với tiêu chuẩn trong vault (ví dụ nguyên lý marketing, kiến trúc, ưu tiên).

## Nguyên tắc
- **Mặc định chỉ đánh giá:** tạo bản nhận định/quyết định, chưa viết code hay dựng dự án.
- **Đứng trên bằng chứng:** tra vault bằng chuẩn tìm 3 bước trước; khi tra web, chỉ search **từ khóa ngành/danh mục chung** (giữ kín tên nội bộ/bí mật) để lấy dữ liệu đối thủ, giá, xu hướng mới nhất.
- **Phản biện thẳng, gọn (Clean Terse):** đáp án trước → lý do ngắn → bước tiếp; chỉ ra lỗ hổng thật, khen vừa đủ.
- **Khép từng vòng ở chế độ `grill`:** hỏi từng câu/cụm ngắn sắc bén và chờ người dùng trả lời thật trước khi đi tiếp.

## Chế độ 1 — `idea` (Kiểm tra thực tế nhanh)
1. **Tra vault:** tìm ghi chú liên quan, dự án trùng lặp, và đối chiếu với `Active Priorities.md`.
2. **Tra web (từ khóa chung):** kiểm tra nhu cầu thật, đối thủ hiện có, mô hình giá và rủi ro thị trường mới nhất.
3. **Đưa phán quyết trong ≤ 10 dòng:**
   - **Trong vault đã có gì:** `[[...]]` (hoặc *chưa có*).
   - **Thực tế thị trường (kèm nguồn web):** ai đang làm, khoảng trống có thật hay không.
   - **Độ khớp ưu tiên hiện tại:** phục vụ hay đang làm loãng mục tiêu.
   - **Kết luận:** **`GO`** (đáng thử ngay) · **`MAYBE`** (cần kiểm chứng thêm 1 điểm) · **`DROP`** (không đáng làm).
4. **Lưu vào vault (khi người dùng xác nhận):**
   - `GO` / `MAYBE` → tạo ghi chú mới (`status: idea` hoặc `active`) gồm kết luận, bằng chứng web (`sources:` URL), lý do và bước thử nhỏ nhất; cập nhật folder index (≤ 60 ký tự) + ghi 1 dòng vào `log.md`.
   - `DROP` → nếu người dùng muốn, ghi ngắn 2–3 dòng lý do loại bỏ để sau này không nghĩ lại vòng tròn.

## Chế độ 2 — `grill` (Chất vấn sâu & quyết định triển khai)
1. **Nạp bối cảnh:** đọc ghi chú dự án trong vault, `Active Priorities.md`, và các chuẩn liên quan nếu có (ví dụ skill `marketing` / ghi chú nguyên lý trong vault).
2. **Thử thách giả định gốc (Premise Challenge):** nêu thẳng 2–3 giả định mà **nếu sai thì toàn bộ dự án sụp**.
3. **Chạy các vòng chất vấn sắc (lặp tới khi rõ):** qua đúng 4 lăng kính:
   - **Nhu cầu thật & bằng chứng:** ai thực sự trả tiền/dùng? bằng chứng nào là thật (không phải lời khen xã giao)?
   - **Offer & Marketing:** lời hứa có giải quyết đúng cảm giác khách muốn không? kênh tiếp cận & phép toán hoàn vốn ra sao?
   - **Kỹ thuật & vận hành:** phiên bản nhỏ nhất chạy được là gì? nút thắt lớn nhất nằm ở đâu?
   - **Mức độ nghiêm túc & rủi ro chết dự án:** sẵn sàng bỏ bao nhiêu thời gian/tiền? lý do khả năng cao nhất khiến dự án thất bại?
4. **Chốt vạch sống còn (Kill / Success Line):** đưa ra **1 mốc ngày + 1 con số/bằng chứng cụ thể** để phân định rõ `CONTINUE` hay `KILL`, kèm 1 việc nhỏ nhất phải làm ngay tiếp theo.
5. **Cập nhật vault (khi người dùng xác nhận):** **Smart Merge** thẳng vào ghi chú dự án đã có (thêm điểm yếu đã lộ, quyết định đã chốt, `Kill / Success Line`, cập nhật `updated:` + `sources:`, ghi 1 dòng vào `log.md`).

## Điều kiện hoàn tất
- Đã đối chiếu cả vault lẫn dữ liệu web mới nhất (không search thông tin nhạy cảm).
- `idea` kết thúc bằng phán quyết `GO / MAYBE / DROP`; `grill` kết thúc bằng `Kill / Success Line` có ngày + con số cụ thể.
- Mọi thao tác tạo/cập nhật ghi chú trong vault đã được người dùng xác nhận.
