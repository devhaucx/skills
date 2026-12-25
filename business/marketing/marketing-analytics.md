# Đo lường (Analytics)

**Đây là gì:** cách đọc số liệu mà không bị chết chìm trong đống biểu đồ. Đây không phải danh sách mọi chỉ số bạn có thể theo dõi. Đây là vài con số thực sự giúp bạn ra quyết định, và cách tư duy về chúng. (Các chỉ số riêng của từng kênh nằm ở ghi chú tương ứng: ROAS và mốc chuẩn trong ads, lượt click thay vì mở trong email, tỷ lệ opt-in trong lead magnet, chi phí mỗi lượt xem trong content. File này nói về cách nhìn toàn cục cùng lúc.)

## Đơn giản là toàn bộ triết lý

Triết lý sống của tôi là sự đơn giản. Tôi biến những thứ phức tạp thành đơn giản, vì tôi hiểu rõ phần cốt lõi đơn giản bên dưới. Đọc số liệu cũng không khác gì. Dấu hiệu của một thứ được làm tốt là thiết kế đơn giản, không phải phức tạp. Hầu hết mọi người tự vùi mình trong dashboard rồi kết thúc còn rối hơn lúc mới bắt đầu, chẳng gần hơn chút nào tới việc biết phải làm gì tiếp theo. Đừng làm kiểu đó.

## Biết số của mình, nếu không bạn chẳng ra được quyết định nào

Không nắm số liệu thì bạn không thể ra quyết định thật. Bạn chỉ đang đoán mò. Vì vậy trước khi đổ dù chỉ một lượt truy cập vào đâu, hãy đảm bảo bạn theo dõi được chuyện gì xảy ra với họ. Cài Facebook Pixel, analytics, hoặc công cụ nào bạn dùng cũng được. Có rất nhiều cách và công cụ nào không quá quan trọng, miễn là nó chính xác. Không đo lường, không có quyết định.

## Mọi thứ đều vận hành trên mốc chuẩn (baseline)

Cách tôi đọc số liệu cực kỳ đơn giản: lập ra một mốc chuẩn, rồi đo mọi thứ so với nó. Chi phí cho một lượt xem video là bao nhiêu? Một lead? Một đơn hàng mồi (tripwire)? Tỷ lệ mở email của bạn là bao nhiêu? Đó là các mốc chuẩn. Nếu bạn mới bắt đầu và chưa có gì để so, hãy chạy vài quảng cáo và gửi vài email xem kết quả trả về thế nào, vì đó là cách duy nhất để có mốc chuẩn. Khi đã có mốc chuẩn rồi, đọc số rất dễ: thấp hơn chi phí chuẩn là tốt, cao hơn là cần sửa. Toàn bộ kỹ năng chỉ có thế.

## Biến con số thành phán quyết

Biết số là bước một. Bước nhảy mà đa số mọi người không bao giờ làm được là tự động biến con số thành quyết định. Đừng chỉ ngồi nhìn chi phí mỗi lead rồi tự hỏi mình cảm thấy sao. Hãy đặt sẵn ngưỡng từ trước và để con số tự ra lệnh.

Cách tôi làm là thế này. Tôi biết một lead đáng giá bao nhiêu với mình, nên tôi kẻ sẵn vạch. Nếu chi phí mỗi lead dưới 50% giá trị lead, đó là tín hiệu mở rộng (scale): bơm thêm tiền vào. Nếu nằm trong khoảng 50% đến 80%, giữ nguyên (hold), đừng đụng vào. Nếu vượt quá 80%, đó là vùng "giết" (kill zone): quảng cáo đang ngốn gần hết giá trị của lead, sửa lại hoặc tắt. Con số không bắt tôi suy nghĩ nữa. Nó chỉ việc nói cho tôi biết phải làm gì.

Hãy tự đặt ngưỡng cho bất kỳ chỉ số nào quan trọng với bạn, và bạn sẽ thôi ngồi nhìn chằm chằm vào màn hình.

## Bảng theo dõi thực tế của tôi

Tôi có một dashboard mà AI tự cập nhật mỗi sáng, và từ khóa quan trọng là đơn giản. Không phải một bức tường đầy biểu đồ. Nó chỉ hiện đúng bốn thứ:

- MRR (doanh thu định kỳ hằng tháng).
- Tôi kiếm thêm được bao nhiêu kể từ lần cập nhật trước.
- Chi phí để có một đơn hàng từ Facebook.
- Giá trị vòng đời khách hàng (LTV).

Con số cuối cùng, LTV, mở khóa toàn bộ ba con số kia. Nếu tôi biết một khách hàng mang lại \$200 trong suốt vòng đời mối quan hệ, tôi biết chính xác mình có thể chi bao nhiêu để có được một người. Không có LTV, bạn chỉ đang đoán mức chi. Có LTV, bạn có thể chi mạnh tay hơn mọi đối thủ chỉ nhìn vào đơn hàng đầu tiên.

## Hai con số Facebook tôi thực sự theo dõi

Chủ yếu chỉ hai con: **chi phí mỗi lượt nhấp ra ngoài duy nhất (cost per unique outbound click)**, và **chi phí mỗi kết quả (cost per result)**.

