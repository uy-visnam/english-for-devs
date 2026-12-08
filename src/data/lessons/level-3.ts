import type { Exercise } from "../types";

export const LEVEL_3_EXERCISES: Exercise[] = [
  // ───────────── standup ─────────────
  {
    id: "l3-standup-1-orders-pagination-update",
    level: 3,
    topic: "standup",
    order: 1,
    titleVi: "Báo tiến độ phân trang danh sách đơn hàng",
    contextVi:
      "Sáng nay bạn nói trong buổi daily stand-up. Hôm qua bạn đã làm xong phân trang cho trang danh sách đơn hàng (Next.js). Hôm nay bạn sẽ làm bộ lọc theo trạng thái đơn. Hiện tại bạn không bị chặn bởi ai.",
    taskVi:
      "Nói 2–3 câu bằng tiếng Anh theo thứ tự: (1) hôm qua bạn đã xong gì, (2) hôm nay bạn sẽ làm gì, (3) bạn có bị chặn không.",
    phrases: [
      { en: "Yesterday I finished …", vi: "Hôm qua tôi đã hoàn thành …" },
      { en: "Today I'm going to work on …", vi: "Hôm nay tôi sẽ làm …" },
      { en: "I'm not blocked.", vi: "Tôi không bị chặn." },
    ],
    sampleEn:
      "Yesterday I finished the pagination for the orders list page. Today I'm going to work on the status filter. I'm not blocked right now.",
    sampleVi:
      "Hôm qua tôi đã hoàn thành phân trang cho trang danh sách đơn hàng. Hôm nay tôi sẽ làm bộ lọc theo trạng thái. Hiện giờ tôi không bị chặn.",
    keyPoints: [
      { id: "done-pagination", vi: "Hôm qua đã xong phân trang trang danh sách đơn hàng" },
      { id: "today-filter", vi: "Hôm nay sẽ làm bộ lọc theo trạng thái" },
      { id: "no-blocker", vi: "Không bị chặn" },
    ],
    retryPromptVi:
      "Nói lại, lần này hôm qua bạn xong việc 'dark mode cho trang cài đặt', hôm nay làm 'thông báo lỗi khi mất mạng', và bạn đang chờ designer gửi icon nên hơi bị chặn.",
  },
  {
    id: "l3-standup-2-blocked-by-invoice-endpoint",
    level: 3,
    topic: "standup",
    order: 2,
    titleVi: "Báo bị chặn vì endpoint hóa đơn chưa lên staging",
    contextVi:
      "Bạn đang làm màn hình hóa đơn trên app, nhưng endpoint /v2/invoices của đồng nghiệp backend chưa được deploy lên staging. Bạn đã nhắn họ trên Slack từ chiều qua mà chưa có trả lời. Trong lúc chờ, bạn sẽ dùng dữ liệu giả (mock) để làm tiếp giao diện.",
    taskVi:
      "Nói 3 câu bằng tiếng Anh: bạn đang bị chặn vì cái gì, bạn đã làm gì để giải quyết, và trong lúc chờ bạn sẽ làm gì.",
    phrases: [
      { en: "I'm blocked by …", vi: "Tôi đang bị chặn bởi …" },
      { en: "I pinged … on Slack", vi: "Tôi đã nhắn … trên Slack" },
      { en: "In the meantime", vi: "Trong lúc đó" },
    ],
    sampleEn:
      "I'm blocked by the invoices endpoint, because it isn't deployed to staging yet. I pinged the backend team on Slack yesterday afternoon, but I haven't heard back. In the meantime, I'll keep building the screen with mock data.",
    sampleVi:
      "Tôi đang bị chặn vì endpoint hóa đơn, nó chưa được deploy lên staging. Chiều qua tôi đã nhắn nhóm backend trên Slack nhưng chưa nghe phản hồi. Trong lúc đó, tôi sẽ tiếp tục làm màn hình với dữ liệu giả.",
    keyPoints: [
      { id: "blocker", vi: "Bị chặn vì endpoint hóa đơn chưa lên staging" },
      { id: "pinged", vi: "Đã nhắn backend trên Slack từ chiều qua, chưa có phản hồi" },
      { id: "workaround", vi: "Trong lúc chờ sẽ dùng mock data làm tiếp" },
    ],
    retryPromptVi:
      "Nói lại, lần này bạn bị chặn vì chưa có quyền truy cập vào database staging, bạn đã mở ticket IT-482 và sẽ viết unit test trong lúc chờ.",
  },
  {
    id: "l3-standup-3-migration-delay-to-pm",
    level: 3,
    topic: "standup",
    order: 3,
    titleVi: "Báo PM database migration sẽ trễ một ngày",
    contextVi:
      "Task chạy database migration cho bảng giao dịch dự kiến xong hôm nay. Nhưng bảng có khoảng 40 triệu dòng nên migration chậm hơn bạn nghĩ. Bạn cần báo PM: task sẽ trễ một ngày, nguyên nhân, và bạn sẽ chạy nó ngoài giờ cao điểm tối nay.",
    taskVi:
      "Nói 3 câu bằng tiếng Anh với PM: task sẽ trễ bao lâu, vì sao trễ, và bạn sẽ xử lý thế nào.",
    phrases: [
      { en: "It's going to take one more day.", vi: "Sẽ cần thêm một ngày nữa." },
      { en: "The reason is that …", vi: "Lý do là …" },
      { en: "off-peak hours", vi: "ngoài giờ cao điểm" },
    ],
    sampleEn:
      "The migration is going to take one more day. The reason is that the transactions table has about 40 million rows, so it is slower than I expected. I'll run it during off-peak hours tonight and update you tomorrow morning.",
    sampleVi:
      "Migration sẽ cần thêm một ngày. Lý do là bảng giao dịch có khoảng 40 triệu dòng nên chậm hơn tôi dự kiến. Tôi sẽ chạy nó ngoài giờ cao điểm tối nay và cập nhật cho bạn vào sáng mai.",
    keyPoints: [
      { id: "delay-one-day", vi: "Task trễ thêm một ngày" },
      { id: "reason-large-table", vi: "Bảng giao dịch có khoảng 40 triệu dòng nên migration chậm" },
      { id: "plan-off-peak", vi: "Sẽ chạy ngoài giờ cao điểm tối nay" },
      { id: "update-tomorrow", vi: "Sẽ cập nhật cho PM vào sáng mai" },
    ],
    retryPromptVi:
      "Nói lại với tech lead (không phải PM): task đổi schema bị trễ hai ngày vì cần sửa 12 truy vấn cũ; bạn sẽ gửi danh sách truy vấn đó trước 3 giờ chiều.",
  },
  {
    id: "l3-standup-4-ask-designer-error-state",
    level: 3,
    topic: "standup",
    order: 4,
    titleVi: "Nhờ designer chốt giao diện trạng thái lỗi",
    contextVi:
      "Trong stand-up, bạn đang làm màn hình thanh toán nhưng chưa có thiết kế cho trạng thái lỗi khi thẻ bị từ chối. Bạn cần nhờ designer gửi thiết kế đó trước thứ Năm, nếu không bạn sẽ phải tự đoán và có thể làm lại.",
    taskVi:
      "Nói 2–3 câu bằng tiếng Anh với designer: bạn cần gì, vì sao cần, và cần trước khi nào.",
    phrases: [
      { en: "Could you send me …?", vi: "Bạn gửi giúp tôi … được không?" },
      { en: "Otherwise, I'll have to …", vi: "Nếu không, tôi sẽ phải …" },
      { en: "by Thursday", vi: "trước thứ Năm" },
    ],
    sampleEn:
      "Could you send me the design for the declined-card error state? I need it by Thursday. Otherwise, I'll have to guess the layout and I might need to redo it later.",
    sampleVi:
      "Bạn gửi giúp tôi thiết kế trạng thái lỗi khi thẻ bị từ chối được không? Tôi cần nó trước thứ Năm. Nếu không, tôi sẽ phải đoán bố cục và có thể phải làm lại sau.",
    keyPoints: [
      { id: "request-design", vi: "Nhờ gửi thiết kế trạng thái lỗi thẻ bị từ chối" },
      { id: "deadline-thursday", vi: "Cần trước thứ Năm" },
      { id: "consequence", vi: "Nếu không có, bạn phải đoán và có thể làm lại" },
    ],
    retryPromptVi:
      "Nói lại với tech lead: bạn cần ông ấy review thiết kế database cho tính năng đặt lịch trước 5 giờ chiều mai, nếu không bạn không thể bắt đầu viết migration.",
  },
  {
    id: "l3-standup-5-push-ticket-status-friday",
    level: 3,
    topic: "standup",
    order: 5,
    titleVi: "Cập nhật ticket push notification iOS còn dở dang",
    contextVi:
      "Ticket BK-212 (push notification trên iOS) dự kiến xong hôm nay nhưng mới được khoảng 70%. Phần gửi thông báo đã chạy, còn phần mở đúng màn hình khi người dùng bấm vào thông báo và phần test trên máy thật. Bạn ước tính xong vào thứ Tư tuần sau. Bạn đang báo cho cả nhóm trong stand-up.",
    taskVi:
      "Tự nói 3–4 câu bằng tiếng Anh: tình trạng ticket, phần đã xong, phần còn lại và thời điểm dự kiến hoàn thành.",
    phrases: [
      { en: "is about 70% done", vi: "xong khoảng 70%" },
      { en: "What's left is …", vi: "Phần còn lại là …" },
      { en: "I expect to finish by …", vi: "Tôi dự kiến xong trước …" },
    ],
    sampleEn:
      "Ticket BK-212 is about 70% done. Sending the notification already works. What's left is opening the right screen when the user taps it, and testing on a real iPhone. I expect to finish by next Wednesday.",
    sampleVi:
      "Ticket BK-212 xong khoảng 70%. Phần gửi thông báo đã chạy được. Phần còn lại là mở đúng màn hình khi người dùng bấm vào và test trên iPhone thật. Tôi dự kiến xong trước thứ Tư tuần sau.",
    keyPoints: [
      { id: "status-70", vi: "Ticket BK-212 xong khoảng 70%" },
      { id: "done-part", vi: "Phần gửi thông báo đã chạy" },
      { id: "remaining", vi: "Còn lại: mở đúng màn hình khi bấm và test trên máy thật" },
      { id: "eta-wednesday", vi: "Dự kiến xong trước thứ Tư tuần sau" },
    ],
    retryPromptVi:
      "Nói lại cho một ticket khác: BK-305 (đăng nhập bằng Google trên Android) xong 50%, phần đăng nhập đã chạy, còn xử lý trường hợp huỷ giữa chừng và viết test, dự kiến xong thứ Sáu này.",
  },
  {
    id: "l3-standup-6-queue-worker-retry-update",
    level: 3,
    topic: "standup",
    order: 6,
    titleVi: "Báo cáo xử lý job nền bị kẹt trong hàng đợi",
    contextVi:
      "Bạn là kỹ sư backend dùng Python. Hôm qua bạn phát hiện worker xử lý hàng đợi gửi email bị kẹt vì mỗi job lỗi lại retry vô hạn. Bạn đã thêm giới hạn 5 lần retry và đẩy job lỗi sang dead-letter queue. Hôm nay bạn sẽ theo dõi dashboard để chắc chắn hàng đợi đã sạch, nhưng bạn còn thiếu quyền xem log production nên cần nhờ DevOps.",
    taskVi:
      "Nói 3–4 câu bằng tiếng Anh trong stand-up: bạn đã sửa gì và vì sao, hôm nay làm gì, và bạn cần ai giúp việc gì.",
    phrases: [
      { en: "was stuck because …", vi: "bị kẹt vì …" },
      { en: "dead-letter queue", vi: "hàng đợi chứa job lỗi" },
      { en: "I need access to …", vi: "Tôi cần quyền truy cập vào …" },
    ],
    sampleEn:
      "Yesterday I fixed the email worker, which was stuck because failed jobs retried forever. Now each job retries five times and then goes to a dead-letter queue. Today I'll watch the dashboard to make sure the queue is clean. I also need access to the production logs, so I'll ask DevOps.",
    sampleVi:
      "Hôm qua tôi đã sửa worker gửi email, nó bị kẹt vì job lỗi retry mãi. Giờ mỗi job retry năm lần rồi chuyển sang dead-letter queue. Hôm nay tôi sẽ theo dõi dashboard để chắc hàng đợi đã sạch. Tôi cũng cần quyền xem log production nên sẽ nhờ DevOps.",
    keyPoints: [
      { id: "cause", vi: "Worker bị kẹt vì job lỗi retry vô hạn" },
      { id: "fix", vi: "Giới hạn retry 5 lần rồi chuyển sang dead-letter queue" },
      { id: "today", vi: "Hôm nay theo dõi dashboard để chắc hàng đợi sạch" },
      { id: "need-access", vi: "Cần quyền xem log production, sẽ nhờ DevOps" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: bạn là dev Java, cache Redis trả dữ liệu cũ vì TTL quá dài; bạn đã giảm TTL còn 60 giây, hôm nay đo lại độ trễ, và cần PM xác nhận có chấp nhận tải tăng không.",
  },

  // ───────────── qa ─────────────
  {
    id: "l3-qa-1-android-biometric-login-crash",
    level: 3,
    topic: "qa",
    order: 1,
    titleVi: "Báo lỗi crash khi đăng nhập vân tay trên Android",
    contextVi:
      "Bạn là tester và vừa gặp lỗi: trên Pixel 7 chạy Android 14, bản build 2.4.0, khi bấm 'Đăng nhập bằng vân tay' thì app bị crash ngay. Lỗi xảy ra mọi lần. Đăng nhập bằng mật khẩu thì bình thường. Bạn báo cho dev trong kênh Slack của nhóm.",
    taskVi:
      "Nói 3–4 câu bằng tiếng Anh: lỗi là gì, trên thiết bị và bản build nào, các bước tái hiện, và cái gì vẫn hoạt động bình thường.",
    phrases: [
      { en: "The app crashes when …", vi: "App bị crash khi …" },
      { en: "It happens every time.", vi: "Lần nào cũng xảy ra." },
      { en: "Steps to reproduce", vi: "Các bước tái hiện" },
    ],
    sampleEn:
      "The app crashes when I tap the fingerprint login button on a Pixel 7 with Android 14, build 2.4.0. It happens every time. Logging in with a password works fine, so the problem seems to be only in the biometric flow.",
    sampleVi:
      "App bị crash khi tôi bấm nút đăng nhập bằng vân tay trên Pixel 7 chạy Android 14, bản build 2.4.0. Lần nào cũng xảy ra. Đăng nhập bằng mật khẩu vẫn bình thường, nên lỗi dường như chỉ nằm ở luồng sinh trắc học.",
    keyPoints: [
      { id: "symptom", vi: "App crash khi bấm đăng nhập bằng vân tay" },
      { id: "environment", vi: "Xảy ra trên Pixel 7 chạy Android 14, bản build 2.4.0" },
      { id: "frequency", vi: "Lỗi xảy ra mọi lần" },
      { id: "password-ok", vi: "Đăng nhập bằng mật khẩu vẫn bình thường" },
    ],
    retryPromptVi:
      "Nói lại cho lỗi khác trên iPhone 13, iOS 17.2, build 2.4.0: khi bấm 'Đăng nhập bằng Face ID' màn hình trắng xoá, xảy ra khoảng 3 trên 5 lần, đăng nhập bằng mật khẩu vẫn bình thường.",
  },
  {
    id: "l3-qa-2-safari-checkout-button-unresponsive",
    level: 3,
    topic: "qa",
    order: 2,
    titleVi: "Tái hiện lỗi nút thanh toán không bấm được trên Safari",
    contextVi:
      "Một khách hàng nội bộ báo nút 'Place order' ở trang thanh toán không phản hồi. Bạn đã tự thử: lỗi chỉ xảy ra trên Safari 17 (macOS), còn Chrome thì bình thường. Console của trình duyệt có lỗi đỏ 'TypeError: undefined is not a function'. Bạn gửi thông tin cho đồng nghiệp frontend.",
    taskVi:
      "Nói 3–4 câu bằng tiếng Anh: hiện tượng, trình duyệt bị ảnh hưởng và không bị ảnh hưởng, và thông tin bạn thấy trong console.",
    phrases: [
      { en: "I can reproduce it on …", vi: "Tôi tái hiện được trên …" },
      { en: "It doesn't happen on …", vi: "Nó không xảy ra trên …" },
      { en: "There's an error in the console.", vi: "Có lỗi trong console." },
    ],
    sampleEn:
      "The Place order button doesn't respond on the checkout page. I can reproduce it on Safari 17, but it doesn't happen on Chrome. There's a TypeError in the console that says undefined is not a function. Could you take a look?",
    sampleVi:
      "Nút Place order ở trang thanh toán không phản hồi. Tôi tái hiện được trên Safari 17 nhưng không xảy ra trên Chrome. Có một TypeError trong console báo undefined is not a function. Bạn xem giúp được không?",
    keyPoints: [
      { id: "symptom", vi: "Nút Place order không phản hồi ở trang thanh toán" },
      { id: "safari-only", vi: "Tái hiện được trên Safari 17, không xảy ra trên Chrome" },
      { id: "console-error", vi: "Console có TypeError: undefined is not a function" },
      { id: "ask-look", vi: "Nhờ đồng nghiệp xem giúp" },
    ],
    retryPromptVi:
      "Nói lại cho lỗi khác: trang hồ sơ không cuộn được trên Chrome trên Android 13, không xảy ra trên Safari iPhone; console không có lỗi nhưng bạn nghi do CSS overflow. Gửi cho designer.",
  },
  {
    id: "l3-qa-3-cannot-reproduce-on-staging",
    level: 3,
    topic: "qa",
    order: 3,
    titleVi: "Báo với QA rằng chưa tái hiện được lỗi trên staging",
    contextVi:
      "QA báo ticket BUG-731: ảnh đại diện không tải lên được. Bạn là dev đã thử trên staging, với file 2 MB và 8 MB, đều thành công. Bạn cũng xem log server và không thấy lỗi nào. Bạn cần thêm thông tin: định dạng file và tài khoản QA đã dùng.",
    taskVi:
      "Nói 3–4 câu bằng tiếng Anh: bạn đã thử gì, kết quả ra sao, và bạn cần QA cung cấp thêm gì.",
    phrases: [
      { en: "I couldn't reproduce it.", vi: "Tôi không tái hiện được." },
      { en: "I checked the server logs.", vi: "Tôi đã kiểm tra log server." },
      { en: "Could you share …?", vi: "Bạn chia sẻ giúp … được không?" },
    ],
    sampleEn:
      "I couldn't reproduce BUG-731 on staging. I tried uploading a 2 MB and an 8 MB file, and both worked, and I checked the server logs and found no errors. Could you share the file format and the account you used?",
    sampleVi:
      "Tôi không tái hiện được BUG-731 trên staging. Tôi đã thử tải lên file 2 MB và 8 MB, cả hai đều được, và đã kiểm tra log server nhưng không thấy lỗi. Bạn chia sẻ giúp định dạng file và tài khoản bạn đã dùng được không?",
    keyPoints: [
      { id: "not-reproduced", vi: "Không tái hiện được BUG-731 trên staging" },
      { id: "tried-files", vi: "Đã thử tải file 2 MB và 8 MB, đều thành công" },
      { id: "checked-logs", vi: "Đã kiểm tra log server, không thấy lỗi" },
      { id: "ask-info", vi: "Hỏi định dạng file và tài khoản QA đã dùng" },
    ],
    retryPromptVi:
      "Nói lại cho ticket BUG-802: email đặt lại mật khẩu không đến. Bạn đã thử với Gmail và Outlook đều nhận được, log queue không có lỗi; hãy hỏi QA địa chỉ email và giờ gửi cụ thể.",
  },
  {
    id: "l3-qa-4-confirm-dark-mode-fix-build",
    level: 3,
    topic: "qa",
    order: 4,
    titleVi: "Báo QA bản sửa lỗi chữ khó đọc ở dark mode đã sẵn sàng",
    contextVi:
      "Lỗi chữ xám trên nền tối khó đọc ở dark mode (ticket UI-118) đã được bạn sửa. Bản sửa nằm trong build 2.4.1 trên staging. Bạn đã tự kiểm tra trên iPhone 15 và Pixel 8, nhưng chưa thử máy nhỏ. Bạn nhờ QA test lại, nhất là màn hình cài đặt và màn hình thanh toán.",
    taskVi:
      "Nói 3–4 câu bằng tiếng Anh với QA: đã sửa gì và ở build nào, bạn đã tự kiểm tra gì, và nhờ QA test lại phần nào.",
    phrases: [
      { en: "The fix is in build …", vi: "Bản sửa nằm trong build …" },
      { en: "I've already tested it on …", vi: "Tôi đã tự test trên …" },
      { en: "Could you retest …?", vi: "Bạn test lại … giúp được không?" },
    ],
    sampleEn:
      "The fix for UI-118 is in build 2.4.1 on staging. I've already tested it on an iPhone 15 and a Pixel 8, and the text is readable now. I haven't tried a small screen yet. Could you retest the settings and payment screens in dark mode?",
    sampleVi:
      "Bản sửa cho UI-118 nằm trong build 2.4.1 trên staging. Tôi đã tự test trên iPhone 15 và Pixel 8, chữ giờ đọc được rồi. Tôi chưa thử màn hình nhỏ. Bạn test lại giúp màn hình cài đặt và thanh toán ở dark mode được không?",
    keyPoints: [
      { id: "fix-build", vi: "Bản sửa UI-118 nằm trong build 2.4.1 trên staging" },
      { id: "self-tested", vi: "Đã tự test trên iPhone 15 và Pixel 8, chữ đọc được" },
      { id: "not-tested", vi: "Chưa thử trên màn hình nhỏ" },
      { id: "retest-request", vi: "Nhờ QA test lại màn hình cài đặt và thanh toán ở dark mode" },
    ],
    retryPromptVi:
      "Nói lại cho lỗi khác: lỗi ảnh bị méo trên iPad (ticket UI-131) đã sửa trong build 3.0.2; bạn đã thử iPad Air và iPad mini, và nhờ QA test lại ở chế độ xoay ngang.",
  },
  {
    id: "l3-qa-5-explain-429-not-a-bug",
    level: 3,
    topic: "qa",
    order: 5,
    titleVi: "Giải thích với QA rằng lỗi 429 là hành vi có chủ đích",
    contextVi:
      "QA báo bug: khi bấm 'Tìm kiếm' liên tục khoảng 100 lần thì app hiện lỗi. Thực ra API trả về 429 Too Many Requests vì giới hạn là 100 yêu cầu mỗi phút, đây là thiết kế có chủ đích. Tuy nhiên thông báo lỗi trên giao diện chưa thân thiện, nên bạn sẽ tạo ticket riêng để cải thiện.",
    taskVi:
      "Tự nói 3–4 câu bằng tiếng Anh với QA: giải thích đây không phải bug và vì sao, nhưng ghi nhận điểm cần cải thiện và bạn sẽ làm gì.",
    phrases: [
      { en: "This is expected behavior.", vi: "Đây là hành vi đúng như thiết kế." },
      { en: "rate limit", vi: "giới hạn tần suất gọi" },
      { en: "You're right that …", vi: "Bạn nói đúng rằng …" },
    ],
    sampleEn:
      "This is expected behavior. The API has a rate limit of 100 requests per minute, so it returns a 429 error after that. You're right that the error message isn't friendly. I'll create a separate ticket to improve it.",
    sampleVi:
      "Đây là hành vi đúng như thiết kế. API có giới hạn 100 yêu cầu mỗi phút nên sẽ trả lỗi 429 sau đó. Bạn nói đúng là thông báo lỗi chưa thân thiện. Tôi sẽ tạo một ticket riêng để cải thiện nó.",
    keyPoints: [
      { id: "expected", vi: "Đây là hành vi đúng như thiết kế, không phải bug" },
      { id: "rate-limit", vi: "Giới hạn 100 yêu cầu mỗi phút, vượt thì trả 429" },
      { id: "acknowledge", vi: "Công nhận thông báo lỗi chưa thân thiện" },
      { id: "new-ticket", vi: "Sẽ tạo ticket riêng để cải thiện" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: QA báo phiên đăng nhập bị thoát sau 30 phút; thực ra token hết hạn sau 30 phút theo chính sách bảo mật, nhưng bạn đồng ý sẽ hiển thị lời nhắc trước khi hết hạn và nói điều đó với PM.",
  },
  {
    id: "l3-qa-6-duplicate-order-emails-webhook",
    level: 3,
    topic: "qa",
    order: 6,
    titleVi: "Giải thích lỗi email đơn hàng bị gửi trùng do webhook",
    contextVi:
      "QA báo một số khách nhận hai email xác nhận đơn hàng. Bạn là dev backend (Java). Bạn đã xem log: cổng thanh toán gửi webhook hai lần vì lần đầu service của bạn phản hồi chậm quá 10 giây (timeout), và service chưa có idempotency key nên xử lý cả hai. Bạn sẽ thêm idempotency key và sửa trước thứ Sáu.",
    taskVi:
      "Nói 3–4 câu bằng tiếng Anh với QA: nguyên nhân bạn tìm ra từ log, vì sao nó dẫn đến email trùng, và kế hoạch sửa kèm thời hạn.",
    phrases: [
      { en: "According to the logs, …", vi: "Theo log thì …" },
      { en: "idempotency key", vi: "khóa đảm bảo xử lý một lần" },
      { en: "I'll fix it by …", vi: "Tôi sẽ sửa xong trước …" },
    ],
    sampleEn:
      "According to the logs, the payment gateway sent the webhook twice because our service took more than 10 seconds to respond. We don't have an idempotency key yet, so we processed both and sent two emails. I'll add the key and fix it by Friday.",
    sampleVi:
      "Theo log thì cổng thanh toán gửi webhook hai lần vì service của chúng ta phản hồi mất hơn 10 giây. Chúng ta chưa có idempotency key nên xử lý cả hai và gửi hai email. Tôi sẽ thêm key và sửa xong trước thứ Sáu.",
    keyPoints: [
      { id: "cause-webhook-twice", vi: "Cổng thanh toán gửi webhook hai lần vì service phản hồi quá 10 giây" },
      { id: "no-idempotency", vi: "Chưa có idempotency key nên xử lý cả hai lần" },
      { id: "result-two-emails", vi: "Dẫn đến hai email xác nhận" },
      { id: "fix-friday", vi: "Sẽ thêm key và sửa trước thứ Sáu" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác với PM: khách bị trừ tiền hai lần vì người dùng bấm nút thanh toán hai lần trên mạng chậm; bạn đã kiểm tra log và sẽ vô hiệu hóa nút sau lần bấm đầu, xong hôm nay.",
  },

  // ───────────── review ─────────────
  {
    id: "l3-review-1-describe-cart-discount-pr",
    level: 3,
    topic: "review",
    order: 1,
    titleVi: "Mô tả pull request tính giảm giá giỏ hàng",
    contextVi:
      "Bạn vừa mở pull request thêm mã giảm giá vào giỏ hàng. Thay đổi: thêm hàm applyDiscount và sửa cách tính tổng tiền. Bạn đã viết 6 unit test và thử thủ công trên staging. Bạn muốn reviewer chú ý nhất vào cách làm tròn số tiền.",
    taskVi:
      "Nói 3 câu bằng tiếng Anh với reviewer: PR thay đổi gì, bạn đã test thế nào, và bạn muốn họ chú ý phần nào.",
    phrases: [
      { en: "This PR adds …", vi: "PR này thêm …" },
      { en: "I tested it by …", vi: "Tôi đã test bằng cách …" },
      { en: "Please pay attention to …", vi: "Nhờ bạn chú ý đến …" },
    ],
    sampleEn:
      "This PR adds discount codes to the cart. I tested it by writing six unit tests and trying it manually on staging. Please pay attention to how I round the total amount.",
    sampleVi:
      "PR này thêm mã giảm giá vào giỏ hàng. Tôi đã test bằng cách viết sáu unit test và thử thủ công trên staging. Nhờ bạn chú ý cách tôi làm tròn tổng số tiền.",
    keyPoints: [
      { id: "what-changed", vi: "PR thêm mã giảm giá vào giỏ hàng" },
      { id: "how-tested", vi: "Đã viết 6 unit test và thử thủ công trên staging" },
      { id: "focus-rounding", vi: "Nhờ reviewer chú ý cách làm tròn tổng tiền" },
    ],
    retryPromptVi:
      "Nói lại cho PR khác: PR thêm cache Redis cho danh sách sản phẩm; bạn đã đo thời gian phản hồi giảm từ 800 ms xuống 120 ms và muốn reviewer chú ý chính sách hết hạn cache.",
  },
  {
    id: "l3-review-2-suggest-rename-and-test",
    level: 3,
    topic: "review",
    order: 2,
    titleVi: "Góp ý lịch sự về tên hàm và test còn thiếu",
    contextVi:
      "Bạn đang review PR của đồng nghiệp. Logic ổn, nhưng hàm tên 'handle' quá chung chung, bạn gợi ý đổi thành 'handlePaymentRetry'. Ngoài ra chưa có test cho trường hợp thẻ hết hạn. Bạn muốn góp ý nhẹ nhàng, không làm họ phật lòng.",
    taskVi:
      "Viết lời nhận xét 3 câu bằng tiếng Anh: khen điểm tốt, gợi ý đổi tên hàm, và đề nghị thêm test cho trường hợp thẻ hết hạn.",
    phrases: [
      { en: "Nice work on …", vi: "Làm tốt phần …" },
      { en: "What do you think about …?", vi: "Bạn thấy … thế nào?" },
      { en: "It would be great to add …", vi: "Sẽ rất tốt nếu thêm …" },
    ],
    sampleEn:
      "Nice work on the retry logic, it looks clean. What do you think about renaming handle to handlePaymentRetry? It would be great to add a test for the expired card case too.",
    sampleVi:
      "Làm tốt phần logic retry, nhìn rất gọn. Bạn thấy đổi tên handle thành handlePaymentRetry thế nào? Sẽ rất tốt nếu thêm cả test cho trường hợp thẻ hết hạn.",
    keyPoints: [
      { id: "praise", vi: "Khen logic retry gọn gàng" },
      { id: "suggest-rename", vi: "Gợi ý đổi tên handle thành handlePaymentRetry" },
      { id: "add-test", vi: "Đề nghị thêm test cho trường hợp thẻ hết hạn" },
      { id: "polite-tone", vi: "Dùng giọng gợi ý, lịch sự" },
    ],
    retryPromptVi:
      "Nói lại cho PR khác của một đồng nghiệp junior: khen cách chia component, gợi ý đưa số 3600 thành hằng số có tên, và đề nghị thêm test cho trường hợp danh sách rỗng.",
  },
  {
    id: "l3-review-3-reply-to-review-comments",
    level: 3,
    topic: "review",
    order: 3,
    titleVi: "Phản hồi comment review: nhận hai ý, giữ lại một ý",
    contextVi:
      "Reviewer để lại 3 comment trên PR của bạn. Bạn đồng ý với 2 comment: đổi tên biến và thêm kiểm tra null. Comment thứ ba yêu cầu tách hàm lớn thành ba hàm, nhưng bạn muốn giữ nguyên vì hàm này chỉ dùng một chỗ và tách ra sẽ khó đọc hơn; bạn đề nghị nói chuyện thêm nếu họ vẫn muốn tách.",
    taskVi:
      "Nói 3–4 câu bằng tiếng Anh: cảm ơn và nhận hai comment, giải thích lịch sự vì sao bạn giữ nguyên ý thứ ba, và đề nghị bước tiếp theo.",
    phrases: [
      { en: "Thanks for the review.", vi: "Cảm ơn bạn đã review." },
      { en: "I'd prefer to keep … because …", vi: "Tôi muốn giữ … vì …" },
      { en: "Happy to discuss it.", vi: "Sẵn lòng trao đổi thêm." },
    ],
    sampleEn:
      "Thanks for the review. I've fixed the variable name and added the null check. For the third comment, I'd prefer to keep the function as it is, because it's only used in one place and splitting it would make it harder to read. Happy to discuss it if you disagree.",
    sampleVi:
      "Cảm ơn bạn đã review. Tôi đã sửa tên biến và thêm kiểm tra null. Với comment thứ ba, tôi muốn giữ nguyên hàm này vì nó chỉ dùng ở một chỗ và tách ra sẽ khó đọc hơn. Sẵn lòng trao đổi thêm nếu bạn không đồng ý.",
    keyPoints: [
      { id: "thanks", vi: "Cảm ơn reviewer" },
      { id: "accepted-two", vi: "Đã đổi tên biến và thêm kiểm tra null" },
      { id: "keep-function", vi: "Giữ nguyên hàm lớn, vì chỉ dùng một chỗ và tách ra khó đọc hơn" },
      { id: "offer-discuss", vi: "Đề nghị trao đổi thêm nếu reviewer không đồng ý" },
    ],
    retryPromptVi:
      "Nói lại với tech lead: bạn nhận 2 comment (thêm log, sửa typo), nhưng muốn giữ nguyên comment yêu cầu thêm thư viện mới vì sẽ làm app nặng thêm 300 KB; đề nghị họp 10 phút.",
  },
  {
    id: "l3-review-4-urgent-hotfix-review-request",
    level: 3,
    topic: "review",
    order: 4,
    titleVi: "Xin review gấp cho PR hotfix 10 dòng",
    contextVi:
      "Production đang lỗi: nút 'Pay now' bị ẩn với người dùng ở một số quốc gia do điều kiện sai. Bạn đã sửa trong PR #482 chỉ 10 dòng và có thêm một test. Bạn cần tech lead review trong 30 phút để kịp hotfix trước giờ cao điểm lúc 6 giờ tối.",
    taskVi:
      "Nhắn tech lead 3 câu bằng tiếng Anh: PR sửa gì, nhỏ cỡ nào, và bạn cần review trước khi nào, vì sao.",
    phrases: [
      { en: "Could you review … as soon as possible?", vi: "Bạn review … sớm nhất có thể được không?" },
      { en: "It's a small change.", vi: "Đây là thay đổi nhỏ." },
      { en: "before the peak hours", vi: "trước giờ cao điểm" },
    ],
    sampleEn:
      "Could you review PR #482 as soon as possible? It's a small change, only ten lines, and it fixes the hidden Pay now button in production. I'd like to ship the hotfix before the peak hours at 6 PM.",
    sampleVi:
      "Bạn review PR #482 sớm nhất có thể được không? Đây là thay đổi nhỏ, chỉ mười dòng, và nó sửa nút Pay now bị ẩn trên production. Tôi muốn ship hotfix trước giờ cao điểm lúc 6 giờ tối.",
    keyPoints: [
      { id: "request-review", vi: "Nhờ review PR #482 sớm nhất có thể" },
      { id: "small-change", vi: "Thay đổi nhỏ, 10 dòng" },
      { id: "fixes-button", vi: "Sửa lỗi nút Pay now bị ẩn trên production" },
      { id: "deadline", vi: "Muốn ship hotfix trước giờ cao điểm 6 giờ tối" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: PR #517 sửa crash khi mở app trên Android 12, 15 dòng, cần review trong 1 tiếng để kịp gửi bản lên Play Console trước 5 giờ chiều.",
  },
  {
    id: "l3-review-5-ask-to-split-large-pr",
    level: 3,
    topic: "review",
    order: 5,
    titleVi: "Đề nghị đồng nghiệp tách pull request quá lớn",
    contextVi:
      "Đồng nghiệp gửi PR 1.200 dòng thay đổi gồm cả đổi tên file hàng loạt và một tính năng mới. Bạn thấy rất khó review kỹ. Bạn muốn đề nghị họ tách thành hai PR: một PR chỉ đổi tên file, một PR cho tính năng mới. Bạn hứa sẽ review PR đổi tên ngay trong hôm nay.",
    taskVi:
      "Tự nói 3–4 câu bằng tiếng Anh: nêu vấn đề một cách lịch sự, đề xuất cách tách, và cam kết của bạn.",
    phrases: [
      { en: "It's hard for me to review …", vi: "Tôi khó review … một cách kỹ lưỡng." },
      { en: "Could we split this into …?", vi: "Mình tách cái này thành … được không?" },
      { en: "I'll review … today.", vi: "Tôi sẽ review … trong hôm nay." },
    ],
    sampleEn:
      "Thanks for the PR. It's hard for me to review 1,200 lines carefully in one go. Could we split this into two PRs, one for the file renames and one for the new feature? I'll review the rename PR today.",
    sampleVi:
      "Cảm ơn bạn về PR này. Tôi khó review kỹ 1.200 dòng trong một lần. Mình tách thành hai PR được không, một cho việc đổi tên file và một cho tính năng mới? Tôi sẽ review PR đổi tên trong hôm nay.",
    keyPoints: [
      { id: "problem-size", vi: "PR 1.200 dòng, khó review kỹ" },
      { id: "propose-split", vi: "Đề xuất tách thành PR đổi tên file và PR tính năng mới" },
      { id: "commitment", vi: "Cam kết review PR đổi tên trong hôm nay" },
      { id: "polite", vi: "Giọng lịch sự, có cảm ơn" },
    ],
    retryPromptVi:
      "Nói lại cho PR khác: 900 dòng gồm cả database migration và thay đổi giao diện; đề nghị tách hai PR, và bạn hứa review migration trước 2 giờ chiều mai.",
  },
  {
    id: "l3-review-6-reply-to-designer-spacing-feedback",
    level: 3,
    topic: "review",
    order: 6,
    titleVi: "Trả lời designer góp ý khoảng cách trong PR giao diện",
    contextVi:
      "Designer xem PR giao diện thẻ sản phẩm trên preview và comment: khoảng cách giữa ảnh và tiêu đề trên bản Android là 12px nhưng Figma ghi 16px, và góc bo nên là 8px. Bạn đồng ý sửa khoảng cách thành 16px. Góc bo thì đang dùng design token 'radius-md' (6px) của cả hệ thống nên bạn muốn giữ, và nhờ họ xác nhận với nhóm design system. Bạn sẽ đẩy bản sửa trong một giờ.",
    taskVi:
      "Trả lời designer bằng 3–4 câu tiếng Anh: nhận sửa phần nào, giữ phần nào và vì sao, và khi nào có bản mới.",
    phrases: [
      { en: "Good catch.", vi: "Bạn phát hiện tốt đấy." },
      { en: "design token", vi: "design token (giá trị thiết kế dùng chung)" },
      { en: "I'll push the fix within an hour.", vi: "Tôi sẽ đẩy bản sửa trong vòng một giờ." },
    ],
    sampleEn:
      "Good catch, I'll change the spacing to 16px on Android. For the corner radius, I'm using the radius-md design token, which is 6px across the whole app, so I'd prefer to keep it. Could you confirm with the design system team? I'll push the fix within an hour.",
    sampleVi:
      "Bạn phát hiện tốt đấy, tôi sẽ đổi khoảng cách thành 16px trên Android. Về góc bo, tôi đang dùng design token radius-md là 6px cho cả app nên tôi muốn giữ. Bạn xác nhận với nhóm design system giúp được không? Tôi sẽ đẩy bản sửa trong vòng một giờ.",
    keyPoints: [
      { id: "accept-spacing", vi: "Đồng ý sửa khoảng cách thành 16px trên Android" },
      { id: "keep-radius", vi: "Giữ góc bo vì đang dùng token radius-md 6px toàn app" },
      { id: "ask-confirm", vi: "Nhờ designer xác nhận với nhóm design system" },
      { id: "timeline", vi: "Sẽ đẩy bản sửa trong một giờ" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: designer muốn nút cao 48px thay vì 44px trên iOS; bạn đồng ý sửa, nhưng muốn giữ font 14px theo token của hệ thống; bản sửa sẽ xong trước cuối ngày.",
  },

  // ───────────── api ─────────────
  {
    id: "l3-api-1-search-endpoint-429-backoff",
    level: 3,
    topic: "api",
    order: 1,
    titleVi: "Báo backend endpoint tìm kiếm trả lỗi 429",
    contextVi:
      "Trang tìm kiếm của bạn gọi endpoint /search mỗi khi người dùng gõ một chữ, và thỉnh thoảng nhận lỗi 429 Too Many Requests. Bạn đã kiểm tra: mỗi lần gõ phát sinh một request. Bạn sẽ thêm debounce 300 ms phía frontend và hỏi backend giới hạn hiện tại là bao nhiêu.",
    taskVi:
      "Nói 3 câu bằng tiếng Anh với đồng nghiệp backend: bạn nhận lỗi gì ở đâu, bạn đã kiểm tra thấy gì và sẽ làm gì, và bạn hỏi họ điều gì.",
    phrases: [
      { en: "We're getting a 429 from …", vi: "Chúng tôi nhận lỗi 429 từ …" },
      { en: "I'll add a debounce.", vi: "Tôi sẽ thêm debounce." },
      { en: "What's the current rate limit?", vi: "Giới hạn hiện tại là bao nhiêu?" },
    ],
    sampleEn:
      "We're getting a 429 from the search endpoint. I checked, and the page sends one request for every keystroke, so I'll add a 300 millisecond debounce. What's the current rate limit for this endpoint?",
    sampleVi:
      "Chúng tôi nhận lỗi 429 từ endpoint tìm kiếm. Tôi đã kiểm tra và thấy trang gửi một request cho mỗi lần gõ phím, nên tôi sẽ thêm debounce 300 mili giây. Giới hạn hiện tại của endpoint này là bao nhiêu?",
    keyPoints: [
      { id: "error-429", vi: "Nhận lỗi 429 từ endpoint tìm kiếm" },
      { id: "found-cause", vi: "Mỗi lần gõ phím sinh một request" },
      { id: "add-debounce", vi: "Sẽ thêm debounce 300 ms" },
      { id: "ask-limit", vi: "Hỏi giới hạn rate limit hiện tại" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: app iOS nhận 429 từ endpoint /notifications vì polling mỗi 2 giây; bạn sẽ đổi thành 15 giây và hỏi backend có hỗ trợ push hoặc WebSocket không.",
  },
  {
    id: "l3-api-2-ask-cursor-vs-offset-pagination",
    level: 3,
    topic: "api",
    order: 2,
    titleVi: "Hỏi backend nên dùng cursor hay offset để phân trang",
    contextVi:
      "Bạn làm màn hình feed bài viết với cuộn vô hạn. Endpoint hiện tại dùng offset, nhưng khi có bài mới được thêm vào, người dùng thấy bài bị lặp. Bạn đề nghị chuyển sang phân trang bằng cursor và hỏi đồng nghiệp backend có làm được không và mất bao lâu.",
    taskVi:
      "Nói 3 câu bằng tiếng Anh: vấn đề bạn gặp với offset, đề xuất của bạn, và câu hỏi cho backend.",
    phrases: [
      { en: "The problem is that …", vi: "Vấn đề là …" },
      { en: "cursor-based pagination", vi: "phân trang theo cursor" },
      { en: "How long would it take?", vi: "Sẽ mất bao lâu?" },
    ],
    sampleEn:
      "The problem is that users see duplicate posts in the feed when new posts are added, because we use offset pagination. I'd suggest switching to cursor-based pagination. Is that possible, and how long would it take?",
    sampleVi:
      "Vấn đề là người dùng thấy bài viết bị lặp trong feed khi có bài mới được thêm, vì chúng ta dùng phân trang theo offset. Tôi đề xuất chuyển sang phân trang theo cursor. Việc đó có làm được không, và sẽ mất bao lâu?",
    keyPoints: [
      { id: "problem-duplicates", vi: "Offset gây bài viết bị lặp khi có bài mới" },
      { id: "suggest-cursor", vi: "Đề xuất chuyển sang cursor-based pagination" },
      { id: "ask-feasibility", vi: "Hỏi có làm được không" },
      { id: "ask-duration", vi: "Hỏi mất bao lâu" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: trang quản trị tải 5.000 dòng một lần nên chậm 8 giây; bạn đề xuất phân trang 50 dòng mỗi trang và hỏi backend có thể thêm tham số page_size trong tuần này không.",
  },
  {
    id: "l3-api-3-announce-deprecate-phone-field",
    level: 3,
    topic: "api",
    order: 3,
    titleVi: "Thông báo ngừng hỗ trợ trường phone trong API người dùng",
    contextVi:
      "Bạn là dev backend. Trong API /users, trường 'phone' sẽ bị ngừng hỗ trợ (deprecate) và thay bằng 'phone_number' có định dạng quốc tế. Trường cũ vẫn hoạt động đến ngày 31 tháng 1. Các nhóm app mobile cần cập nhật trước ngày đó. Bạn thông báo trong kênh Slack chung.",
    taskVi:
      "Viết 3–4 câu thông báo bằng tiếng Anh: thay đổi là gì, thay bằng gì, hạn chót, và những ai cần làm gì.",
    phrases: [
      { en: "will be deprecated", vi: "sẽ bị ngừng hỗ trợ" },
      { en: "will be replaced by …", vi: "sẽ được thay bằng …" },
      { en: "Please update … by …", vi: "Vui lòng cập nhật … trước …" },
    ],
    sampleEn:
      "Heads up: the phone field in the users API will be deprecated. It will be replaced by phone_number, which uses the international format. The old field will keep working until January 31. Please update your mobile apps before that date.",
    sampleVi:
      "Lưu ý: trường phone trong API người dùng sẽ bị ngừng hỗ trợ. Nó sẽ được thay bằng phone_number, dùng định dạng quốc tế. Trường cũ vẫn hoạt động đến ngày 31 tháng 1. Vui lòng cập nhật app mobile trước ngày đó.",
    keyPoints: [
      { id: "deprecation", vi: "Trường phone trong API users sẽ bị ngừng hỗ trợ" },
      { id: "replacement", vi: "Được thay bằng phone_number, định dạng quốc tế" },
      { id: "deadline", vi: "Trường cũ chạy đến 31 tháng 1" },
      { id: "action", vi: "Các nhóm mobile cần cập nhật trước ngày đó" },
    ],
    retryPromptVi:
      "Nói lại cho thay đổi khác: trường 'price' (số nguyên, đơn vị xu) trong API sản phẩm sẽ thay bằng 'price_amount' (số thập phân); trường cũ chạy đến 15 tháng 3; nhóm web và Android cần cập nhật.",
  },
  {
    id: "l3-api-4-cors-error-staging-frontend",
    level: 3,
    topic: "api",
    order: 4,
    titleVi: "Nhờ backend sửa lỗi CORS trên staging",
    contextVi:
      "Frontend của bạn chạy ở staging.shop-app.example gọi API ở api.shop-app.example. Trình duyệt báo lỗi CORS: 'No Access-Control-Allow-Origin header'. Local thì chạy bình thường. Bạn đã thử gọi bằng curl và nhận dữ liệu bình thường, nên API không hỏng. Bạn nhờ backend thêm domain staging vào danh sách origin được phép.",
    taskVi:
      "Tự nói 3–4 câu bằng tiếng Anh với đồng nghiệp backend: lỗi gì xảy ra ở đâu, bạn đã kiểm tra gì, và bạn nhờ họ làm gì.",
    phrases: [
      { en: "I'm getting a CORS error.", vi: "Tôi đang gặp lỗi CORS." },
      { en: "It works with curl.", vi: "Gọi bằng curl thì chạy được." },
      { en: "allowed origins", vi: "danh sách origin được phép" },
    ],
    sampleEn:
      "I'm getting a CORS error when the staging frontend calls the API. It works on my local machine, and it also works with curl, so I think the API itself is fine. Could you add the staging domain to the allowed origins?",
    sampleVi:
      "Tôi đang gặp lỗi CORS khi frontend staging gọi API. Trên máy local thì chạy được, và gọi bằng curl cũng được, nên tôi nghĩ bản thân API không sao. Bạn thêm domain staging vào danh sách origin được phép giúp tôi được không?",
    keyPoints: [
      { id: "cors-error", vi: "Frontend staging gọi API bị lỗi CORS" },
      { id: "local-ok", vi: "Local chạy được" },
      { id: "curl-ok", vi: "Gọi bằng curl được, nên API không hỏng" },
      { id: "request-origin", vi: "Nhờ thêm domain staging vào danh sách origin được phép" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: lỗi CORS ở môi trường production khi gọi API từ domain mới 'app.shop-app.example'; yêu cầu cũng bị chặn ở bước preflight (OPTIONS); cần xong trước buổi demo 4 giờ chiều.",
  },
  {
    id: "l3-api-5-refresh-token-expired-logout",
    level: 3,
    topic: "api",
    order: 5,
    titleVi: "Giải thích lỗi bị đăng xuất vì refresh token hết hạn",
    contextVi:
      "Nhiều người dùng bị đăng xuất bất ngờ. Bạn kiểm tra và thấy: access token hết hạn sau 15 phút, app gọi refresh token nhưng một số yêu cầu refresh chạy đồng thời nên token cũ bị vô hiệu hóa, làm yêu cầu sau thất bại. Bạn sẽ sửa bằng cách chỉ cho một yêu cầu refresh chạy tại một thời điểm và báo tech lead.",
    taskVi:
      "Tự nói 3–4 câu bằng tiếng Anh với tech lead: hiện tượng, nguyên nhân bạn tìm ra, và cách bạn sẽ sửa.",
    phrases: [
      { en: "Some users are getting logged out.", vi: "Một số người dùng bị đăng xuất." },
      { en: "at the same time", vi: "cùng một lúc" },
      { en: "The fix is to …", vi: "Cách sửa là …" },
    ],
    sampleEn:
      "Some users are getting logged out unexpectedly. The access token expires after 15 minutes, and several refresh requests run at the same time, so the old refresh token becomes invalid. The fix is to allow only one refresh request at a time. I'll start on it now.",
    sampleVi:
      "Một số người dùng bị đăng xuất bất ngờ. Access token hết hạn sau 15 phút, và nhiều yêu cầu refresh chạy cùng một lúc nên refresh token cũ bị vô hiệu. Cách sửa là chỉ cho phép một yêu cầu refresh tại một thời điểm. Tôi sẽ bắt đầu làm ngay.",
    keyPoints: [
      { id: "symptom", vi: "Một số người dùng bị đăng xuất bất ngờ" },
      { id: "cause-concurrent", vi: "Nhiều yêu cầu refresh chạy đồng thời làm refresh token cũ bị vô hiệu" },
      { id: "fix-single-refresh", vi: "Chỉ cho phép một yêu cầu refresh tại một thời điểm" },
      { id: "start-now", vi: "Bắt đầu làm ngay" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: người dùng iOS bị đăng xuất sau khi cập nhật app vì token lưu trong Keychain bị xóa; bạn sẽ chuyển token sang nhóm Keychain chung và báo PM rằng bản sửa vào bản 3.1.",
  },
  {
    id: "l3-api-6-shipping-api-timeout-proposal",
    level: 3,
    topic: "api",
    order: 6,
    titleVi: "Đề xuất giảm timeout khi gọi API vận chuyển bên thứ ba",
    contextVi:
      "Bạn là dev Python. Service tính phí ship gọi API của một nhà vận chuyển bên ngoài, timeout đang là 30 giây, nên khi họ chậm thì trang thanh toán treo. Trong tuần này có 3 lần chậm như vậy. Bạn đề xuất giảm timeout xuống 5 giây, thử lại tối đa 2 lần, và nếu vẫn lỗi thì hiện phí ship mặc định. Bạn trình bày với PM và tech lead trong họp.",
    taskVi:
      "Nói 3–4 câu bằng tiếng Anh: vấn đề đang xảy ra, thay đổi bạn đề xuất, và điều gì xảy ra khi vẫn thất bại.",
    phrases: [
      { en: "The checkout page hangs when …", vi: "Trang thanh toán bị treo khi …" },
      { en: "I suggest we …", vi: "Tôi đề xuất chúng ta …" },
      { en: "If it still fails, …", vi: "Nếu vẫn thất bại thì …" },
    ],
    sampleEn:
      "The checkout page hangs when the shipping API is slow, because our timeout is 30 seconds. This happened three times this week. I suggest we reduce the timeout to 5 seconds and retry up to two times. If it still fails, we show a default shipping fee.",
    sampleVi:
      "Trang thanh toán bị treo khi API vận chuyển chậm, vì timeout của chúng ta là 30 giây. Điều này xảy ra ba lần trong tuần này. Tôi đề xuất giảm timeout xuống 5 giây và thử lại tối đa hai lần. Nếu vẫn thất bại, chúng ta hiển thị phí ship mặc định.",
    keyPoints: [
      { id: "problem", vi: "Trang thanh toán treo khi API vận chuyển chậm, timeout 30 giây" },
      { id: "frequency", vi: "Xảy ra ba lần trong tuần này" },
      { id: "proposal", vi: "Giảm timeout xuống 5 giây và retry tối đa hai lần" },
      { id: "fallback", vi: "Nếu vẫn lỗi thì hiện phí ship mặc định" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: app đặt xe gọi API bản đồ bên ngoài, timeout 20 giây khiến màn hình chờ lâu; bạn đề xuất timeout 4 giây, thử lại 1 lần, và nếu lỗi thì cho nhập địa chỉ thủ công.",
  },

  // ───────────── release ─────────────
  {
    id: "l3-release-1-testflight-build-failed",
    level: 3,
    topic: "release",
    order: 1,
    titleVi: "Báo tech lead build TestFlight bị lỗi",
    contextVi:
      "Pipeline CI vừa chạy build iOS 3.2.0 để đưa lên TestFlight và bị lỗi ở bước ký chứng chỉ: 'No signing certificate found'. Bạn đã kiểm tra: chứng chỉ phân phối hết hạn hôm qua. Bạn sẽ tạo chứng chỉ mới và chạy lại build, dự kiến xong trong khoảng một giờ.",
    taskVi:
      "Nói 3 câu bằng tiếng Anh với tech lead: build nào lỗi và lỗi ở đâu, bạn đã kiểm tra thấy gì, và bạn sẽ làm gì tiếp theo.",
    phrases: [
      { en: "The … build failed at …", vi: "Build … bị lỗi ở bước …" },
      { en: "It turns out that …", vi: "Hóa ra là …" },
      { en: "I'll … and rerun the build.", vi: "Tôi sẽ … và chạy lại build." },
    ],
    sampleEn:
      "The iOS 3.2.0 build failed at the code signing step. It turns out that the distribution certificate expired yesterday. I'll create a new certificate and rerun the build, which should take about an hour.",
    sampleVi:
      "Build iOS 3.2.0 bị lỗi ở bước ký mã. Hóa ra chứng chỉ phân phối đã hết hạn hôm qua. Tôi sẽ tạo chứng chỉ mới và chạy lại build, việc này mất khoảng một giờ.",
    keyPoints: [
      { id: "failed-build", vi: "Build iOS 3.2.0 lỗi ở bước ký mã" },
      { id: "cause-cert", vi: "Chứng chỉ phân phối hết hạn hôm qua" },
      { id: "next-step", vi: "Tạo chứng chỉ mới và chạy lại build" },
      { id: "eta", vi: "Mất khoảng một giờ" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: build Android 3.2.0 lỗi ở bước Gradle vì thiếu keystore trong biến môi trường CI; bạn sẽ thêm biến vào CI và chạy lại, mất khoảng 30 phút. Báo cho PM.",
  },
  {
    id: "l3-release-2-release-notes-v3-2",
    level: 3,
    topic: "release",
    order: 2,
    titleVi: "Tóm tắt release notes bản 3.2 cho PM",
    contextVi:
      "Bản 3.2 sắp phát hành. Nội dung chính: người dùng có thể đăng nhập bằng Face ID, trang thanh toán nhanh hơn khoảng 30%, và đã sửa lỗi app bị đóng đột ngột khi xoay màn hình trên Android. Bạn đọc nhanh tóm tắt này cho PM trong cuộc họp.",
    taskVi:
      "Nói 3 câu bằng tiếng Anh, mỗi câu là một thay đổi chính: tính năng mới, cải thiện hiệu năng, và lỗi đã sửa.",
    phrases: [
      { en: "In this release, …", vi: "Trong bản phát hành này, …" },
      { en: "is about 30% faster", vi: "nhanh hơn khoảng 30%" },
      { en: "We also fixed …", vi: "Chúng tôi cũng đã sửa …" },
    ],
    sampleEn:
      "In this release, users can log in with Face ID. The checkout page is about 30% faster. We also fixed a crash on Android that happened when users rotated the screen.",
    sampleVi:
      "Trong bản phát hành này, người dùng có thể đăng nhập bằng Face ID. Trang thanh toán nhanh hơn khoảng 30%. Chúng tôi cũng đã sửa lỗi crash trên Android khi người dùng xoay màn hình.",
    keyPoints: [
      { id: "new-feature", vi: "Tính năng mới: đăng nhập bằng Face ID" },
      { id: "performance", vi: "Trang thanh toán nhanh hơn khoảng 30%" },
      { id: "bug-fix", vi: "Đã sửa crash trên Android khi xoay màn hình" },
    ],
    retryPromptVi:
      "Nói lại cho bản 4.0 gửi cho khách hàng nội bộ (nhóm chăm sóc khách hàng): thêm chế độ tối, tải ảnh nhanh gấp đôi, và sửa lỗi không nhận được thông báo trên iPhone.",
  },
  {
    id: "l3-release-3-crash-rate-after-sdk-update",
    level: 3,
    topic: "release",
    order: 3,
    titleVi: "Báo crash rate tăng sau khi cập nhật SDK và đề xuất rollback",
    contextVi:
      "Sau khi phát hành bản Android 3.1.4 có cập nhật SDK quảng cáo, crash rate tăng từ 0,4% lên 2,1% trong hai giờ, và hầu hết crash đến từ máy Android 11. Bạn đã tắt tính năng bằng feature flag nhưng crash vẫn còn. Bạn đề nghị rollback về bản 3.1.3 và báo PM ngay.",
    taskVi:
      "Nói 3–4 câu bằng tiếng Anh với PM: điều gì đang xảy ra (kèm số liệu), bạn đã thử gì, và bạn đề xuất làm gì.",
    phrases: [
      { en: "The crash rate went up from … to …", vi: "Crash rate tăng từ … lên …" },
      { en: "I turned off the feature flag.", vi: "Tôi đã tắt feature flag." },
      { en: "I recommend a rollback.", vi: "Tôi đề nghị rollback." },
    ],
    sampleEn:
      "After releasing Android 3.1.4, the crash rate went up from 0.4% to 2.1% in two hours, mostly on Android 11 devices. I turned off the feature flag, but the crashes continue. I recommend a rollback to version 3.1.3 right away.",
    sampleVi:
      "Sau khi phát hành Android 3.1.4, crash rate tăng từ 0,4% lên 2,1% trong hai giờ, chủ yếu trên máy Android 11. Tôi đã tắt feature flag nhưng crash vẫn còn. Tôi đề nghị rollback về bản 3.1.3 ngay.",
    keyPoints: [
      { id: "crash-numbers", vi: "Crash rate tăng từ 0,4% lên 2,1% trong hai giờ sau bản 3.1.4" },
      { id: "android-11", vi: "Chủ yếu trên máy Android 11" },
      { id: "flag-off", vi: "Đã tắt feature flag nhưng crash vẫn còn" },
      { id: "rollback", vi: "Đề nghị rollback về bản 3.1.3 ngay" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: sau khi phát hành iOS 5.0 crash rate tăng từ 0,2% lên 1,5%, chủ yếu trên iOS 16; bạn đã thử tắt feature flag nhưng không hết; bạn đề xuất hotfix thay vì rollback vì đã biết nguyên nhân.",
  },
  {
    id: "l3-release-4-hotfix-to-production-announcement",
    level: 3,
    topic: "release",
    order: 4,
    titleVi: "Thông báo đã đưa hotfix lên production",
    contextVi:
      "Bạn vừa deploy hotfix lên production lúc 3 giờ chiều để sửa lỗi người dùng không đặt được lịch hẹn. Hotfix đã qua staging, và bạn đã bật feature flag cho 10% người dùng. Nếu không có vấn đề, bạn sẽ tăng lên 100% vào 5 giờ chiều. Bạn thông báo trong kênh Slack của nhóm.",
    taskVi:
      "Viết 3–4 câu bằng tiếng Anh: hotfix sửa gì, đã triển khai ở đâu và ra sao, và kế hoạch bước tiếp theo kèm giờ.",
    phrases: [
      { en: "We've deployed a hotfix for …", vi: "Chúng tôi đã deploy hotfix cho …" },
      { en: "rolled out to 10% of users", vi: "đã bật cho 10% người dùng" },
      { en: "If everything looks good, …", vi: "Nếu mọi thứ ổn, …" },
    ],
    sampleEn:
      "We've deployed a hotfix to production for the booking bug. It passed staging, and it's rolled out to 10% of users through a feature flag. If everything looks good, I'll increase it to 100% at 5 PM.",
    sampleVi:
      "Chúng tôi đã deploy hotfix lên production cho lỗi đặt lịch. Nó đã qua staging và được bật cho 10% người dùng thông qua feature flag. Nếu mọi thứ ổn, tôi sẽ tăng lên 100% vào lúc 5 giờ chiều.",
    keyPoints: [
      { id: "what-fixed", vi: "Hotfix sửa lỗi đặt lịch hẹn" },
      { id: "tested-staging", vi: "Đã qua staging" },
      { id: "flag-10", vi: "Bật cho 10% người dùng qua feature flag" },
      { id: "next-5pm", vi: "Nếu ổn sẽ tăng lên 100% lúc 5 giờ chiều" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: hotfix sửa lỗi gửi sai email xác nhận, deploy lúc 9 giờ sáng, bật cho 25% người dùng, nếu ổn sẽ tăng lên 100% lúc 11 giờ; thông báo cho nhóm chăm sóc khách hàng.",
  },
  {
    id: "l3-release-5-ci-pipeline-failed-on-migration",
    level: 3,
    topic: "release",
    order: 5,
    titleVi: "Báo CI pipeline lỗi ở bước chạy migration trước release",
    contextVi:
      "Đang chuẩn bị release lúc chiều thứ Năm thì pipeline CI bị đỏ ở bước chạy database migration trên staging, báo lỗi 'column already exists'. Bạn kiểm tra thì thấy có hai migration cùng thêm cột 'status' do hai nhánh merge gần nhau. Bạn sẽ xóa migration trùng, chạy lại pipeline, và có thể release vẫn kịp vào tối nay.",
    taskVi:
      "Tự nói 3–4 câu bằng tiếng Anh với PM: pipeline lỗi ở đâu, bạn tìm ra nguyên nhân gì, bạn sẽ sửa thế nào và ảnh hưởng đến lịch release ra sao.",
    phrases: [
      { en: "The pipeline is failing at …", vi: "Pipeline đang lỗi ở bước …" },
      { en: "two migrations that …", vi: "hai migration cùng …" },
      { en: "We should still be able to …", vi: "Chúng ta vẫn có thể …" },
    ],
    sampleEn:
      "The pipeline is failing at the database migration step on staging. There are two migrations that add the same status column, because two branches were merged close together. I'll remove the duplicate and rerun the pipeline. We should still be able to release tonight.",
    sampleVi:
      "Pipeline đang lỗi ở bước chạy database migration trên staging. Có hai migration cùng thêm cột status, vì hai nhánh được merge gần nhau. Tôi sẽ xóa migration trùng và chạy lại pipeline. Chúng ta vẫn có thể release tối nay.",
    keyPoints: [
      { id: "failing-step", vi: "Pipeline lỗi ở bước migration trên staging" },
      { id: "cause-duplicate", vi: "Hai migration cùng thêm cột status do hai nhánh merge gần nhau" },
      { id: "fix", vi: "Xóa migration trùng và chạy lại pipeline" },
      { id: "schedule-impact", vi: "Vẫn có thể release tối nay" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: pipeline đỏ ở bước chạy unit test vì một test phụ thuộc vào múi giờ; bạn sẽ sửa test để dùng giờ cố định, chạy lại pipeline, và release có thể chậm khoảng 2 giờ; báo cho tech lead.",
  },
  {
    id: "l3-release-6-play-console-rejection-camera-permission",
    level: 3,
    topic: "release",
    order: 6,
    titleVi: "Báo PM bản app bị Google Play từ chối vì quyền camera",
    contextVi:
      "Bạn gửi bản 2.8.0 lên Play Console nhưng bị từ chối. Lý do trong email: app yêu cầu quyền camera nhưng mô tả quyền trong trang Data safety không rõ. Bạn đã kiểm tra và thấy app chỉ dùng camera để quét mã QR. Bạn sẽ cập nhật mô tả và gửi lại hôm nay, thường được duyệt trong 1–2 ngày. Bạn báo PM vì lịch ra mắt thứ Hai có thể bị ảnh hưởng.",
    taskVi:
      "Nói 3–4 câu bằng tiếng Anh với PM: điều gì đã xảy ra, lý do bị từ chối, bạn sẽ làm gì ngay, và ảnh hưởng đến lịch ra mắt.",
    phrases: [
      { en: "was rejected by …", vi: "bị … từ chối" },
      { en: "The reason is that …", vi: "Lý do là …" },
      { en: "This might affect …", vi: "Điều này có thể ảnh hưởng đến …" },
    ],
    sampleEn:
      "Version 2.8.0 was rejected by Google Play. The reason is that our camera permission isn't explained clearly in the Data safety section, and we only use it to scan QR codes. I'll update the description and resubmit today. Review usually takes one to two days, so this might affect Monday's launch.",
    sampleVi:
      "Bản 2.8.0 bị Google Play từ chối. Lý do là quyền camera của chúng ta chưa được giải thích rõ trong phần Data safety, và chúng ta chỉ dùng nó để quét mã QR. Tôi sẽ cập nhật mô tả và gửi lại hôm nay. Việc duyệt thường mất một đến hai ngày, nên điều này có thể ảnh hưởng đến buổi ra mắt thứ Hai.",
    keyPoints: [
      { id: "rejected", vi: "Bản 2.8.0 bị Google Play từ chối" },
      { id: "reason", vi: "Quyền camera chưa được giải thích rõ trong Data safety, chỉ dùng để quét QR" },
      { id: "action", vi: "Cập nhật mô tả và gửi lại hôm nay" },
      { id: "impact", vi: "Duyệt mất 1–2 ngày, có thể ảnh hưởng buổi ra mắt thứ Hai" },
    ],
    retryPromptVi:
      "Nói lại cho tình huống khác: bản iOS 2.8.0 bị App Store từ chối vì app xin quyền microphone mà không có mô tả lý do; bạn sẽ thêm mô tả và gửi lại ngay, duyệt thường mất 24 giờ; báo cho khách hàng nội bộ về ngày ra mắt thứ Tư.",
  },
];
