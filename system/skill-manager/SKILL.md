---
name: skill-manager
description: Quản lý vòng đời skills tối ưu token qua Node.js CLI (`pack add|run|rm`, `keep add|sync|rm`, `list`, `clean-cache`).
---

# Skill Manager

Quản lý toàn bộ skills trong `/home/hau-cx/dev/mine/skills/` bằng helper script `/home/hau-cx/dev/mine/skills/system/skill-manager/scripts/manage.js` (luôn gọi bằng **đường dẫn tuyệt đối** để chạy đúng từ mọi thư mục project).

| Nhóm | Lệnh | Tác dụng |
|---|---|---|
| **`pack`** *(mượn tạm bản mới nhất — `packs.json`)* | `node /home/hau-cx/dev/mine/skills/system/skill-manager/scripts/manage.js pack-run [flow]` | Clone/update cache (hỗ trợ `commit` pin & `local_path`), copy sạch theo phân cấp vào `.claude/skills/<source>/<skill>` hoặc `.agents/skills/...` |
| | `pack add <url>` | AI đánh giá `ADD / SKIP / REPLACE` theo `domains` rồi mới thêm vào `packs.json` |
| | `node .../manage.js pack-rm <id>` | Gỡ repo khỏi `packs.json` và mọi flow liên quan |
| **`keep`** *(giữ lâu dài — `sources.json`)* | `node .../manage.js keep-sync` | Kiểm tra commit mới từ remote (`FETCH_HEAD` / `ls-remote`) cho các nguồn đã lưu |
| | `keep add <path\|url>` | AI chấm hiệu quả & chuyển đổi skill sạch vào `<category>/<skill>` |
| | `node .../manage.js keep-rm <id>` | Gỡ repo khỏi `sources.json` |
| **Tiện ích** | `node .../manage.js link` · `list` · `clean-cache` | Đồng bộ symlink vào `~/.claude/skills` & `~/.agents/skills` (tự dọn link gãy) · Liệt kê `packs`/`keep` · Xóa cache `/tmp/skill-cache` |

## Quy tắc cho AI khi chạy `add` & `keep sync`
- **Repo mới / lớn:** trước khi `add`, dùng **`repo-study`** (mode `skills`) để lọc `KEEP / SKIP` và dùng lại `/tmp/skill-cache/<id>` (không quét trùng, không clone 2 lần).
- **`pack add <url>`:** Đọc `packs.json`, đối chiếu `domains` và chức năng thực tế để phán quyết **`ADD` / `SKIP` / `REPLACE`** (chống dư thừa). Chỉ ghi vào `packs.json` sau khi người dùng xác nhận; dọn cache tạm nếu `SKIP`.
- **`keep add <path|url>`:** So sánh với skills hiện có trong `/home/hau-cx/dev/mine/skills/` (bỏ qua nếu trùng chức năng yếu hơn, cập nhật hoặc thay thế nếu tốt hơn). Loại bỏ toàn bộ license và câu tham khảo thừa, giữ clean, lưu đúng `<category>/<skill>` và ghi nguồn vào `sources.json`; dọn cache tạm sau khi xong.
- **`keep sync` (chạy 1 lượt toàn bộ `sources.json`):** Chạy `node .../manage.js keep-sync` (chế độ xem trước, chưa ghi đè `last_commit`) → đọc diff của tất cả nguồn có update → trình bày **1 bảng tổng hợp `UPDATE / SKIP`** cho toàn bộ skill bị ảnh hưởng → chờ người dùng chốt 1 lần → áp dụng các thay đổi được duyệt rồi chạy `keep-sync --apply` để khóa `last_commit`.
