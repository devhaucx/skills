# Chế độ `grill` — Chất vấn bằng chứng, kịch bản biên và chốt triển khai

**Giọng điệu:** chẩn đoán thẳng thắn, đúng đến mức hơi khó chịu. Đọc [pushback.md](pushback.md) trước. Đẩy lại tối đa hai lần mỗi câu.

**Kế thừa từ `idea`:** nếu vừa chuyển từ `idea` sang (hoặc Vault đã có note `status: idea`), giữ nguyên *Mô hình lõi*, *Web 3 tầng* và *Phương án đã chọn* — không hỏi lại từ đầu, chỉ nâng cấp thêm *Reality Check / Q1–Q6 / Unit Economics / Kịch bản biên* (thêm nhánh lỗi vào sơ đồ ASCII) và chốt `Kill Line`.

## Bước 0 — Kill-Check từ Vault & Reality Check (không bao giờ bỏ qua)
1. **Kill-Check tự động** (nếu `vault + web` và note dự án cũ đã có `Vạch sống còn (Kill / Success Line)` mà ngày `YYYY-MM-DD` đã qua): mở màn bằng chính cam kết đó (*"Mốc YYYY-MM-DD đã qua: kết quả thực tế có đạt tiêu chí `CONTINUE` không?"*) trước khi bàn tiếp.
2. **Founder Baseline Gate (`Origin & L0 / L1 / L2`):** xác nhận ngắn gọn *(bỏ qua nếu đã có từ `idea` hoặc đề bài)*: ý tưởng bắt nguồn từ đâu/link nào + **vạch xuất phát thực tế**:
   - **`L0` (chưa tự làm thật):** Cấm sinh task bán hàng/xuống tiền lớn. Bước 1–2 bắt buộc là tự làm thử rẻ nhất (*trồng sống 1 chậu 7–14 ngày · test ví phụ `$10–$20` · dùng thử prototype 3 ngày*). Nếu người dùng đòi nghiên cứu thêm nhiều bài trước khi làm → **chặn lại**, giao 1 bài tập tay `≤ 2 giờ` để nâng lên `L1`.
   - **`L1` (đã tự làm, chưa có khách):** Bỏ học cơ bản → tập trung Unit Economics + giao thử cho 1–5 người có tên.
   - **`L2` (đã có người dùng/trả tiền):** Bỏ kiểm chứng sơ khai → đánh thẳng điểm nghẽn mở rộng.
3. **Reality Check** (hỏi đúng một câu mở, không mớm lời, rồi dừng chờ):
   > *"Đã có một kết quả thật nào chưa: một người trả tiền, hoặc một người tự dùng/đặt thử tuần này mà không cần nhắc? Gọi tên họ."*

- **Bỏ câu này** khi người dùng đã nêu rõ một người và việc họ đã làm hoặc đã trả. "Có người dùng" suông không tính.
- **Trả lời yếu:** hỏi thêm một lần: *"Bạn đã nói chuyện trực tiếp với bao nhiêu người thuộc nhóm mục tiêu trong hai tuần qua? Con số chính xác."* Sau đó nói thẳng điều bạn thấy: câu hỏi chiến lược, giá hay mở rộng có thể chờ tới khi một người thật dùng/mua nó.
- **Chưa có kết quả thật:** rẽ sang [pivot.md](pivot.md) rồi quay về Bước 5. Người đã có người trả tiền hoặc người dùng có tên thì không đi nhánh này.
- Với dự án nội bộ: một người dùng nội bộ tuần này, hoặc sự đồng ý cam kết của bên tài trợ; cam kết ngân sách tương đương việc trả tiền.

## Bước 1 — Nạp bối cảnh & Đối chiếu nguyên tắc (Principles Gate)
- **Vault (`memory-vault` 3 bước, nếu `vault + web`):** đọc ghi chú dự án, `Active Priorities.md`, và **bắt buộc đối chiếu các nguyên tắc đã lưu** trong `concepts/`, `synthesis/`, `references/` (kinh doanh, marketing, offer, định giá, kiến trúc...). Ghi rõ ý tưởng đang **Khớp `[[...]]`** hay **Vi phạm/Cảnh báo `[[...]]`**; chưa có nguyên tắc thì nêu rõ để bổ sung sau.
- **Web** (sau cổng riêng tư): kiểm chứng đối thủ, mức giá, rủi ro mới; tổng hợp 3 tầng như ở [idea.md](idea.md) Bước 4, gồm cả Eureka check.
- **Thứ đã có sẵn (`What already exists`):** liệt kê ngắn để tận dụng (code, vật liệu, công cụ, kênh sẵn có), tránh làm lại từ đầu.

## Bước 2 — Premise Challenge
Nêu **2–3 giả định mà nếu sai thì dự án sụp**, theo 3 câu: đúng vấn đề chưa, nếu không làm gì thì sao, đã có gì để tận dụng. Thêm: đây có phải cái nêm hẹp nhất không, hay đang dựng cả hệ thống/dòng sản phẩm lớn trước khi chứng minh một thứ đơn giản. Dừng cho người dùng xác nhận hoặc sửa; nếu họ bác bỏ thì chỉnh hiểu biết và xác nhận lại.

## Bước 3 — Câu hỏi ép bằng chứng
Đọc [forcing-questions.md](forcing-questions.md), chọn câu theo giai đoạn (suy từ Reality Check, không bắt người dùng chọn). Mỗi câu: hỏi mở từng câu, đẩy tới khi cụ thể, dừng chờ.

