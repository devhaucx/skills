---
name: md-report
description: Chuyển nhanh file Markdown thành báo cáo dữ liệu HTML độc lập (single-file, responsive, bảng sắp xếp được, mục lục, in PDF đẹp) và chia sẻ qua Cloudflare Quick Tunnel (`*.trycloudflare.com`).
---

# MD Report (Markdown → HTML + Cloudflare Tunnel)

Biến file `.md` (báo cáo số liệu, audit, tổng hợp nghiên cứu) thành **1 file HTML độc lập** (mở offline không cần mạng, zero-dependency Node 18+) và tùy chọn xuất link chia sẻ tạm qua **Cloudflare Quick Tunnel**.

## Quy trình
1. **Kiểm tra dữ liệu nhạy cảm trước khi share public:**
   - Link `*.trycloudflare.com` là **công khai cho bất kỳ ai có link** (không có mật khẩu mặc định).
   - Quét nhanh file `.md` — nếu có API key, token, mật khẩu, email/SĐT khách hàng hoặc dữ liệu nội bộ, **cảnh báo và hỏi xác nhận** trước khi mở tunnel.
2. **Xuất file HTML:**
   ```bash
   node /home/hau-cx/dev/mine/skills/productivity/md-report/scripts/md-to-html.mjs <input.md> -o <out.html>
   ```
   - Hỗ trợ frontmatter (`title`, `subtitle`, `date`, `author`), bảng (cuộn ngang + click tiêu đề để sắp xếp), code block (nút Copy), callout (`> [!NOTE|TIP|IMPORTANT|WARNING|CAUTION]`), checklist (`- [x]`), mục lục tự động, nút In/PDF và sáng/tối.
   - Đã escape HTML & lọc URL `javascript:` / `data:` để an toàn khi mở trình duyệt.
3. **Chia sẻ link Cloudflare Quick Tunnel (`--share`):**
   - Kiểm tra `command -v cloudflared`. Nếu chưa cài, báo người dùng tự cài *(vd. Linux binary chính thức / `brew install cloudflared`)* — không tự cài ngầm khi chưa được duyệt, vẫn trả về file HTML cục bộ.
   - Khi đã có `cloudflared`, chạy:
     ```bash
     node /home/hau-cx/dev/mine/skills/productivity/md-report/scripts/md-to-html.mjs <input.md> -o <out.html> --share
     ```
     *(Script mở HTTP server nội bộ trên `127.0.0.1` cổng ngẫu nhiên, **chỉ phục vụ đúng 1 file HTML đã sinh** — không lộ thư mục gốc hay file khác trên máy.)*
4. **Bàn giao gọn & cách tắt tunnel:**
   - Trả đường dẫn file `.html` + link `https://*.trycloudflare.com` (nếu đã mở tunnel).
   - Luôn nêu rõ **PID và lệnh `kill <pid>`** để người dùng tắt link khi chia sẻ xong (hoặc lưu ý Quick Tunnel chỉ sống chừng nào process còn chạy).
   - Khi người dùng yêu cầu dừng tunnel, chạy `kill` đúng PID đó và xác nhận đã đóng.

## Tùy chọn CLI
- `-o, --out <file.html>`: đường dẫn file HTML đầu ra (mặc định cùng tên file `.md` đổi đuôi `.html`).
- `--title "..."`: ghi đè tiêu đề trang.
- `--no-toc`: ẩn mục lục bên trái.
- `--share`: mở server loopback + `cloudflared tunnel` và in link public.
