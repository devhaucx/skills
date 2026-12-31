# Global Agent Rules

Nguồn quy tắc duy nhất (Single Source of Truth) cho Antigravity, Claude Code và T3 Code. Chỉnh trực tiếp tại `system/GLOBAL-RULES.md` trong repo `devhaucx/skills` (symlink global tới `~/.claude/CLAUDE.md`, `~/.agents/AGENTS.md`, `~/.gemini/config/AGENTS.md`).

## 1. Giao tiếp & Ngôn ngữ
- Trả lời bằng **tiếng Việt**, gọn sắc (Clean Terse): đáp án trước → lý do ngắn → bước tiếp. Bỏ xã giao/rào đón.
- Giữ nguyên code, lệnh, đường dẫn, tên biến, con số và các từ phủ định.

## 2. Skills & Nguồn chuẩn
- Kho skills tổng nằm ở repo `devhaucx/skills` (**`PUBLIC`** — không đưa skill/dữ liệu học cá nhân riêng tư vào đây; symlink ra `~/.agents/skills`, `~/.claude/skills`, `~/.gemini/antigravity-cli/skills`).
- Luôn ưu tiên đọc và dùng skill phù hợp trước khi tự làm tay.
- Mọi rule riêng của từng repo (`AGENTS.md` / `CLAUDE.md` ở root repo) có độ ưu tiên cao hơn file global này.

## 3. Bàn giao phiên (Handoff) & Bảo vệ repo công ty
- Khi kết thúc phiên, đổi thiết bị/công cụ (Antigravity ↔ T3 Code), hoặc được yêu cầu `handoff`, dùng skill **`handoff`**.
- **Repo công ty / repo chung** (vd: `loyalty_fe`, `wipoint-fe`...): tuyệt đối **không** tự tạo hoặc commit file cá nhân (`HANDOFF.md`, `AGENTS.md`, `CLAUDE.md`, `.agents/`). Luôn lưu handoff ra `$TMPDIR` (hoặc `/tmp`).

## 4. An toàn & Chất lượng
- Không hardcode đường dẫn máy cá nhân, URL nội bộ, model, secret, token hay dữ liệu nhạy cảm; không bao giờ commit `.env`, `.dev.vars`, key/credential.
- Không sửa ngoài phạm vi yêu cầu; kiểm tra kết quả (test/build/status) trước khi báo hoàn tất.