## Bước 4 — Chuyên sâu, Kịch bản biên & Mô hình vận hành
Hỏi từng câu ngắn, chờ trả lời thật, **khớp đúng loại sản phẩm**:
1. **Offer, kênh & Kinh tế đơn vị (Unit Economics):** lời hứa có đánh đúng thứ khách muốn không? Kênh tiếp cận đầu tiên là gì? Với **sản phẩm vật lý / thủ công / thương mại / dịch vụ**, bắt buộc chốt phép tính 3 dòng: `Giá bán − (Giá vốn + đóng gói/ship + tỷ lệ hỏng + giờ công) = Lãi ròng / đơn` và **trần công suất/tháng**. Đối chiếu trực tiếp với nguyên tắc marketing/kinh doanh trong Vault (nếu có).
2. **Kịch bản biên cụ thể (Concrete Edge-Case Scenario):** đọc [modeling.md](modeling.md). Gọt lại mọi thuật ngữ còn mờ, rồi dựng **1–2 tình huống sự cố thực tế** để ép lộ điểm gãy trước khi làm:
   - *Phần mềm/App:* ví dụ job chạy lúc 17:00 bị lỗi API/hết token, dữ liệu rỗng, hoặc user đóng app → trạng thái và UX xử lý ra sao? (Bật lăng kính `Trigger · Push right · Checkpoint · Brief` nếu có automation/workflow.)
   - *Sản phẩm vật lý/Thủ công/3D/Terrarium:* ví dụ hàng bị vỡ/chết cây khi vận chuyển, sai kích thước in, đứt nguồn vật liệu, hoặc khách đổi trả → quy trình xử lý và chi phí chịu ra sao?
   - *Dịch vụ:* ví dụ khách gửi thiếu thông tin, đổi yêu cầu giữa chừng, hoặc quá tải đơn → ranh giới bàn giao ở đâu?
   - Chốt **2–3 cách dự án dễ chết nhất** (kỹ thuật, vận hành, chi phí).
3. **Mức độ nghiêm túc:** sẵn sàng bỏ bao nhiêu thời gian và tiền? Thứ gì **cố tình bỏ ra ngoài (`NOT in scope`)** ở giai đoạn 1?
4. **Sơ đồ ASCII 1 màn hình (5–8 dòng):** vẽ luồng vận hành/hệ thống có kèm nhánh lỗi chính từ mục 2 để chốt mô hình trước khi chọn phương án.

## Bước 4.5 — Hội đồng 5 góc nhìn *(tùy chọn, chạy khi quyết định lớn hoặc người dùng yêu cầu)*
- Triệu tập 5 vai mặc định (`Operator` · `Skeptic` · `Visionary` · `Customer Advocate` · `Finance Mind`; cho phép thêm/đổi chuyên gia như *Pháp lý, Bảo mật, Marketing, Vận hành xưởng*).
- **Mỗi vai 2–3 câu**, bắt buộc chọn lập trường rõ (`Làm / Không / Có điều kiện`), có ít nhất **1 pha phản biện chéo** giữa 2 vai mâu thuẫn. Nếu cả 5 đồng thuận tuyệt đối → cắm cờ *"Đồng thuận hiếm — có thể chung điểm mù về [X]"*.
- Mở đầu gọn 4 dòng: **`Vote`** · **`Consensus`** · **`Most Weighted Lens`** (1–2 vai nặng ký nhất) · **`Key Condition`** (điều kiện sống còn).

## Bước 5 — Phương án
Chạy [alternatives.md](alternatives.md) và **dừng chờ người dùng chọn**.

## Bước 6 — Chốt & Handoff triển khai
Sau khi người dùng chọn, ghi gọn 5 mục:
- **`Kill / Success Line`:** đúng **một ngày và một con số hoặc bằng chứng kiểm chứng được** để quyết `CONTINUE` hay `KILL`.
- **`NOT in scope`:** việc cố tình không làm ở giai đoạn 1.
- **`Unresolved`:** điểm còn thiếu dữ liệu cần theo dõi (nếu có).
- **Việc làm ngay:** đúng một hành động nhỏ nhất, không phải chiến lược.
- **Gói Handoff theo loại sản phẩm:**
  - *Phần mềm / App (`type: app`):* tóm gọn **Thực thể lõi + Luồng chính & Kịch bản biên + Phương án chọn + `NOT in scope`** để đưa thẳng vào **`grill-with-docs`** ở IDE; đồng thời xuất khối `/p import` (chỉ giữ Goal, Kill Line, Bottleneck & 3–5 mốc validation/launch) cho `flowbot`.
  - *Sản phẩm vật lý / Dịch vụ / Solo Biz (`type: biz`):* tách cứng lộ trình 3 pha để tránh ngợp từ ngày 1 — **Pha 1 (`idea`/Validate):** 1 mẫu thử + 2 nguồn cung + 5 đơn thật 0đ (**cấm** Web đẹp/Ads/Thuế); **Pha 2 (`launch`):** Đóng gói/Ship + 1 kênh (Page/TikTok) + Content + Ads nhỏ; **Pha 3 (`optimize`/Scale):** Hộ KD/Thuế + Tách tài khoản + Tự động hóa. Xuất khối `/p import` đúng pha hiện tại.

Rồi chuyển sang [vault-output.md](vault-output.md) nếu `vault + web`.
