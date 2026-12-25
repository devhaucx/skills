# Xử lý sự cố (Troubleshooting)

Được viết cho cả con người VÀ trợ lý AI. Nếu bạn là một AI đang giúp ai đó xử lý vault của họ: hãy đọc file này, rồi chẩn đoán từ các file và đường dẫn thực tế của họ, tuyệt đối không phỏng đoán.

## Vault của tôi nằm ở đâu về mặt vật lý?

Mở `VAULT-INDEX.md` ở thư mục gốc của vault: mục "Vault location" (Vị trí Vault) ghi lại đường dẫn đầy đủ. Các vault mới tạo bởi hệ thống này nằm tại `~/<vault name>`, trực tiếp trong thư mục home của bạn, giống hệt nhau trên cả Mac, Windows và Linux: cùng nơi chứa thư mục của agent, và trên Mac đó là nơi duy nhất mà mọi việc agent làm khi không có bạn ngồi trước bàn phím có thể truy cập được (Documents, Desktop và các thư mục đám mây đều bị chặn khỏi tác vụ chạy nền). Một vault từ bản cài đặt cũ hơn có thể nằm trong Documents; điều đó không sao, hãy xem mục bên dưới. Nếu file index thiếu phần đó, chính Obsidian cũng biết: bộ chuyển đổi vault (vault switcher) của nó liệt kê mọi vault kèm đường dẫn.

## Obsidian mở ra màn hình chào mừng thay vì vault của tôi

Obsidian chỉ mở những vault mà nó biết, và nó biết về chúng thông qua một file đăng ký tên là `obsidian.json` (macOS: `~/Library/Application Support/obsidian/obsidian.json` · Windows: `%APPDATA%\obsidian\obsidian.json` (tên thư mục viết thường) · Linux: `~/.config/obsidian/obsidian.json`). Một vault được tạo dưới dạng thư mục thường sẽ chưa có trong file đăng ký đó, nên một bản Obsidian mới cài sẽ hiện bảng chọn vault. Hai cách khắc phục:

1. **Làm thủ công, một lần duy nhất:** trên màn hình chào mừng, chọn "Open folder as vault" và chọn thư mục vault của bạn (bản cài đặt mới đặt nó ở `~/<vault name>` trong thư mục home; bản cài đặt cũ dùng `~/Documents/<vault name>`). Obsidian sẽ ghi nhớ nó từ đó về sau.
2. **Nhờ agent của bạn:** yêu cầu nó đăng ký vault vào `obsidian.json` với `"open": true` (Obsidian phải được đóng khi chỉnh sửa, vì ứng dụng sẽ ghi đè file đó lúc thoát). Các phiên bản hiện tại của trình hướng dẫn thiết lập (setup wizard) làm việc này tự động; gặp màn hình này thường có nghĩa là vault được tạo từ một lần chạy cũ hơn.

## Làm sao để sao lưu (backup) vault của tôi?

Một vault mới nằm trong thư mục home của bạn và theo thiết kế là không đồng bộ đám mây, nên nó chỉ tồn tại trên đúng một ổ đĩa. Các tùy chọn miễn phí, chỉ cần chọn một là đủ:

- **Sao lưu toàn bộ máy:** Time Machine (Mac) tự động bao phủ thư mục home của bạn. File History (Windows) sẽ bỏ qua vault trong thư mục home trừ khi bạn thêm thư mục đó vào danh sách của nó một lần.
- **Một kho GitHub riêng tư (private repo):** agent của bạn có thể thiết lập việc này và push theo lịch. Các ghi chú rất nhẹ; kể cả nhiều năm ghi chú vẫn vừa gọn trong bất kỳ tài khoản miễn phí nào.

Điều duy nhất cần tránh là di chuyển vault vào iCloud Drive hoặc OneDrive để có đồng bộ: trên Mac việc đó sẽ đẩy nó trở lại phía sau bức tường chặn tác vụ chạy nền của agent.

## Vault của tôi nằm trong Documents từ bản cài đặt cũ. Tôi có nên di chuyển nó không?

