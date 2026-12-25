---
name: social-growth
description: Chiến lược tăng trưởng & tối ưu kênh mạng xã hội (chủ yếu Instagram): lập kế hoạch tuần từ chuyện thật, săn ý tưởng outlier, hậu kiểm bài đã đăng và chấm điểm profile theo rubric 100 điểm.
---

# Social Growth

Lập kế hoạch, tìm mẫu hiệu quả, hậu kiểm bằng số liệu của chính kênh bạn và tối ưu profile để chuyển lượt xem thành người theo dõi. Nạp kèm [voice.md](../templates/voice.md) nếu có. *(Các mẹo thuật toán chỉ là giả thuyết ban đầu — **dữ liệu của chính kênh bạn luôn thắng**.)*

## 1. Nghiên cứu Outlier & Swipe File
- **Cấm nhìn raw views:** tài khoản 2M follow đạt 400k view là ngày bình thường; tài khoản 4k follow đạt 400k view mới là tín hiệu thật.
- **Công thức Outlier Multiple:** `views / median views của chính tài khoản đó` *(không có median thì ghi rõ đang thiếu, tránh lấy `followers` làm mẫu số gây méo)*.
- **Thu thập an toàn (không scrape, không xin mật khẩu):** chọn 6–12 tài khoản (4 trực tiếp cùng tệp, 4 lân cận, 2–4 lớn hơn tối đa ~10× để học format), lấy mẫu bài người dùng dán vào.
- **Đầu ra:** xếp hạng theo outlier multiple, gán mã công thức từ [hooks.md](../short-form/hooks.md) (nếu không khớp thì gắn `unclassified` — đây là mỏ mẫu mới đáng đọc tay), ghi rõ **cỡ mẫu `n`** và rút 3 phiên bản hook hợp với kênh của người dùng.

## 2. Lập kế hoạch tuần (Control Room)
- **Từ chuyện thật, không từ chủ đề chung chung:** trước khi lên lịch, hỏi/đọc 4 thứ — *mục tiêu/offer · 3–4 trụ cột nội dung · chuyện thật tuần này (lỗi, cuộc gọi, con số, thứ vừa làm) · 10 tài khoản muốn tương tác*.
- **Phối nhịp 4–5 bài/tuần** (ưu tiên ≥3 video ngắn), xoay vòng 5 loại bài — **không xếp 2 bài cùng loại liền kề**:
  `Proof` (bằng chứng/case) · `Teach` (hướng dẫn) · `Opinion` (quan điểm ngược dòng) · `Story` (chuyện thật) · `Offer` (kêu gọi hành động trực tiếp).
- Gắn mã công thức hook dự kiến cho mỗi bài + ý tưởng Story hằng ngày + danh sách **10 tài khoản engage**: `5 reach` (tài khoản lớn hơn cùng tệp) · `3 peers` (ngang tầm) · `2 buyers` (khách hàng tiềm năng thật).
- Không tự đăng/lên lịch; bàn giao từng bài sang `content/short-form` khi bắt đầu viết.

## 3. Hậu kiểm (Audit)
- **Input:** dán insights bài đã đăng (views, reach, watch time, saves, sends/shares, follows, % non-follower; tối thiểu là view count).
- **Xếp hạng Top 5 / Bottom 5** theo **outlier multiple** và **sends per reach** (ưu tiên chỉ số chia sẻ/lưu thay vì chỉ views). Luôn báo kèm cỡ mẫu **`n`** và mức độ tin cậy.
- **Chẩn đoán tách biệt 2 lỗi gốc:**
  - *Ít view / rớt mạnh 3 giây đầu* → **lỗi hook / đóng gói nội dung** (sửa ở `content/short-form`).
  - *Nhiều view nhưng ít follow* → **lỗi profile / lời hứa kênh** (sửa bằng rubric mục 4 bên dưới).
- Chốt ngắn 2 danh sách: **`STOP`** (ngừng làm vì dữ liệu yếu) và **`DO MORE`** (nhân bản công thức đang thắng), rồi cập nhật lại kế hoạch tuần sau.

## 4. Rubric chấm điểm Profile (100 điểm — "Decision Screen")
Chấm trung thực từng mục (profile lần đầu thường chỉ 30–50đ), rồi viết lại **theo thứ tự mất điểm cao nhất**. Không bịa số liệu/bằng chứng còn thiếu.

| Tiêu chí | Điểm | Đạt điểm tối đa khi | Lỗi hay gặp |
|---|---:|---|---|
| **Name field** (30 ký tự in đậm) | 12 | Tên + thứ bạn làm bằng từ người dùng hay tìm (*"Tên \| Chủ đề"*) | Chỉ ghi tên hoặc thêm emoji |
| **Bio dòng 1** | 12 | Nói rõ **cho ai** & **đổi điều gì** bằng ngôn từ của họ | Chức danh, tính từ sáo, 3 emoji |
| **3 bài pin (Pinned 3)** | 10 | Làm 3 việc khác nhau: **Proof / Offer / Intro** | Không pin hoặc pin bừa 3 bài view cao |
| **Hoạt động gần đây** | 10 | Có bài trong 7 ngày qua & trả lời comment bài mới nhất | Im lặng nhiều tuần / bỏ mặc comment |
| **Bio thân còn lại** (tổng ≤150 ký tự) | 8 | 1 bằng chứng thật hoặc 1 offer rõ, viết thành câu | Nhồi từ khóa hoặc để trống |
| **Link** | 8 | **1 đích khớp lời hứa bio** *(1 link = cửa, nhiều link = menu)* | Linktree 10+ lựa chọn / thiếu link |
| **Highlights** | 8 | 4–6 mục theo câu hỏi người mua (*Giá, Kết quả, Cách làm, Về tôi*) | *Random, Life, Faves* / 14 mục lộn xộn |
| **Độ rõ 9 cover đầu** | 8 | Đọc hiểu chủ đề ngay ở thumbnail mà không cần bấm | 9 ảnh mặt đang nói dở không chữ |
| **Ảnh đại diện** | 6 | Mặt chiếm ~60% khung tròn, rõ mắt, nền gọn, ảnh mới (<2 năm) | Ảnh toàn thân, tối, logo cho brand cá nhân |
| **Handle** | 6 | Dễ đọc/đọc thành tiếng viết được ngay, đồng nhất đa nền tảng | Nhiều dấu `_` hoặc số thay chữ |
| **Category & liên hệ** | 6 | Professional account đúng ngành, nút liên hệ hoạt động | Tài khoản cá nhân, email bỏ hoang |
| **Story hiện diện** | 6 | Có Story thường xuyên để trông như người thật đang hoạt động | Không bao giờ có vòng Story |

*(Giới hạn ký tự `name/bio/link` có thể đổi theo UI Instagram — ưu tiên thực tế nền tảng khi có sai khác.)*