Cost per unique outbound click quan trọng vì con số "click" thường của Facebook bị thổi phồng. Facebook đếm một lượt click khi ai đó bấm vào quảng cáo HOẶC chỉ đơn giản bấm phát video. Nếu mục tiêu của bạn nằm ngay trên Facebook (như xem video) thì click thường vẫn ổn. Nhưng nếu bạn kéo người ta RA KHỎI Facebook sang trang của bạn, hãy nhìn cost per unique outbound click, vì đó mới là những người thực sự rời nền tảng để ghé site. Và phải là *unique* (duy nhất), vì bạn không quan tâm một người bấm năm lần.

Cost per result là con số còn lại. Nếu tôi chạy quảng cáo lead magnet, tôi nhìn số tiền thực tế bỏ ra để có một người đăng ký (opt-in), được ghi nhận qua pixel.

## Đừng tin trọn lời của nền tảng quảng cáo

Việc đếm click thổi phồng chỉ là một phần nhỏ của quy tắc lớn hơn: đừng tin hoàn toàn vào con số mà nền tảng quảng cáo tự báo cáo về chính nó. Facebook sẽ liên tục ghi nhận thừa hoặc thiếu kết quả của bạn, vì nó đang "tự chấm bài tập của mình" và luôn có động cơ tỏ ra đẹp mắt. Nguồn sự thật nằm ở phía bạn: pixel của bạn, công cụ email của bạn, các đơn hàng và số tiền thật bạn kiểm chứng được. Khi số của nền tảng và số của bạn lệch nhau, hãy tin số của bạn.

## Vòng đời của một quảng cáo lead magnet qua con số

Đây là quy luật rất đáng nhớ vì con số sẽ báo trước đúng lúc cần hành động. Một quảng cáo lead magnet mới thường khởi đầu rất rẻ, vì bạn đang hớt phần "quả chín thấp" (những người sẵn sàng đăng ký nhất). Theo thời gian, chi phí tăng dần khi bạn quét qua hết nhóm đó. Khi chi phí bắt đầu leo lên, đó là tín hiệu: thay mẫu quảng cáo mới, hoặc làm hẳn một lead magnet mới. Và khi chi phí vượt ngưỡng không còn hợp lý nữa, cứ tắt nó đi. Đừng cãi nhau với số liệu.

## Đọc mọi con số qua ngữ cảnh trước khi phản ứng

Đây là điều cứu bạn khỏi việc hoảng loạn vô cớ. Một con số đứng một mình không mang ý nghĩa như bạn tưởng cho đến khi bạn soi nó qua ngữ cảnh. Có phải yếu tố mùa vụ không? Có gì ngoài tầm kiểm soát vừa đổi không? Và câu hỏi lớn nhất: **bạn có cố ý thay đổi thứ gì đó giải thích cho con số này không?**

Ví dụ thật từ dashboard của tôi: chúng tôi theo dõi danh sách người được gửi email chủ động (không phải hội viên, không bị chặn, không nằm sẵn trong chuỗi tự động, và thực sự có mở hoặc click). Cùng lúc, chúng tôi đẩy tất cả những ai im ắng (không mở, không click) vào chiến dịch hâm nóng lại (re-engagement). Ngay khoảnh khắc họ vào chiến dịch đó, quy mô danh sách chủ động sụt xuống. Nhìn tách khỏi ngữ cảnh, trông như thảm họa: "danh sách của tôi đang teo lại!" Nhìn trong ngữ cảnh, sự thật hoàn toàn ngược lại. Danh sách đang khỏe lên có chủ đích vì chúng tôi đang dọn phần xác sống, và con số đó sẽ còn giảm cho tới khi dọn xong rồi mới tăng trở lại. Nếu tôi phản ứng vội vàng, tôi đã đi "sửa" một thứ đang chạy hoàn hảo.

Hai thói quen nhỏ đi kèm:
1. Đánh giá trên **khung trượt 7 ngày (rolling 7 days)**, không bao giờ nhìn một ngày lẻ, vì số một ngày đa phần là nhiễu.
2. Khi một con số nhảy vọt bất thường (nhất là đột ngột về 0 hoặc phẳng lì), hãy kiểm tra xem hệ thống đo lường có bị đứt trước khi hoảng loạn. Một con số gây sốc trước hết là lý do để kiểm tra đường ống, không phải để cuống cuồng.

## Điều duy nhất cần nhớ

Ryan Deiss nói rất chuẩn: **bạn không có vấn đề về lưu lượng (traffic), bạn có vấn đề về chuyển đổi (conversion).** Traffic dễ kiếm và rẻ; bạn có thể mua bao nhiêu tùy thích trên Facebook. Phần khó, và phần đáng để bạn dồn toàn bộ tâm trí, là chuyển đổi nó khi đã kéo về được. Hãy giữ số liệu đơn giản, nắm chắc chúng, đọc trong ngữ cảnh, và hướng tất cả về cùng một câu hỏi: *cái này có đang chuyển đổi không, và bước tiếp theo tôi phải làm gì?*
