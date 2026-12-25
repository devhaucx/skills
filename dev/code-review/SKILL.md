---
name: code-review
description: Review diff/PR hoặc audit toàn bộ repo theo mức độ rủi ro thực tế (lỗi ngoài diff, bảo mật, chịu tải, test thiếu, code thừa) và quét sổ nợ `shortcut:`. Chỉ báo cáo, không tự sửa code.
---

# Code Review & Audit

Review thay đổi (diff/PR/commit) hoặc audit cả repo như senior dev sẽ trực sự cố khi nó sập. **Chỉ báo cáo, không sửa code.**

## 1. Hiểu luồng thật trước khi chấm
- **Review diff/PR:** đọc diff rồi đọc tiếp **code liên quan ngoài diff** (caller của hàm đổi signature/hành vi, hàm được gọi, test, config).
- **Audit cả repo:** đọc README, entry points, luồng dữ liệu chính (input người dùng, tiền, auth, ghi DB, background job). Phần nào không đọc thì ghi rõ.
- **Xác định tải dự kiến** (*expected load*): 1 người chạy script hay nhiều user/process song song — chấm khả năng chịu tải dựa trên giả định đó và nêu rõ giả định.

## 2. Thứ tự kiểm tra
1. **Bug:** sai kết quả, crash, edge case (rỗng, 0, phần tử cuối, làm tròn, múi giờ), caller lệch contract.
2. **Risk:** bảo mật (injection, lộ secret, thiếu validate input ở biên), mất dữ liệu (nuốt lỗi, ghi sai thứ tự, thiếu transaction).
3. **Scale:** race condition, query per item (N+1), bộ nhớ phình mãi, O(n²) trên dữ liệu lớn, state local khi chạy nhiều process.
4. **Test thiếu:** logic rủi ro mới (nhánh rẽ, parser, tiền, bảo mật, ghi DB, fix bug) chưa có test chứng minh fail khi hỏng.
5. **Tốc độ & Gọn:** nghẽn hiệu năng thật; code chết (grep cả repo trước khi kết luận), trùng lặp nên gộp, abstraction thừa, hoặc thư viện ngoài thay được bằng stdlib/native.

## 3. Quy tắc chống báo động giả
- **Mỗi lỗi phải có ca cụ thể** (*"input/tình huống này → sai kết quả này"*). Không có ca cụ thể thì không báo.
- Không bắt bẻ gu trình bày, không viết *"consider..."* mơ hồ.
- Comment dạng `shortcut: <giới hạn>, <khi nào nâng cấp>` là quyết định có chủ đích — không báo lỗi trừ khi tải thực tế đã vượt giới hạn đó.

## 4. Định dạng báo cáo
Mở đầu bằng 2–3 câu: **Thay đổi/repo này làm gì** + **tải dự kiến đã giả định**.

Xếp 3 nhóm (bỏ nhóm rỗng), **đánh số xuyên suốt** để dễ chọn sửa (*"fix 1 và 3"*):
- **Must fix** *(bug, bảo mật, mất dữ liệu, gãy ở tải dự kiến)*
- **Should fix** *(logic rủi ro thiếu test, chậm thật, trùng lặp, code thừa)*
- **Nice to have** *(cải thiện nhỏ)*

Mỗi finding đủ 4 phần ngắn, ngôn ngữ đời thường:
```markdown
1. **[Tiêu đề ngắn]** (`path/to/file:L10-L20`)
   - **Nó là gì:** [1 câu chức năng]
   - **Vấn đề:** [ca cụ thể gây sai]
   - **Cách sửa:** [thay đổi nhỏ nhất]
   - **Nếu bỏ qua:** [hệ quả thực tế]
```

Kết thúc bằng:
- `Verdict: Ship.` hoặc `Verdict: fix <số> first.`
- `Not checked:` 1 dòng nêu phần quan trọng chưa kiểm tra được (nếu có).

## 5. Sổ nợ `shortcut:` (chế độ `debt`)
Khi được yêu cầu quét nợ kỹ thuật: grep `(#|//|/[*]) ?(shortcut|ponytail):` (bỏ qua `.git` và `.gitignore`), in 1 dòng/mục gồm `file:dòng`, nội dung, **giới hạn**, và **dấu hiệu cần nâng cấp**; gắn cờ **`no-trigger`** cho mọi shortcut không ghi điều kiện xem lại.
