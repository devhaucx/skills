# Checklist Tuân thủ Pháp luật Việt Nam (`vi/`)

Chỉ chạy các nhóm thực sự áp dụng sau khi phân loại repo theo `SKILL.md`. Mọi trích dẫn căn cứ tại [sources.md](sources.md).

## 1. Bảo vệ dữ liệu cá nhân *(Luật 91/2025, NĐ 356/2025, NĐ 330/2026)*
- [ ] Có **Chính sách bảo mật / bảo vệ dữ liệu cá nhân** công khai, dễ tìm (thường ở footer + màn hình đăng ký).
- [ ] **Thu thập tối thiểu & rõ mục đích:** nêu rõ thu dữ liệu gì, để làm gì, lưu bao lâu, chia sẻ cho bên thứ ba nào.
- [ ] **Xin đồng ý hợp lệ (opt-in):** **không tích sẵn ô checkbox** (khoản 3 Điều 6 NĐ 356/2025); không gộp ép buộc đồng ý marketing vào điều khoản dịch vụ.
- [ ] **Cookie / Tracking / Quảng cáo hành vi:** chỉ nạp script theo dõi/quảng cáo (GA4, Meta Pixel, TikTok Pixel...) *sau khi* người dùng đồng ý (khoản 8 Điều 28 Luật 91/2025; mạng xã hội/truyền thông trực tuyến xem thêm khoản 3 Điều 29).
- [ ] **Quyền chủ thể dữ liệu:** có cơ chế/đầu mối để người dùng yêu cầu xem, sửa, xóa dữ liệu hoặc rút lại sự đồng ý.
- [ ] **Chuyển dữ liệu xuyên biên giới:** nếu dùng cloud/analytics/LLM server nước ngoài có lưu dữ liệu cá nhân VN, gắn cờ kiểm tra hồ sơ chuyển dữ liệu (Điều 20 Luật 91/2025; lưu ý hộ kinh doanh không được miễn mục này).
- [ ] **Trẻ em / vị trí / sinh trắc học:** nếu có thu thập, cần quy trình xác minh và thông báo riêng (NĐ 356/2025, NĐ 330/2026).

## 2. Thương mại điện tử *(Luật 122/2025, NĐ 248/2026, NĐ 37/2026, 41/VBHN-BCT)*
- [ ] Hiển thị rõ **thông tin chủ sở hữu**, MST/mã định danh, địa chỉ, kênh liên hệ & hỗ trợ khiếu nại.
- [ ] Công khai **giá (đã gồm/chưa gồm thuế phí), phương thức thanh toán, vận chuyển, đổi trả/hoàn tiền**.
- [ ] **Nhãn hàng hóa (NĐ 37/2026):** công khai nội dung nhãn bắt buộc khi bán sản phẩm trên nền tảng TMĐT (Điều 41, 42).
- [ ] **Thủ tục Bộ Công Thương:** nhắc kiểm tra nghĩa vụ **Thông báo** (bán hàng trực tiếp) hoặc **Đăng ký** (nền tảng trung gian/có người bán thứ ba) tại `moit.gov.vn` (khung cũ chuyển tiếp đến 30/06/2027 theo Điều 41 Luật 122/2025).
- [ ] **Nền tảng trung gian / có người bán thứ ba:** có quy chế hoạt động, cơ chế giải quyết khiếu nại trực tuyến (khoản 4 Điều 17 Luật 122/2025), và xác thực điện tử người bán/livestream (từ 01/01/2027 theo NĐ 248/2026).

## 3. An ninh mạng & Bảo vệ người tiêu dùng *(Luật 116/2025, NĐ 333/2026, Luật 19/2023)*
- [ ] Bắt buộc **HTTPS/TLS**, không lộ secret/API key phía client, bảo vệ dữ liệu người dùng.
- [ ] Nếu là **gói thuê bao / gia hạn tự động**: thông báo rõ chu kỳ, giá gia hạn và cung cấp cách hủy dễ dàng (Luật 19/2023 Điều 25, 42).
- [ ] Điều khoản dịch vụ không chứa điều khoản bất lợi/vô hiệu rõ rệt cho người tiêu dùng.

## 4. Quảng cáo & Giao dịch điện tử *(Luật 75/2025, NĐ 342/2025, NĐ 87/2026, Luật 20/2023)*
- [ ] Quảng cáo hiển thị/pop-up có **nút đóng rõ ràng**, không giả mạo nội dung hệ thống hoặc che nội dung chính.
- [ ] Không dùng từ ngữ tuyệt đối (*"nhất"*, *"số 1"*, *"duy nhất"*) nếu không có tài liệu chứng minh hợp lệ (TT 12/2026/TT-BVHTTDL — cần đối chiếu nguồn gốc khi áp dụng).
- [ ] Nội dung tài trợ/KOL/người có ảnh hưởng phải gắn nhãn quảng cáo rõ ràng.
- [ ] Hợp đồng/xác nhận điện tử và chữ ký số (nếu có) tuân thủ Luật Giao dịch điện tử 20/2023 & NĐ 23/2025.

## 5. Minh bạch AI *(Luật Trí tuệ nhân tạo 134/2025, NĐ 142/2026)*
- [ ] **Chatbot / AI tương tác:** thông báo rõ cho người dùng rằng họ đang tương tác với AI.
- [ ] **Nội dung do AI tạo ra** (ảnh, âm thanh, video, văn bản tổng hợp): gắn nhãn nhận biết theo Điều 18 NĐ 142/2026.
- [ ] Nếu là hệ thống AI rủi ro cao: gắn cờ kiểm tra phân loại & hồ sơ giải trình (Điều 11, 14 Luật 134/2025; chưa có nghị định xử phạt riêng tại thời điểm cập nhật).

## 6. Mobile App *(42/VBHN-BCT, NĐ 147/2024)*
- [ ] Xin quyền thiết bị (vị trí, camera, danh bạ, mic) đúng lúc cần và có mô tả lý do rõ ràng.
- [ ] Có tính năng **xóa tài khoản trong app** nếu app cho phép tạo tài khoản.
- [ ] App bán hàng/TMĐT: gắn cờ kiểm tra hiệu lực hướng dẫn mới sau 01/07/2026 (`42/VBHN-BCT`).
- [ ] Mạng xã hội / diễn đàn / game: gắn cờ kiểm tra giấy phép & quản lý nội dung theo NĐ 147/2024.

## 7. Khối bắt buộc khi soạn Chính sách bảo mật & Form đồng ý
Khi người dùng yêu cầu soạn mới, đảm bảo đủ các khối theo Luật 91/2025 & NĐ 356/2025:
- Thông tin **bên kiểm soát dữ liệu** (tên, địa chỉ, email/đầu mối liên hệ).
- **Danh mục dữ liệu thu thập** (cơ bản vs nhạy cảm) và **mục đích xử lý** cụ thể từng loại.
- **Cơ chế xin đồng ý rõ ràng** (opt-in, không tích sẵn, tách riêng mục đích marketing/tracking).
- **Thời hạn lưu trữ**, **bên thứ ba được chia sẻ** và việc **chuyển dữ liệu xuyên biên giới** (nếu có).
- **Quyền của người dùng** (xem, sửa, xóa, rút lại sự đồng ý) và cách thực hiện.
- **Ngày hiệu lực / cập nhật gần nhất** + ghi chú nhắc kiểm tra lại bởi luật sư trước khi công bố.
