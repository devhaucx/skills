# Skills

Kho tổng quản lý toàn bộ các bộ kỹ năng (skills) dùng chung cho AI agents (Claude Code, Cursor, Gemini CLI, Antigravity, v.v.).

## Danh sách skills

| Skill | Mô tả |
|---|---|
| **[memory-vault](memory-vault/)** | Hệ thống bộ nhớ Obsidian 3 lớp (`_raw/`, `concepts/`, `entities/`, `references/`, `synthesis/`, `log.md`), `CLAUDE.md`, `VAULT-INDEX.md`, `Active Priorities`, `Daily Notes`, Zero-Inbox Auto-Capture và 3 Job (`WIKI-INGEST`, `WIKI-QUERY`, `WIKI-LINT`). |
| **[marketing](marketing/)** | Bộ playbook marketing thực chiến: 35 nguyên lý cốt lõi, phễu bán hàng, copywriting + swipe file, sales letter 12 bước, email, Facebook Ads, lead magnets, content và analytics. |
| **[skill-manager](skill-manager/)** | Quản lý toàn bộ vòng đời skills: `migrate` (chuyển đổi lâu dài), `sync` (loop cập nhật qua `sources.json`), và `project-setup` (nạp tạm bản mới nhất qua `packs.json`, kèm đánh giá repo mới). |
| **[repo-study](repo-study/)** | Phân tích và học nhanh 1 repo qua hỏi đáp từng vòng (`vault`, `skills`, `general`), đối chiếu với kho hiện có trước khi chuyển sang `memory-vault` hoặc `skill-manager`. |
| **[idea-check](idea-check/)** | Đánh giá & phản biện ý tưởng/dự án dựa trên vault + web search mới nhất (`idea`: kiểm tra nhanh `GO/MAYBE/DROP`; `grill`: chất vấn sâu + `Kill/Success Line`). |

## Cấu trúc chuẩn khi thêm skill mới

```text
skills/
├── README.md
└── <ten-skill>/
    ├── SKILL.md        # Điểm vào chuẩn (frontmatter name + description)
    ├── README.md       # Hướng dẫn ngắn cho người dùng
    └── templates/      # (Tùy chọn) Các file mẫu đi kèm
```

## Cách sử dụng
- Trỏ agent tới `<ten-skill>/SKILL.md`, hoặc symlink thư mục skill vào `~/.claude/skills/`, `~/.agents/skills/`, hoặc `.agents/skills/` của dự án.
- Dữ liệu cá nhân (ví dụ vault Obsidian) **không** lưu trong repo này — luôn tách riêng ở repo dữ liệu (như `/home/hau-cx/dev/mine/brain`).