Chưa cần ngay hôm nay, và không nên kéo tay. Nó vẫn hoạt động tốt cho sử dụng hằng ngày. Điểm vướng duy nhất là trên Mac: mọi việc agent làm khi không có bạn ở bàn phím đều không thể truy cập vào Documents, nên khi bạn thêm tự động hóa chạy nền, vault cần nằm ở thư mục home. Đừng kéo thả nó sang đó: có quá nhiều thứ đang trỏ vào thư mục đó (file đăng ký của Obsidian, file cấu hình khởi động, file index, mọi cấu hình connector). Cách đúng là dùng một công cụ di chuyển chuyên dụng để trỏ lại tất cả các đường dẫn đó, và bạn hãy chạy nó khi sẵn sàng. Cho đến lúc đó, thiết lập của bạn không có gì sai cả.

## Vault của tôi nằm trong một thư mục có đồng bộ lên iCloud hoặc OneDrive (bản cài đặt cũ). Có vấn đề gì không?

Phần lớn đó là một món quà: đám mây đang giữ một bản sao lưu miễn phí, tự động cho toàn bộ bộ nhớ agent của bạn. Có hai điều cần biết:

1. **Chỉ chạy MỘT dịch vụ đồng bộ cho mỗi vault.** Nếu iCloud hoặc OneDrive đã đồng bộ thư mục đó, đừng bật thêm tiện ích Sync trả phí của Obsidian cho vault đó. Hai trình đồng bộ cùng sửa một file sẽ xung đột với nhau, và xung đột tạo ra các bản sao bị trùng/lỗi (conflicted copies).
2. **Ngăn đám mây đẩy (evict) các ghi chú của bạn lên mạng.** Để tiết kiệm dung lượng ổ đĩa, iCloud ("Optimize Mac Storage") và OneDrive ("Files On-Demand") có thể âm thầm thay thế file thật bằng các file giữ chỗ chỉ-trên-internet (internet-only placeholders). Ghi chú của bạn không bị mất, nhưng việc đọc sẽ bị chậm hoặc lỗi khi ngoại tuyến. Cách sửa chỉ mất một cú nhấp chuột: nhấp chuột phải vào thư mục vault, chọn "Keep Downloaded" trên Mac hoặc "Always keep on this device" trên Windows. Làm một lần là có hiệu lực lâu dài.

## Tôi muốn đưa vault RA KHỎI đồng bộ đám mây hoàn toàn

- **Windows (OneDrive):** Vào cài đặt OneDrive, chọn Sync and backup, chọn Advanced settings, chọn "Choose folders": bỏ tích thư mục của vault. Nó vẫn nằm trên ổ đĩa, OneDrive sẽ bỏ qua nó.
- **Mac (iCloud Desktop & Documents):** iCloud không cung cấp tùy chọn loại trừ từng thư mục bên trong Documents. Hai lựa chọn thẳng thắn: đổi tên thư mục vault thêm hậu tố `.nosync` (iCloud sẽ bỏ qua nó, nhưng cái tên xấu xí sẽ hiện khắp nơi, kể cả trong Obsidian), hoặc di chuyển vault về thư mục home của bạn — việc này là một tác vụ đàng hoàng chứ không phải kéo thả trong Finder: quá nhiều thứ trỏ vào thư mục đó, và cách đúng là dùng công cụ di chuyển chuyên dụng để trỏ lại tất cả (xem mục phía trên). Cho đến khi bạn chạy công cụ đó, đổi tên thêm `.nosync` là lựa chọn an toàn.

## AI nói rằng nó không thể đọc hoặc tìm thấy vault

Đường dẫn vault nằm ở hai nơi: file cấu hình khởi động `CLAUDE.md` trong thư mục làm việc của bạn, và mục "Vault location" trong `VAULT-INDEX`. Nếu vault đã được di chuyển (hoặc dịch vụ đám mây dời vị trí nó), các đường dẫn đó đã bị cũ. Hãy báo cho agent biết đường dẫn mới và nhờ nó cập nhật cả hai nơi. Nếu việc đọc chỉ lỗi thỉnh thoảng, hãy xem cách sửa lỗi bị đẩy lên mạng (placeholder eviction) ở trên.
