---
name: marketing-ops
description: Hạ tầng vận hành marketing bền vững: hồ sơ `product-marketing.md` có bảng `Learnings`, thiết kế agent loop định kỳ có guardrails, biến git log thành launch notes, phản biện `dissenter`, và kỷ luật cold email/copy chống claim rỗng.
---

# Marketing Ops & Execution Guardrails

Bộ cơ chế vận hành cốt lõi cho AI agent làm marketing dài hạn *(kết hợp với playbook marketing nền trong kho tri thức/`brain` của bạn nếu có, vd: `[[marketing-playbook]]`)*.

## 1. Shared Context (`product-marketing.md` + `Learnings`)
- Đặt tại `.agents/product-marketing.md` (nhiều brand/khách hàng: `.agents/brands/<slug>/product-marketing.md`). Mọi skill viết copy, ads, launch, social đọc file này trước.
- **Brand Values bắt buộc có giá phải trả (`*Costs us:*`):** mỗi giá trị phải ghi rõ điều chấp nhận đánh đổi hoặc từ chối làm. Nếu không có cost → đó là slogan, không ghi.
- **Tách `Changelog` vs `Learnings`:** Changelog ghi lịch sử sửa file; bảng `Learnings` (`active` / `watch` / `retired`, ~20 dòng active, kèm bằng chứng & cỡ mẫu `n`) lưu bài học thực chiến đã kiểm chứng để feed ngược lại lần viết sau.
- **Paid Ads guardrail:** ghi sẵn target CPA/ROAS, hard floor, điểm yếu tracking đã biết, và ranh giới `Agent may` / `Agent may not (without approval)`.

## 2. Agent Loops (giải phẫu 9 phần cho việc định kỳ)
Khi thiết kế job marketing lặp lại, bắt buộc khai đủ:
1. Mục tiêu · 2. **Check cadence** (lịch kiểm) vs 3. **Acts when** (ngưỡng mới hành động — tách riêng để khỏi spam) · 4. Dữ liệu đọc · 5. **Self-check** · 6. **State / idempotency** (`.agents/loops/<name>.json` lưu cursor, `handled`, cooldown + `.log` append-only ghi `checked=X acted=Y` để bắt *vanity loop*) · 7. **Stop / bail-out** (cấm ghi "n/a") · 8. Output/escalate · 9. Link đề xuất cập nhật `Learnings` (cần người duyệt).
- **Guardrails 2 tầng:** *Tier 1* (đọc, phân tích, draft, stage) được tự chạy. *Tier 2* (chi tiền, gửi đi, đăng bài, xóa) **mặc định khóa**; nếu mở quyền phải có hard cap, per-run limit (≤20%), allowlist, suppression list và kill switch.

## 3. Launch & Shipped-Changes (Repo → Marketing)
- **SLC Readiness Gate** (*Simple, Lovable, Complete*): chặn cả 2 bệnh *giấu kín mãi không launch* và *"thêm đúng 1 tính năng nữa"*.
- Đọc merged PR / git log định kỳ → dịch thành câu *"You can now ___"*, phân loại `Major / Medium / Minor`.
- **Claim-drift audit:** mỗi lần đổi tính năng, giới hạn hoặc giá, quét lại toàn bộ copy cũ (landing, pricing, email) vừa trở nên **sai sự thật**.

## 4. Hội đồng phản biện (`Dissenter`)
Khi đứng trước quyết định marketing khó (định vị, giá, đổi kênh):
- **Ép có tối thiểu 1 *designated dissenter*** (góc nhìn đối nghịch trực diện với phương án đang nghiêng).
- Xuất **`Disagreement Map`** làm trọng tâm: *mâu thuẫn thật là gì → trade-off cốt lõi → bằng chứng nào phân định thắng/thua*.
- Dán nhãn rõ mô phỏng, **không bịa trích dẫn nguyên văn** của người thật.

## 5. Kỷ luật Copy & Cold Outbound
- **Diagnose trước khi sửa copy:** *A (trống/slop)* viết mới · *B (đã có giọng thật)* bảo toàn từ vựng/trọng tâm · *C (sửa điểm nhỏ)* chỉ sửa đúng dòng được hỏi.
- **Claim unlock path:** khi từ chối 1 câu claim vì thiếu chứng cứ, ghi rõ cần dữ liệu/bằng chứng nào để mở khóa; thiếu số thì cắm `[NEED: ...]` thay vì bịa.
- **Cold Email thực chiến:**
  - *Write for the AI summary first:* tiêu đề + 20 từ đầu phải giống note đồng nghiệp để không bị Apple Mail / Gmail / Outlook tóm tắt thành pitch rác.
  - *3-word verbatim rule:* dòng 1 trích nguyên văn ≥3 từ từ signal công khai kèm URL & ngày (*no signal, no compliment*).
  - *Swap test:* đọc email segment A dưới tên segment B — nếu vẫn khớp thì viết lại.
  - *Expected positives (mẫu nhỏ):* tính số positive kỳ vọng trước khi kết luận (vd. 80 lead ở baseline 0.4% → kỳ vọng 0.32 → ra 0 là **inconclusive**, không phải "kênh chết"). Tách rõ *inconclusive* vs *kill*, và không lấy raw reply rate làm thước đo (đa số reply là *"no"*).
  - *Chú ý pháp lý địa phương:* kiểm tra quy định chống spam/bảo vệ dữ liệu từng quốc gia trước khi outbound (VN, EU, UK, US khác hẳn nhau).
