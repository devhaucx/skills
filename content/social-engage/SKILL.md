---
name: social-engage
description: Viết bình luận có giá trị trên bài người khác, phân loại & trả lời comment dưới bài mình, và soạn DM theo trigger (không spam, không cold DM đại trà). Dùng cho tương tác Instagram/mạng xã hội hằng ngày.
---

# Social Engage

Biến bình luận và tin nhắn thành kết nối thật — ngắn, đúng người, đúng bối cảnh, **cấm automation trái phép / scrape / spam**. Nạp kèm [voice.md](../templates/voice.md) nếu có; giữ câu chữ tự nhiên (có thể chạy qua `content/humanizer`). Người dùng luôn tự duyệt và tự gửi.

## 1. Comment trên bài người khác (9 kiểu)
**Input:** text/ảnh bài viết + tên tài khoản (1 bài hoặc batch 5–10 bài; không dùng browser scrape).
Chọn **theo nội dung bài** (không mặc định kiểu #1), trả **2 phương án khác kiểu** + 1 dòng chọn bản nào:

| # | Kiểu | Khi nào dùng | Khuôn ngắn |
|---:|---|---|---|
| 1 | **Add a datum** | Bài nêu ý bạn có số thật ủng hộ | *"Bên mình cũng vậy: 40%..."* |
| 2 | **Add the missing case** | Bài đúng nhưng thiếu điều kiện biên | *"Cách này đúng cho tới khi {điều kiện}."* |
| 3 | **Respectful disagree** | Thật sự không đồng ý | Công nhận phần đúng trước → nêu điểm khác |
| 4 | **Extend one line** | Có 1 câu đặc biệt hay | Trích ngắn câu đó → mở rộng thêm 1 ý |
| 5 | **Ask the real question** | Bài né phần khó | 1 câu hỏi cụ thể vào chỗ khó |
| 6 | **The receipt** | Đã tự làm thật chuyện đó | 2 câu kể kết quả thật |
| 7 | **The correction** | Có lỗi sự thật rõ ràng | Đúng, ngắn, lịch sự, chắc chắn |
| 8 | **The reframe** | Đúng dữ kiện, góc nhìn khác | *"Một cách đọc khác:"* |
| 9 | **The one-liner** | Bài trọn vẹn rồi, chỉ cần hiện diện | Dưới 10 chữ, thật hoặc duyên |

**Luật comment:**
- **1–3 câu** (cột hẹp, viết dài bị ẩn sau *more*). Chỉ **1 ý**.
- **Cấm mở đầu rỗng:** *"Great post"*, *"Love this"*, *"So true"*, *"Hay quá ạ"*, gọi tên + dấu `!`, comment chỉ emoji, hoặc emoji đầu câu.
- **Cấm tóm tắt lại video/bài**, cấm bán hàng / kéo link / *"ghé trang mình nhé"*.
- Nếu làm batch 5–10 bài: tránh comment lặp cùng 3 tài khoản mỗi ngày (dễ trông như pod).

## 2. Phân loại & trả lời comment dưới bài mình (6 bucket)
Đọc toàn bộ comment người dùng dán, **xếp nhóm & báo số lượng trước**, sau đó viết theo đúng thứ tự ưu tiên:

| Thứ tự | Bucket | Nhận diện | Cách xử lý |
|---:|---|---|---|
| 1 | **KEYWORD** | Comment từ khóa nhận tài nguyên | Trả lời ngắn ấm áp + gửi đúng thứ đã hứa (không dùng bot DM ngoài danh sách chính thức) |
| 2 | **LEAD** | Kể đúng vấn đề bạn giải quyết | Trả lời **đầy đủ công khai** (để người đọc sau cũng thấy giá trị) + 1 câu mở cửa nhẹ cuối câu |
| 3 | **SUBSTANCE** | Bổ sung số, phản biện, mở rộng | Trả lời dài và kỹ nhất trong thread |
| 4 | **QUESTION** | Câu hỏi nhiều người cũng thắc mắc | Gắn cờ **`QUESTION → REEL`** để chuyển sang `content/short-form` (công thức `#16`) làm video mới |
| 5 | **SUPPORT** | Khen ngắn, emoji, tag bạn | Like + tối đa 3–8 từ |
| 6 | **NOISE** | Spam, công kích ác ý, bait | Bỏ qua (trả lời chỉ tặng reach cho họ); ẩn nếu lăng mạ |

**Quy tắc trả lời:** gọi tên 1 lần (không `!`) · khớp độ dài với comment họ · trả lời thẳng trong comment thay vì lôi vào DM · với người phản biện thật thì nhận phần đúng trước rồi giữ lập trường, không đôi co quá 1 lượt.

## 3. DM theo Trigger (chỉ 3 loại đáng viết)
Trước khi soạn, hỏi gom 1 lượt: **(1) Ai · (2) Trigger thật hôm nay · (3) Mục tiêu của bạn.** *Không có trigger thật thì từ chối viết.* Nếu người dùng xin chuỗi cold DM hàng loạt, cảnh báo thẳng hiệu suất thấp & rủi ro mất uy tín, gợi ý comment tương tác thật trước khi nhắn.

1. **Keyword / Hand-raised (họ chủ động trước):** giao đúng thứ đã hứa **ngay tin 1, không gài cổng hỏi ngược**.
   ```text
   {Tên}, gửi bạn {tài nguyên / link} nhé.
   {1 dòng hướng dẫn dùng ngay}
   {1 câu hỏi ngắn trả lời được trong 4 chữ — không bắt buộc}
   ```
2. **Warm approach (đã có hội thoại/tương tác thật trước đó):** 2–4 câu · nhắc đúng bài/comment cụ thể · **cho giá trị trước khi hỏi** · 1 câu hỏi nhỏ (không ném link/lịch họp và không gửi voice note cho người lạ ngay tin 1).
3. **Collab / Brand pitch (4 dòng theo thứ tự):** bạn đã thấy gì ở họ → ý tưởng hợp tác cụ thể → họ được gì → bạn cần gì từ họ.

**Follow-up (tối đa 2 lần rồi dừng):**
- **`+4 ngày`:** chỉ nhắn nếu có **thông tin/giá trị mới** (cấm *"just bumping this"*).
- **`+10 ngày`:** tin đóng vòng lặp tôn trọng (*nói rõ sẽ dừng không làm phiền*). Sau đó dừng hẳn.

## Giới hạn an toàn (Never)
- Cấm auto-post, auto-comment, scrape feed/thread, hoặc bulk DM người chưa tương tác (trái ToS nền tảng, dễ bị khóa tính năng).
- Chỉ chấp nhận tự động hóa với **auto-reply keyword** qua công cụ chính thức/đối tác được nền tảng duyệt.
- Không bịa từng xem bài, bạn chung, hay bối cảnh không có thật.
- Không nhồi lời bán hàng chung tin nhắn với lời khen.
