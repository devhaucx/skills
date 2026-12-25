---
name: ship-judge
description: Kiểm định độc lập trước khi ship hoặc chốt deadline: vòng lặp Judge phản biện, triage bằng bằng chứng, Stranger Test từ bản sạch, và Cut Plan theo luồng chính.
---

# Ship Judge

Tách hẳn vai **người làm** và **người chấm** để phát hiện điểm mù trước khi giao sản phẩm. Không dạy cách code — chỉ giữ cơ chế **review, phản biện và kiểm chứng thật**.

## 1. Giao thức Judge độc lập
- Giao bản chạy thật + brief ngắn (mục tiêu, luồng chính, lệnh chạy) cho **sub-agent / model khác** với ngữ cảnh sạch — **không** gửi kèm lời tự biện hộ hay ý kiến chủ quan của người xây.
- Câu hỏi duy nhất cho Judge: *"Sản phẩm này đã sẵn sàng giao cho người lạ dùng chưa? Hãy tìm mọi lỗi, ca biên và chỗ gây kẹt."*
- **Triage bắt buộc mọi finding** (mỗi dòng 1 quyết định kèm **bằng chứng kiểm chứng được**: commit, file path, output lệnh hoặc ảnh chụp):
  - `accept` — sửa tận gốc và chạy kiểm chứng lại.
  - `reject` — chỉ hợp lệ khi có bằng chứng thật (câu *"không đồng ý"* không được tính).
  - `defer` — ghi rõ chi phí/lý do hoãn; **blocker không được defer**.
- Nếu **từ chối > 50%** số finding, bắt buộc rà soát lại để tránh thiên kiến tự bảo vệ.
- **Điều kiện dừng vòng lặp:** đạt `ship` (không còn blocker/major), **`stall`** (3 vòng liên tiếp không giảm blocker/major), hoặc chạm trần số vòng đã định.

## 2. Stranger Test (chạy từ bản sạch)
- Checkout/copy bản hiện tại sang thư mục sạch mới (không dựa vào cache hay tri thức trong đầu).
- Làm đúng theo `README.md` từng chữ để hoàn thành **luồng chính**; mọi bước phải tự đoán đều là bug.
- Kiểm tra **trạng thái rỗng, đầu vào sai và lỗi** ngang hàng với luồng thành công.

## 3. Cut Plan (khi gấp deadline)
- Kiểm kê từng tính năng bằng **chạy thật** (không chỉ đọc code): đánh dấu `works` / `half` / `broken`.
- Ẩn hoặc gỡ sạch mọi phần `half`/`broken` ngoài luồng chính khỏi giao diện/menu để không dẫn tới ngõ cụt. Không thêm tính năng mới.
- Chốt báo cáo ngắn 3 mục: **Chạy được (`Works`) · Đã cắt (`Cut` + cách bật lại) · Lỗi đã biết (`Known problems`)**.
