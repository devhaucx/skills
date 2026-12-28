---
name: repo-study
description: Phân tích và học nhanh 1 repo qua hỏi đáp từng vòng. Dùng khi dán `<path|url>` và chọn mục tiêu `vault`, `skills`, hoặc `general` để tìm điểm mới và phần áp dụng được.
---

# Repo Study

Phân tích 1 repo qua đối thoại ngắn, từng vòng — giúp nắm đúng bản chất, lọc ra điểm thực sự mới, và đối chiếu trực tiếp với kho hiện có trước khi quyết định lưu hay bỏ qua.

## Đầu vào
- **Nguồn cần học:** đường dẫn local hoặc Git URL (nếu là URL, clone nông `git clone --depth 1` vào `/tmp/skill-cache/<id>`).
- **Mục tiêu (chọn ngay từ đầu; nếu chưa nêu thì hỏi 1 câu rồi dừng):**
  - `vault` — đối chiếu với vault mà người dùng chỉ định (hoặc vault hiện hành qua `memory-vault` / `VAULT-INDEX.md` trong workspace).
  - `skills` — đối chiếu với kho skills hiện hành (hoặc đường dẫn người dùng đưa) để xem có quy tắc/skill nào đáng thêm hoặc gộp.
  - `general` — nắm nhanh bài toán, kiến trúc lõi và các ý tưởng đáng chú ý.

## Nguyên tắc
- **Học theo 2 lượt (không trả lời vội):**
  1. **Lượt 1 — Bản đồ:** đọc cây thư mục, `README.md`, `SKILL.md` (nếu có) và danh mục tài liệu (`docs/`, `references/`, `sources/`, `skills/*/SKILL.md`...) để nắm toàn bộ phạm vi. *(Repo quá mỏng/chỉ có 1 file: tóm tắt thẳng 3–5 dòng thay vì ép đủ mục.)*
  2. **Lượt 2 — Đọc chuyên sâu chức năng:** đọc kỹ mọi file mô tả **chức năng hay, cơ chế, nguồn dữ liệu, quy trình và giới hạn** trước khi kết luận. **Không sa đà đọc code triển khai** trừ khi người dùng yêu cầu riêng. Với **repo lớn/nhiều file**, giao sub-agent đọc theo từng nhóm ở context riêng rồi gom kết quả về.
- **Tiêu chuẩn lọc bền vững (Future-proof):** ưu tiên giữ lại các cơ chế **review độc lập, làm rõ vấn đề, phát hiện điểm mù và kiểm chứng thật** (giá trị lâu dài dù model mạnh lên). Bỏ qua hoặc hạ ưu tiên các hướng dẫn *"cách code chi tiết"* hay hạ tầng nặng dễ lỗi thời.
- **Giữ nhịp gọn (Clean Terse):** đáp án trước → lý do ngắn → bước tiếp. Đủ ý, không bỏ sót chức năng quan trọng; giữ nguyên đường dẫn và tên kỹ thuật.
- **Đi theo từng vòng:** mỗi lượt chỉ đưa **2–3 hướng/câu hỏi gợi mở** để người dùng chọn nhánh muốn đào sâu, rồi chờ phản hồi.

## Quy trình

### Bước 1 — Quét 2 lượt & tổng hợp đầy đủ
1. Hoàn tất **Lượt 1 (Bản đồ)** và **Lượt 2 (Đọc chuyên sâu chức năng)** theo nguyên tắc trên trước khi trả lời.
2. Trình bày gọn nhưng đủ ý:
   - **Bài toán repo giải quyết & toàn bộ nhóm chức năng chính** (kèm đường dẫn file đã đọc)
   - **Điểm hay / cơ chế nổi bật** (tập trung *làm được gì & tại sao hay*, không đọc code vụn)
   - **Nguồn dữ liệu / cách cập nhật** (nếu repo có quản lý tri thức, dữ liệu hoặc luật)
   - **Trade-off, Giới hạn & Phần còn thiếu** (điểm yếu, phụ thuộc, chỗ *chính repo chưa có / chưa xác minh*, và file nào chưa đọc hết)
   - *(Nếu mode là `vault` hoặc `skills`)* **So sánh với kho hiện có:** trùng gì · mới gì · đáng chú ý gì.

### Bước 2 — Vòng hỏi đáp đào sâu (lặp cho tới khi người dùng chốt)
Đưa ra **2–3 câu hỏi gợi mở** đánh số (`Q1`, `Q2`, `Q3`) kèm đề xuất ngắn hướng đào sâu (`➡️`), xoay quanh:
- Cơ chế nào bên trong đáng mổ xẻ tiếp?
- Điểm mới nào có khả năng áp dụng vào hệ thống/dự án hiện tại?
- Phần nào dư thừa hoặc không hợp bối cảnh (nên bỏ qua)?

Chờ người dùng chọn/hỏi tiếp rồi mới đọc sâu đúng phần được chọn.

### Bước 3 — Chốt `KEEP / SKIP` & chuyển tiếp (khi người dùng dừng)
Chốt gọn 2 dòng **Lấy gì (`KEEP`)** và **Bỏ gì (`SKIP`)**, rồi hỏi 1 dòng hướng xử lý tiếp theo:
- Mode `vault` → chuyển phần `KEEP` sang **`memory-vault` (`WIKI-INGEST`)** (không chép nguyên đoạn hỏi đáp).
- Mode `skills` → chuyển sang **`skill-manager`** kèm gói 3 dòng (`pack`/`keep` · `skills_root` · `KEEP/SKIP`) và giữ nguyên `/tmp/skill-cache/<id>` để không clone lại.
- Không lấy gì → dừng và dọn `/tmp/skill-cache/<id>` nếu đã clone tạm.

## Điều kiện hoàn tất
- Đã tóm tắt bằng chứng thật từ repo (không đoán).
- Đã dọn `/tmp/skill-cache/<id>` nếu clone tạm mà không dùng tiếp.
- Mọi thao tác ghi vào vault hoặc kho skills đều đi qua đúng skill tương ứng sau khi người dùng xác nhận.
