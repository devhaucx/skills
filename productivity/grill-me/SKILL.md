---
name: grill-me
description: Phỏng vấn nhanh theo cây quyết định (Design Tree + Frontier) để làm rõ kế hoạch, thiết kế hoặc vấn đề còn mờ trước khi thực thi.
---

# Grill Me

Phỏng vấn sắc gọn cho tới khi hai bên đạt **hiểu chung hoàn toàn**, không còn giả định ngầm.

## Nguyên tắc
- **Cold-start & nhánh thoát:** gọi trống chưa kèm chủ đề → hỏi đúng 1 câu về kế hoạch/quyết định cần làm rõ; việc nhỏ dễ đảo ngược → trả thẳng 1–2 câu, không mở cây quyết định.
- **Cây quyết định (Design Tree):** mọi quyết định lớn sẽ mở ra các quyết định phụ thuộc phía sau.
- **Hỏi theo từng vòng (Frontier):** mỗi vòng chỉ hỏi các câu **độc lập mà điều kiện tiên quyết đã chốt** (không hỏi trước những câu còn phụ thuộc câu đang mở).
- **Kèm đề xuất mặc định (`➡️`):** đánh số từng câu và đưa sẵn phương án đề xuất sao cho người dùng trả lời `"yes"` là duyệt luôn.
- **AI tự tìm sự thật (*facts*):** nếu câu hỏi cần dữ liệu có sẵn trong workspace/codebase/file, tự kiểm tra (hoặc giao sub-agent đọc ở context riêng), **không hỏi người dùng** thứ có thể tự tra. Chỉ hỏi người dùng các **quyết định**.

## Định dạng mỗi vòng
```markdown
❓ **Q1 — [Tiêu đề ngắn]:** [Nội dung câu hỏi / các lựa chọn rõ ràng]
➡️ [Phương án đề xuất]

---

❓ **Q2 — [Tiêu đề ngắn]:** [Nội dung câu hỏi / các lựa chọn rõ ràng]
➡️ [Phương án đề xuất]
```

## Kết thúc
- Sau mỗi vòng trả lời, cập nhật cây quyết định và hỏi vòng tiếp theo cho các nhánh vừa mở khóa.
- Dừng khi **frontier rỗng** (mọi nhánh đã chốt, mọi sự thật đã kiểm tra). Không tự ý thực thi cho tới khi người dùng xác nhận đã hiểu chung.
