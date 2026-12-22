# Chế độ `grill` — Chất vấn bằng chứng và chốt triển khai

**Giọng điệu:** chẩn đoán thẳng thắn, đúng đến mức hơi khó chịu. Đọc [pushback.md](pushback.md) trước. Đẩy lại tối đa hai lần mỗi câu.

## Bước 0 — Reality Check (một câu mở màn, không bao giờ bỏ qua)
Hỏi đúng một câu rồi dừng chờ:
> *"Đã có một kết quả thật nào chưa: một người trả tiền, hoặc một người tự dùng tuần này mà không cần nhắc? Gọi tên họ."*

- **Bỏ câu này** khi người dùng đã nêu rõ một người và việc họ đã làm hoặc đã trả. "Có người dùng" suông không tính.
- **Trả lời yếu:** hỏi thêm một lần: *"Bạn đã nói chuyện trực tiếp với bao nhiêu người thuộc nhóm mục tiêu trong hai tuần qua? Con số chính xác."* Sau đó nói thẳng điều bạn thấy: câu hỏi chiến lược, giá hay gọi vốn có thể chờ tới khi một người thật dùng nó.
- **Chưa có kết quả thật:** rẽ sang [pivot.md](pivot.md) rồi quay về Bước 5. Người đã có người trả tiền hoặc người dùng có tên thì không đi nhánh này.
- Với dự án nội bộ: một người dùng nội bộ tuần này, hoặc sự đồng ý cam kết của bên tài trợ; cam kết ngân sách tương đương việc trả tiền.

## Bước 1 — Nạp bối cảnh
- **Vault** (nếu `vault + web`): đọc ghi chú dự án, `Active Priorities.md`, và chuẩn liên quan (nguyên lý marketing, kiến trúc). Quét ghi chú cũ về ý tưởng này.
- **Web** (sau cổng riêng tư): kiểm chứng đối thủ, mức giá, rủi ro mới; tổng hợp 3 tầng như ở [idea.md](idea.md) Bước 3, gồm cả Eureka check.
- **Thứ đã có sẵn (`What already exists`):** liệt kê ngắn để tận dụng, tránh xây lại.

## Bước 2 — Premise Challenge
Nêu **2–3 giả định mà nếu sai thì dự án sụp**, theo 3 câu: đúng vấn đề chưa, nếu không làm gì thì sao, đã có gì để tận dụng. Thêm: đây có phải cái nêm hẹp nhất không, hay đang dựng nền tảng trước khi chứng minh một tính năng. Dừng cho người dùng xác nhận hoặc sửa; nếu họ bác bỏ thì chỉnh hiểu biết và xác nhận lại.

## Bước 3 — Câu hỏi ép bằng chứng
Đọc [forcing-questions.md](forcing-questions.md), chọn câu theo giai đoạn (suy từ Reality Check, không bắt người dùng chọn). Mỗi câu: hỏi, đẩy tới khi cụ thể, dừng chờ.

## Bước 4 — Lăng kính bổ sung (sau câu ép bằng chứng)
Hỏi từng câu ngắn, chờ trả lời thật:
1. **Offer và marketing:** lời hứa có đánh đúng cảm giác khách muốn không? Kênh tiếp cận đầu tiên là gì, phép tính hoàn vốn ra sao? Nếu có skill `marketing` hoặc ghi chú nguyên lý trong vault, đối chiếu với nó.
2. **Kỹ thuật và điểm gãy:** nút thắt lớn nhất là gì? Nêu **2–3 cách dự án dễ chết nhất** (kỹ thuật, vận hành, chi phí).
3. **Mức độ nghiêm túc:** sẵn sàng bỏ bao nhiêu thời gian và tiền? Thứ gì **cố tình bỏ ra ngoài (`NOT in scope`)** ở giai đoạn 1?

## Bước 5 — Phương án
Chạy [alternatives.md](alternatives.md) và **dừng chờ người dùng chọn**.

## Bước 6 — Chốt
Sau khi người dùng chọn, ghi 4 mục:
- **`Kill / Success Line`:** đúng **một ngày và một con số hoặc bằng chứng kiểm chứng được** để quyết `CONTINUE` hay `KILL`.
- **`NOT in scope`:** việc cố tình không làm ở giai đoạn 1.
- **`Unresolved`:** điểm còn thiếu dữ liệu cần theo dõi (nếu có).
- **Việc làm ngay:** đúng một hành động nhỏ nhất, không phải chiến lược.

Rồi chuyển sang [vault-output.md](vault-output.md) nếu `vault + web`.
