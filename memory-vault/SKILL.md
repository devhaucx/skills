---
name: memory-vault
description: Thiết lập và vận hành kho bộ nhớ Obsidian 3 lớp (nguồn thô bất biến _raw/, tri thức biên dịch concepts/entities/references/synthesis, Zero-Inbox Auto-Capture, Memory-First, Smart Merge, Focus Gate, và 3 Job Ingest/Query/Lint).
---

# Memory Vault Skill

Điểm vào của bộ skill **memory-vault**.

## Tài liệu chính
- **Kịch bản thiết lập đầy đủ:** đọc và thực thi [ai-memory-vault.md](ai-memory-vault.md).
- **Hướng dẫn xử lý sự cố:** [TROUBLESHOOTING.md](TROUBLESHOOTING.md).
- **Tổng quan:** [README.md](README.md).

## Chỉ cần nhớ 3 thao tác (giữ mọi thứ sạch và thông minh)
1. **Lưu (`WIKI-INGEST`):** gửi link Gemini share, file/PDF, hoặc bảo *"lưu lại phiên này"* → lọc **KEEP/SKIP**, chạy **chuẩn tìm 3 bước**, **Smart Merge** thẳng vào ghi chú cũ (cập nhật `updated:`, nối `sources:`, chỉ hỏi khi mâu thuẫn/đổi tên), tự nối `[[wikilink]]`.
2. **Hỏi (`WIKI-QUERY`):** tìm lại hoặc học mới → chạy **chuẩn tìm 3 bước**, mở đầu bằng khối **"Trong bộ nhớ bạn đã có: `[[...]]`"**, bật **Focus Gate** (cảnh báo nếu lệch `Active Priorities.md`), và tích lũy ngược insight mới.
3. **Bảo trì (`WIKI-LINT`):** chạy định kỳ → gộp đủ **lint + dedup + cross-linker + digest (tóm tắt tuần/tháng)**.

## Bộ mẫu đi kèm (`templates/`)
- `templates/CLAUDE.md` — cấu hình khởi động (boot config) bền vững qua compaction.
- `templates/VAULT-INDEX.md` — Layer 3 Schema, hồ sơ, bản đồ và quy tắc vault.
- `templates/DAILY-NOTE.md` — mẫu nhật ký hằng ngày (`01 - Daily Notes/Daily Note Template.md`).
- `templates/MEMORY.md` — con trỏ chuyển hướng bộ nhớ gốc của Claude Code về vault.
- `templates/LOG.md` — nhật ký thao tác append-only (`INGEST` / `QUERY` / `LINT` / `ARCHIVE`).
- `templates/vault.gitignore` — file `.gitignore` chuẩn cho gốc vault.
- `templates/graph.json` — cấu hình màu Graph View theo 4 nhóm thư mục chính.
- `templates/jobs/` — 3 Job gộp gọn: `WIKI-INGEST.md`, `WIKI-QUERY.md`, `WIKI-LINT.md`.
