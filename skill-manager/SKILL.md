---
name: skill-manager
description: Quản lý vòng đời skills. Dùng cho `pack add|run|rm` (mượn tạm bản mới nhất qua packs.json) và `keep add|sync|rm` (lưu lâu dài qua sources.json).
---

# Skill Manager

Một nơi duy nhất quản lý toàn bộ vòng đời skills trong `/home/hau-cx/dev/mine/skills/`:

| Nhóm | Lệnh | Tác dụng |
|---|---|---|
| **`pack`** *(mượn tạm bản mới nhất — `packs.json`)* | `pack add <url>` | Đánh giá `ADD / SKIP / REPLACE` rồi thêm repo dev/setup |
| | `pack run` | Chạy `project-setup` (luôn kéo bản mới nhất) |
| | `pack rm <id>` | Gỡ repo khỏi `packs.json` |
| **`keep`** *(giữ lâu dài — `sources.json`)* | `keep add <path\|url>` | Chấm điểm & chuyển đổi skill vào `<category>/<skill>` |
| | `keep sync` | Loop kiểm tra cập nhật cho các skill đã lưu |
| | `keep rm <id>` | Gỡ repo khỏi `sources.json` |

## Nguyên tắc chung
- **Giữ skill sạch:** chỉ giữ hướng dẫn thực thi tiếng Việt tự nhiên, code, lệnh và YAML cần thiết; bỏ `LICENSE`, `about.md` và mọi trích dẫn thừa. Metadata nguồn chỉ lưu trong `sources.json` / `packs.json`.
- **An toàn trước tiên:** chỉ `git fetch`/so diff ở chế độ đọc; luôn xuất bảng đề xuất và chờ duyệt trước khi `MERGE`, `REPLACE` hoặc sửa `packs.json`.
- **Phản hồi gọn sắc (Clean Terse):** đáp án trước → lý do ngắn → bước tiếp; bỏ xã giao/rào đón; giữ nguyên code, lệnh, đường dẫn, con số và phủ định.

---

## Thang chấm điểm hiệu quả (25 điểm — dùng cho `migrate` & `sync`)
Mỗi tiêu chí **1–5 điểm**:
1. **Độ gọn & sạch (Signal/Noise):** ngắn gọn, đi thẳng vào việc, không lan man.
2. **Tính thực thi (Actionable):** có bước, checklist rõ ràng để AI chạy ngay.
3. **Tính độc lập (Portability):** ít phụ thuộc script/đường dẫn cứng, dùng được đa agent.
4. **Độ khớp (Fit):** đúng nhu cầu, đúng workflow, văn phong tiếng Việt tự nhiên.
5. **An toàn & kiểm chứng (Guardrails):** có bước kiểm tra kết quả, không xóa/ghi đè bừa.

Nhãn quyết định: **`ADD`** (thêm mới) · **`SKIP`** (bỏ qua / dư thừa) · **`KEEP`** (giữ bản hiện có) · **`MERGE`** (gộp tinh hoa vào bản cũ — ưu tiên hơn `REPLACE`) · **`REPLACE`** (thay thế hoàn toàn khi vượt trội rõ rệt).

---

## Chế độ 1 — `migrate` (Chuyển đổi skill lâu dài)
1. Quét đệ quy mọi `SKILL.md` trong `/home/hau-cx/dev/mine/skills/` (chỉ đọc `name` + `description`).
2. Quét metadata (`name` + `description`) ở repo nguồn (chỉ-đọc); loại ngay phần không liên quan.
3. Chọn thư mục con `<category>/<ten-skill>` (dùng thư mục người dùng chỉ định, hoặc tự đề xuất: `core/`, `memory/`, `marketing/`, `productivity/`, `dev/`).
4. Đọc sâu các ứng viên và chấm thang 25 điểm so với bản đang có (nếu trùng).
5. Xuất bảng chờ duyệt:
   | Skill nguồn | Đích (`<category>/<skill>`) | Điểm (Nguồn / Hiện có) | Đề xuất | Lý do ngắn |
   |---|---|---|---|---|
6. Sau khi duyệt: ghi `SKILL.md` tiếng Việt sạch, cập nhật `/home/hau-cx/dev/mine/skills/README.md`, đọc kiểm tra lại file, và ghi vào `sources.json` (`id`, `path`, `remote`, `last_checked`, `last_commit`, mapping `skills`).

