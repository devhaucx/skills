# Memory Vault

Hệ thống bộ nhớ Obsidian gọn nhẹ cho AI agent, vận hành theo cấu trúc 3 lớp và đúng 3 Job duy nhất.

## Điểm vào
- [SKILL.md](SKILL.md) — hướng dẫn nhanh và danh sách mẫu.
- [ai-memory-vault.md](ai-memory-vault.md) — kịch bản thiết lập vault đầy đủ.
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) — xử lý sự cố thường gặp.

## Bộ mẫu (`templates/`)
- `CLAUDE.md` — cấu hình khởi động (boot config) bền vững qua compaction.
- `VAULT-INDEX.md` — bản đồ, hồ sơ và quy tắc vault.
- `DAILY-NOTE.md` — mẫu ghi chú hằng ngày.
- `MEMORY.md` — con trỏ chuyển hướng bộ nhớ gốc về vault.
- `LOG.md` — nhật ký thao tác append-only (`INGEST` / `QUERY` / `LINT` / `ARCHIVE`).
- `vault.gitignore` — file `.gitignore` sạch cho gốc vault.
- `graph.json` — tô màu Graph View theo nhóm thư mục.
- `jobs/` — 3 Job duy nhất: `WIKI-INGEST.md`, `WIKI-QUERY.md`, `WIKI-LINT.md`.
