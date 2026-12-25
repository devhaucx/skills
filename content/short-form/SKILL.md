---
name: short-form
description: Tạo nội dung ngắn (Reel/Shorts/TikTok script + beat sheet, Carousel, Caption, Stories) và tái chế nội dung dài thành nhiều bài độc lập. Dùng khi lên kịch bản video ngắn, viết caption, làm carousel, chuỗi Story, hoặc repurpose bài viết/podcast/video.
---

# Short-Form Content

Biến ý tưởng hoặc tài sản nội dung dài thành bài ngắn giữ người xem tốt, đúng giọng thật và **không bịa số liệu**. Nạp kèm [voice.md](../templates/voice.md) nếu đã có (nếu chưa, xin 3 bài cũ hoặc hỏi ngắn thông tin chính) và tra bảng 26 công thức tại [hooks.md](hooks.md) khi viết hook. Sau khi xong bản nháp, có thể chạy qua `content/humanizer` để mượt giọng.

## Quy tắc lõi (mọi định dạng)
- **Không bịa số/case:** thiếu dữ kiện thật thì cắm placeholder `{{số của bạn}}` kèm cảnh báo — tuyệt đối không chế.
- **Số cụ thể hơn tính từ:** *"3 lần"*, *"18 triệu"*, *"từ 5 giờ còn 20 phút"* thay cho *"rất nhiều"*, *"nhanh chóng"*.
- **1 ý / bài, 1 CTA / bài:** bỏ chào hỏi/dẫn nhập rỗng (*"Hey guys"*, *"hôm nay mình sẽ chia sẻ..."*, *"stop scrolling"*, *"follow for more"*).
- **Không tự đăng:** luôn trả khối copy-ready chờ người dùng duyệt và tự đăng.

## 1. Reel / Shorts / TikTok
- **2 hook tách riêng (bắt buộc):**
  - *Hook nói (~2s):* đi thẳng vào câu đáng lẽ ở giây thứ 6. Nếu không thể dùng riêng cho người này (ai trong ngách cũng nói được) thì viết lại.
  - *Hook text màn hình (~1s, frame 1):* **≤6 từ**, ngắn và sắc hơn hook nói, không dấu câu thừa.
- **Đề xuất 3 phương án hook** thuộc 3 công thức khác nhau trong [hooks.md](hooks.md) (ghi rõ mã `#`, bẫy cần tránh và chọn 1 phương án mạnh nhất).
- **Khung Beat Sheet (mục tiêu 15–45s):**
  - `0–2s Hook` → `2–7s Stake` (vì sao cần nghe tiếp) → `Body` (1 ý/beat, mỗi beat ≤4s hoặc đổi hình/góc quay để tránh khung tĩnh) → `3s cuối Payoff + 1 Ask` → `Loop` (câu cuối lặp lại từ khóa/con số của hook để tăng lượt xem lại).
  - Giao lời hứa của hook trước nửa thời lượng video.
- **Safe zone tham khảo (1080×1920):** tránh đặt chữ ở `y < 230`, `y > 1440`, và `230px` sát cạnh phải (nơi UI nút bấm đè lên). *(Kiểm lại theo UI nền tảng hiện hành.)*

## 2. Carousel (6–10 slide, 4:5 — 1080×1350)
- **Khi nào dùng:** ý có trình tự, danh sách, framework hoặc bảng đáng lưu/chụp lại. Nếu chỉ có **1 luận điểm duy nhất**, chuyển sang Reel.
- **Cấu trúc giữ người vuốt:**
  - **Slide 1 (Cover):** câu hứa cụ thể + visual rõ, đọc được ở kích thước thumbnail.
  - **Slide 2 ("Cover thứ 2"):** đứng độc lập được nếu người dùng chỉ thấy slide này.
  - **Slide giữa:** mỗi slide headline **3–7 từ**, body **≤25 từ**, đánh số trang (`3/8`), để chừa lề an toàn (~120px) tránh crop.
  - **Slide Recap đứng riêng:** gom gọn toàn bộ ý trong 1 khung để người xem screenshot/gửi bạn.
  - **Slide cuối:** 1 CTA rõ.
- **Quy trình:** xuất bản copy từng slide để duyệt **trước**, sau đó mới dựng thiết kế/HTML/ảnh và viết caption kiểu Job B.

## 3. Caption
Phân rõ **loại nhiệm vụ** trước khi viết:
- **Job A (Reel/video đã có hook):** caption *bổ sung* (ngữ cảnh, link/từ khóa CTA, chi tiết tra cứu) — không lặp lại hoặc tranh chấp với hook video.
- **Job B (Ảnh/carousel):** caption tự gánh hook ngay ở dòng đầu.
- **Cửa sổ hiển thị `... more` (~125 ký tự đầu):** in rõ khung mô phỏng 125 ký tự đầu để người dùng thấy người lạ thực sự đọc gì trước khi bấm mở; đặt chi tiết cụ thể/số liệu trong cửa sổ này, **không** mở đầu bằng `#` hay `@`.
- **Tối ưu gọn:** nhúng tự nhiên 2–3 từ khóa tìm kiếm, 1 CTA duy nhất, hạn chế emoji rác, không để URL chết trong caption IG, và giữ hashtag ít/sát chủ đề *(mốc Instagram giới hạn tối đa **5 hashtag/post** từ 18/12/2025 — kiểm lại nếu chính sách đổi)*.

## 4. Stories hằng ngày (3–7 frame)
- Dùng Stories để tăng chiều sâu với follower hiện có và mở DM tự nhiên (bán hàng ở Stories thay vì biến feed thành tờ rơi).
- Đặt **Ask / Sticker** quanh **frame 4** (trước khi tỷ lệ rớt cao).
- Khi bán trên Stories: chuỗi `3 frame ngữ cảnh → 1 offer cụ thể → 1 proof thật`.
- Quy tắc phễu DM: **họ tương tác trước (poll/reply/sticker), mình mới reply sau**. Chừa safe zone `1080×1920` (tránh `y < 250`, `y > 1600`).

## 5. Repurpose (1 tài sản dài → 4–6 bài độc lập)
- **Nguyên tắc:** **trích xuất (extract), không tóm tắt (summarise).** Mỗi bài ngắn chỉ lấy 1 mẩu sắc nhất và phải **đứng độc lập** cho người chưa từng đọc/xem bản gốc.
- Đọc/xử lý bản dài (bài viết, newsletter, transcript video/podcast) rồi lập **bảng đếm nguyên liệu**: `claims` (luận điểm), `numbers` (số liệu), `stories` (chuyện thật), `mechanisms` (cơ chế/cách làm), `mistakes` (sai lầm), `lines` (câu đắt).
- Lên kế hoạch tuần 4–6 bài (phối định dạng Reel/Carousel/Story + đa dạng công thức hook trong [hooks.md](hooks.md)), rồi **viết từng bài một** theo yêu cầu (không nhả một đống bản nháp cùng lúc).
