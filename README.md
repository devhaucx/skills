# Skills

Kho skills cá nhân được phân nhóm theo **chức năng** (`<nhóm>/<skill>`). Mọi skill vay mượn cần theo dõi cập nhật upstream đều được đăng ký trong `system/skill-manager/sources.json`; các bộ mượn tạm theo project nằm trong `system/skill-manager/packs.json`.

## Bản đồ Skills

| Skill | Nhóm | Xuất xứ | Tác dụng |
| :--- | :--- | :--- | :--- |
| `memory-vault` | `system/` | Tự xây | Kho bộ nhớ Obsidian 3 lớp (`_raw/`, tri thức biên dịch, `log.md`) với 3 lệnh `WIKI-INGEST`, `WIKI-QUERY`, `WIKI-LINT` |
| `skill-manager` | `system/` | Tự xây | Quản lý vòng đời skills (`pack` mượn tạm bản mới nhất · `keep` giữ lâu dài & đồng bộ 1 lượt) qua `scripts/manage.js` |
| `idea-check` | `productivity/` | Tự xây (chắt lọc) | Khơi thông, mô hình hóa & phản biện ý tưởng đa lĩnh vực (`idea` / `grill`) kết hợp Vault (`Principles Gate`) + Web/Research mới nhất |
| `repo-study` | `productivity/` | Tự xây | Quét nhanh và học 1 repo qua hỏi đáp từng vòng, đối chiếu `vault`/`skills` và chốt `KEEP / SKIP` |
| `grill-me` | `productivity/` | Vay mượn (`sources.json`) | Phỏng vấn nhanh theo Design Tree + Frontier (`➡️ Đề xuất`) để chốt sạch kế hoạch/thiết kế trước khi làm |
| `reframe` | `productivity/` | Vay mượn (`sources.json`) | Gọi đúng thuật ngữ chuyên gia, mượn góc nhìn ngành lân cận và viết lại mô tả bằng từ vựng chuẩn |
| `sharpen` | `productivity/` | Vay mượn (`sources.json`) | Đào sâu đề bài/prompt cấp chuyên gia (sâu hơn, không to hơn) trước khi giao việc |
| `unslop` | `productivity/` | Vay mượn (`sources.json`) | Cắt sạch mùi "văn AI" khỏi bài viết, tài liệu, email và nội dung marketing |
| `marketing` | `business/` | Tự xây | Bộ tài liệu & nguyên lý marketing (offer, định giá, lead magnet, nội dung, chuyển đổi) |
| `ship-judge` | `dev/` | Tự xây (chắt lọc) | Kiểm định độc lập trước khi ship: Judge + triage bằng bằng chứng, Stranger Test từ bản sạch, Cut Plan khi gấp deadline |
| `law-check` | `dev/` | Tự xây (chắt lọc) | Kiểm tra tuân thủ pháp luật mới nhất theo quốc gia (`vi/`) cho repo/website/mobile app, kèm cơ chế tự kiểm chứng độ mới nguồn luật |
| `code-review` | `dev/` | Vay mượn (`sources.json`) | Review diff/PR hoặc audit repo theo rủi ro thực tế (caller ngoài diff, expected load, finding 4 phần) + quét sổ nợ `shortcut:` |
| `unslop-ui` | `dev/` | Tự xây (chắt lọc) | Biến giao diện AI/vibecoded thành UI có cá tính riêng qua Audit → Direction 5 dòng → 9 lượt thiết kế chuẩn |

## Quy ước mở rộng
- Thêm lĩnh vực mới (ví dụ `finance/`, `content/`) ngang hàng với `system/`, `productivity/`, `business/`, `dev/`.
- Cập nhật bảng trên và `system/skill-manager/sources.json` (nếu là skill vay mượn) khi thêm hoặc gỡ skill.
