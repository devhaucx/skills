---
status: active
project: meta
type: log
---
# Wiki Log

Nhật ký chỉ-thêm-vào (append-only) ghi lại mọi thao tác biên dịch tri thức trên vault (`INGEST`, `QUERY`, `LINT`, `ARCHIVE`). Mỗi dòng tuân theo định dạng dễ phân tích:

```text
- [YYYY-MM-DDTHH:MM:SS] INGEST source="resources/_raw/ten-file.md" pages_created=1 pages_updated=2
- [YYYY-MM-DDTHH:MM:SS] QUERY query="Câu hỏi đã tra cứu" result_pages=3
- [YYYY-MM-DDTHH:MM:SS] LINT issues_found=2 broken_links=1 orphans=1 contradictions=0
- [YYYY-MM-DDTHH:MM:SS] ARCHIVE reason="project completed" pages=4 destination="Archive/"
```

## Log

<!-- Thêm các bản ghi mới xuống cuối file, không ghi đè bản ghi cũ. -->
