---
name: visual-prompt
description: Làm rõ ý tưởng thiết kế hình ảnh và video AI (ảnh sản phẩm, chân dung/lookbook, góc máy điện ảnh, key visual/poster, video shot 5–15s) bằng phỏng vấn nhanh kiểu grill-me, rồi xuất Visual Spec và prompt khóa vai trò dùng được cho mọi model.
---

# Visual Prompt & Art Direction

Biến ý tưởng thị giác còn mơ hồ thành **đặc tả thiết kế chặt chẽ** và **prompt copy-ready (không phụ thuộc tên model)**. Kết hợp nhịp hỏi ngắn kiểu `grill-me` với 6 cơ chế khóa để AI không trộn mặt, không trôi màu, không diễn sáo và không chiếm mất chỗ đặt chữ.

## 1. Hỏi nhanh làm rõ ý (trước khi viết prompt)
Nếu đề bài chưa rõ, hỏi gom tối đa **1–2 vòng ngắn** (kèm đề xuất `➡️` để trả lời `"yes"` là chạy) chỉ cho các quyết định còn thiếu:
- **Vòng 1 (Cốt lõi):**
  1. **Định dạng & mục tiêu:** Ảnh tĩnh (*product / chân dung / key visual / poster*) hay **Video shot** (thời lượng 5–15s)? Tỷ lệ `9:16`, `4:5`, `1:1` hay `16:9`?
  2. **`THE IDEA` (1 câu duy nhất):** hình này phải chứng minh điều gì? *(vd. "chiếc ví nhận thêm thẻ nhưng dáng vẫn mỏng")*
  3. **Ảnh tham chiếu (`@image_*`):** bạn có mấy ảnh, mỗi ảnh giữ vai trò gì?
- **Vòng 2 (Khóa thị giác — chỉ hỏi nếu chưa đủ):**
  4. **Màu/chất liệu khóa & cấm trôi:** tông màu, độ bóng/mờ, chi tiết nhận diện bắt buộc giữ và biến thể sai dễ dính.
  5. **Góc máy, ánh sáng & vùng trống:** tiêu cự/độ cao máy, hướng sáng, có cần chừa `negative space` đặt headline/CTA/logo không?
  6. *(Nếu là video)* **Cú máy & âm thanh:** single-take hay cắt nhịp `HARD CUTS` · có SFX/ambient hay im lặng?

*Nếu đề bài đã đủ dữ kiện thì bỏ qua bước hỏi và xuất thẳng.*

## 2. Sáu cơ chế khóa bắt buộc (Core Locks)
1. **Priority Override & Output Format Lock (đặt đầu tiên):** chốt định dạng khung hình ngay dòng đầu (`Single continuous frame. NO split-screen, NO grid, NO collage, NO triptych.`) trước mọi mô tả thẩm mỹ.
2. **Role-Isolated Reference Lock:** **1 ảnh = đúng 1 vai trò**, kèm lệnh **`discard`** phần còn lại (*vd. `@image_1` = mặt/identity duy nhất; `@image_2` = chỉ lấy form tóc, bỏ mặt; `@image_3` = chỉ lấy layout makeup, bỏ mặt; `@image_4` = chỉ lấy cấu trúc ngăn thẻ*).
3. **Lighting-Invariant Color & Material Lock:** ghi rõ màu gốc, độ bão hòa, bề mặt (matte/satin/suede/brushed metal...) và tuyên bố **ánh sáng không được làm lệch màu gốc**, kèm danh sách **màu/bề mặt cấm trôi sang** (*vd. never tan, camel, cognac, glossy, patent*).
4. **Physical Presence Only — cấm từ cảm xúc mơ hồ:** không viết *"sang", "tự tin", "tối giản", "ấm áp"*. Đổi thành chi tiết **nhìn thấy được**: góc ¾, hướng nhìn (`eye-line`, có nhìn lens không), trọng tâm cơ thể, nhịp nghỉ, chất liệu bề mặt, nhiệt độ màu (`5000–5600K`, golden hour...), độ sâu trường ảnh.
5. **Camera / Lens / Reserved Space:** nêu cụ thể độ cao máy, góc nghiêng, tiêu cự (`16mm` phóng đại chiều sâu · `35mm` tự nhiên · `85mm` nén nền), quỹ đạo (`arc 20°`, `dolly-back + zoom-in`, `locked off`), và **khóa vùng trống** (*vd. upper two-thirds clean negative space for headline/CTA*).
6. **Specific Negative Guardrails:** cấm liệt kê sáo (*"low quality, bad anatomy"*); chỉ liệt kê **đúng các lỗi biến thể dễ hỏng nhất của chính bài toán** (sai form sản phẩm, logo dập chìm biến thành in nổi, lồi túi áo, đổi hướng sáng, `pan/tilt/roll` ngoài ý muốn, chữ rác/watermark).

## 3. Hai chế độ xuất prompt

### A. Ảnh tĩnh (Product · Portrait/Lookbook · Key Visual · Poster)
Xếp theo đúng thứ tự khối:
`OUTPUT FORMAT` → `IDENTITY / SUBJECT LOCK` → `PRODUCT / MATERIAL / COLOR LOCK` (nếu có) → `COMPOSITION, NEGATIVE SPACE & CAMERA` → `LIGHTING` → `STYLE / TEXTURE` → `NEGATIVE GUARDRAILS`.
- **Với Key Visual / Poster / Banner:** luôn khóa riêng một mảng `negative space` sạch (tường trơn, bokeh mờ, nền đồng sắc) khớp vị trí đặt headline/CTA/logo; giữ chữ thật ở lớp thiết kế sau (không ép AI vẽ chữ dài dễ méo).

### B. Video Shot (5–15s)
Xếp theo đúng thứ tự khối:
`OUTPUT FORMAT (duration + aspect + single-frame)` → `REFERENCES (role-isolated)` → `LOCKS (Model / Hair / Outfit / Product / Location)` → `THE IDEA (1 câu)` → `CAMERA / LENS / MOTION LOCK` → `SHOT SEQUENCE (timeline 1.5–2s/nhịp, ghi rõ single-take hay HARD CUTS)` → `PHYSICAL ACTING / SUBJECT LOCK` → `LIGHTING` → `AUDIO (ambient/SFX, rõ no dialogue/no VO/no text nếu không cần)` → `NEGATIVE GUARDRAILS`.
- **Chống shot chết:** mỗi nhịp giữ một chuyển động nhỏ có chủ đích (quét sáng, orbit chậm, pull-back, push-in, vải/lá lay nhẹ); riêng hiệu ứng *dolly-zoom/startframe* thì khóa cứng kích thước/khung nhân vật (`no pan, no tilt, no roll`).
- **Tập trung hero:** với video sản phẩm, giữ sản phẩm trên khung hình phần lớn thời lượng (thường ~70–80%).

## 4. Định dạng đầu ra
1. **Visual Spec ngắn (tiếng Việt):** `THE IDEA` · bảng vai trò `@image_*` · khóa màu/chất liệu · camera/ánh sáng · vùng `negative space` (nếu có).
2. **Prompt hoàn chỉnh (tiếng Anh, copy-ready):** trong 1 code block gọn theo đúng thứ tự khối mục 3.
3. **Lưu ý ngắn (2–3 dòng tiếng Việt):** biến thể nên thử khi kết quả chưa khớp (thường sửa khóa nào trước).