## Chế độ 2 — `sync` (Loop kiểm tra cập nhật định kỳ)
1. Đọc `/home/hau-cx/dev/mine/skills/skill-manager/sources.json`.
2. Với từng repo: kiểm tra `path` (nếu thiếu thì báo và bỏ qua); chạy `git -C <path> fetch` rồi so với `last_commit`.
   - Không đổi → cập nhật `last_checked`.
   - Có commit mới → chỉ đọc diff các `SKILL.md` thay đổi hoặc mới thêm, chấm lại thang 25 điểm.
3. Xuất 1 bảng tổng hợp chờ duyệt:
   | Repo | Skill nguồn | Target hiện có | Thay đổi chính | Điểm (Mới / Hiện có) | Đề xuất |
   |---|---|---|---|---|---|
4. Sau khi duyệt: cập nhật skill, `skills/README.md`, và ghi `synced_commit` / `last_commit` / `last_checked` vào `sources.json`.

## Chế độ 3 — `project-setup` (Nạp & cài bản mới nhất vào project từ `packs.json`)
- **Chạy setup (`pack run`):**
  1. Nếu `local_path` tồn tại: đọc thẳng từ đó (không tự `pull`). Nếu dùng `remote`:
     - Chưa có `/tmp/skill-cache/<id>` (hoặc `remote` đã đổi / lỗi cache) → xóa cũ (nếu có) và chạy `git clone --depth 1 --branch <branch> <remote> /tmp/skill-cache/<id>`.
     - Đã có → chạy `git -C /tmp/skill-cache/<id> fetch --depth 1 origin <branch> && git -C /tmp/skill-cache/<id> reset --hard FETCH_HEAD` (đảm bảo luôn mới nhất, không bao giờ kẹt vì force-push/rebase).
     - In 1 dòng xác nhận phiên bản cho mỗi repo: `<id> — <short-sha> (YYYY-MM-DD) — mới nhất`.
  2. Với nguồn có `"skills": ["*"]`, quét metadata (`name` + `description`) để người dùng chọn nhanh skill con phù hợp stack dự án.
  3. **Cài trực tiếp vào project theo cấu trúc phân cấp (không cài phẳng / flat):**
     - Xác định thư mục skills của project (dùng thư mục đang có như `.claude/skills/` hoặc `.agents/skills/`; mặc định `.claude/skills/` nếu chưa có).
     - Tạo sẵn thư mục đích (`mkdir -p <project>/.claude/skills/<pack-id>/<skill-name>`), rồi copy từng skill con đã chọn (giữ nguyên các thư mục phụ như `references/`, `sections/` đi kèm `SKILL.md` để không gãy liên kết nội bộ). Nếu dùng `rsync`, bắt buộc kèm `--mkpath` và nối bằng `&&`.
     - **Chỉ xóa `/tmp/skill-cache` sau khi copy thành công VÀ kiểm tra `diff -rq` khớp giữa nguồn trong cache và bản vừa copy vào project.** Nếu copy hoặc `diff` lỗi, giữ nguyên `/tmp/skill-cache` và báo lỗi rõ ràng.
     - Hiển thị danh sách tên lệnh/skill vừa cài để người dùng nhìn thấy và gọi lại dễ dàng.
- **Đánh giá trước khi thêm repo mới vào `packs.json`:**
  1. Quét metadata (`name` + `description`) và `domains` của repo mới.
  2. So với các repo đang có theo 3 tiêu chí: **Mức trùng lặp (Overlap)** · **Giá trị mới (Unique Value)** · **Độ cập nhật & độ tin cậy**.
  3. Đề xuất **`ADD` / `SKIP` (dư thừa) / `REPLACE <repo-cũ>`** và chờ duyệt trước khi ghi vào `packs.json`. Đánh giá xong thì xóa `/tmp/skill-cache` nếu chưa chạy setup ngay.
- **Gỡ repo cũ:** khi `REPLACE` hoặc người dùng bảo *"gỡ `<id>`"*, xóa luôn mục đó khỏi `packs.json` / `sources.json` (và dọn khỏi `flows.project-setup`).
- **Dọn cache tạm:** `rm -rf /tmp/skill-cache`.
