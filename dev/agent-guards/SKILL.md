---
name: agent-guards
description: Mẫu guard bảo mật tất định khi xây hoặc vận hành AI agent có nối SQL/MCP/API tính phí/credential/HTTP fetch hoặc tự mở PR xuất bản nội dung (chống prompt injection, SSRF, rò secret, cháy budget).
---

# Agent Security Guards

Tập hợp mẫu phòng vệ **tất định (deterministic)** thay vì chỉ dặn bằng prompt mềm — dùng khi xây agent, MCP hook, scraper hoặc workflow tự xuất bản. Nguyên tắc gốc: ***"a read never widens the write"*** (dữ liệu đọc về từ web/file/DB/email không bao giờ được mở rộng quyền ghi hoặc thực thi).

## 1. Read-Only SQL Gate (cho MCP analytics / DB)
- Trước khi cho agent chạy truy vấn, parse câu SQL: che comment, string literal và dollar-quote trước khi kiểm từ khóa.
- Chỉ cho phép **`SELECT` / `WITH`**; chặn stacked statements (`;`), mọi từ khóa ghi/DDL và các table function đọc mạng/file (`url()`, `s3()`, `file()`, `http...`).
- **Fail-closed** khi gặp cú pháp mờ/escape bất thường. Lưu ý: vẫn luôn ưu tiên **scoped read-only API key** ở phía DB/provider thay vì chỉ tin hook.

## 2. Budget / Spend Gate (cho API tính phí)
- **PreToolUse:** kiểm daily cap từ file ledger trước khi gọi; vượt ngưỡng hoặc endpoint lạ thì **block cứng** hoặc bắt xác nhận người dùng.
- **PostToolUse:** tự động ghi chi phí vào ledger append-only.
- **Lưu ý race condition:** hook chỉ là ước lượng client-side; nhiều tool call song song trong 1 turn có thể vượt cap trước khi ledger kịp ghi → bắt buộc đặt **hard spending limit thật ở phía nhà cung cấp**.

## 3. Credential Store Isolation
- Dùng hook chặn các công cụ file có cấu trúc (`Read`/`Write`/`Edit`/`Grep`/`Glob`) chạm vào thư mục secret/token (`~/.config/<app>/`, `.env*`, file credential), và hỏi xác nhận khi chạm config tổng (`~/.claude.json`, `settings*.json`).
- Lưu token với quyền **`chmod 0o600`** (Windows dùng ACL theo SID); không `source`/`eval` file `.env`.
- **Giới hạn cần nhớ:** guard trên file tools **không chặn được `Bash` tùy ý**, hard link hay grep đệ quy từ `$HOME` → kết hợp sandbox/OS permissions.

## 4. SSRF, DNS-Pinning & Untrusted Fetch
- Khi agent tự fetch URL do người dùng hoặc web cung cấp: **pre-flight + DNS-pinned fetch**, chặn private IP, decimal/hex/octal IPv4, IPv4-mapped IPv6, NAT64/6to4/Teredo, RFC 6598 (`100.64.0.0/10`), và cloud metadata (`169.254.169.254`).
- Nếu chạy headless browser cho site lạ: đi qua proxy nội bộ yêu cầu auth ngẫu nhiên mỗi lượt chạy, tắt QUIC/WebRTC UDP vòng ngoài proxy, giữ sandbox bật mặc định.
- **Làm sạch text thu về:** phát hiện CSS ẩn / chỉ thị nhắm vào AI (`ai-directive-text`) và lọc ký tự điều khiển / bidi override (`U+202A–202E`, `U+2066–2069`, `U+200E–200F`).

## 5. Safe Publishing Gate (tự commit/mở PR nội dung vào Git repo)
- **Từ chối dirty tree** trước khi tạo nhánh; validate tên nhánh, slug, đường dẫn bằng regex chặt.
- **Cấm nhồi nội dung bài viết vào lệnh shell:** ghi commit message và PR body ra file tạm rồi truyền qua `-F` / `--body-file`.
- Khi copy ảnh/tài nguyên: kiểm `realpath` chống symlink thoát khỏi repo; **từ chối `.svg` có `<script` hoặc thuộc tính `on*=`**.
- Kiểm `git status` chỉ có file thêm mới (`A `) nếu quy trình cấm ghi đè; truyền `--repo` tường minh khi tạo PR; **bắt buộc hỏi người dùng xác nhận (`yes`)** trước mọi thao tác push/PR lên remote.

## 6. Cảnh báo Fail-Open của hệ thống Hook
- Kiểm tra xem harness/agent có **lặng lẽ bỏ qua hook** khi: thiếu interpreter (`node`/`python`), vượt timeout, tên MCP server đổi alias/prefix (`mcp__plugin_*`), hoặc chạy trên client khác (vd. Codex có thể bỏ toàn bộ `hooks/`). Không bao giờ coi hook phía client là lớp bảo mật duy nhất.
