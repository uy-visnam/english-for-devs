import type { Exercise } from "../types";

export const LEVEL_4_EXERCISES: Exercise[] = [
  // ───────────── standup ─────────────
  {
    id: "l4-standup-1-blocked-waiting-endpoint",
    level: 4,
    topic: "standup",
    order: 1,
    titleVi: "Báo bị chặn vì chờ endpoint mới",
    contextVi:
      "Trong buổi stand-up, bạn đang làm màn hình lịch sử đơn hàng của web app. Bạn cần endpoint mới của nhóm backend nhưng nó chưa xong, và bạn không biết khi nào sẽ có. Tech lead hỏi: \"Việc của bạn đến đâu rồi?\". Bạn vẫn có thể làm trạng thái loading và lỗi bằng dữ liệu giả trong lúc chờ.",
    taskVi:
      "Trả lời tech lead bằng tiếng Anh: báo rằng bạn đang bị chặn và vì sao, hỏi khi nào endpoint sẵn sàng, nói bạn sẽ làm gì trong lúc chờ, và hẹn giờ cập nhật lại.",
    phrases: [
      { en: "I'm blocked on …", vi: "Tôi đang bị chặn ở …" },
      { en: "Do you know when … will be ready?", vi: "Bạn có biết khi nào … sẽ xong không?" },
      { en: "In the meantime, I'll …", vi: "Trong lúc đó, tôi sẽ …" },
      { en: "I'll update you by …", vi: "Tôi sẽ cập nhật cho bạn trước …" },
    ],
    sampleEn:
      "I'm blocked on the order history screen because the new endpoint isn't ready yet. Do you know when the backend team will have it ready? In the meantime, I'll build the loading and error states with mock data. I'll update you by 3 p.m. today.",
    sampleVi:
      "Tôi đang bị chặn ở màn hình lịch sử đơn hàng vì endpoint mới chưa sẵn sàng. Bạn có biết khi nào nhóm backend sẽ xong không? Trong lúc đó, tôi sẽ làm các trạng thái loading và lỗi bằng dữ liệu giả. Tôi sẽ cập nhật cho bạn trước 3 giờ chiều nay.",
    keyPoints: [
      { id: "blocked-by-endpoint", vi: "Báo đang bị chặn vì endpoint mới chưa xong" },
      { id: "ask-eta", vi: "Hỏi khi nào backend có thể hoàn thành endpoint" },
      { id: "work-meanwhile", vi: "Nói sẽ làm trạng thái loading/lỗi bằng dữ liệu giả trong lúc chờ" },
      { id: "update-time", vi: "Hẹn thời điểm cập nhật cụ thể (3 giờ chiều)" },
    ],
    retryPromptVi:
      "Luyện lại, lần này bạn là lập trình viên iOS bị chặn vì thiết kế màn hình thanh toán chưa được designer duyệt, và người hỏi là PM. Hẹn cập nhật vào sáng mai.",
  },
  {
    id: "l4-standup-2-estimate-too-small-migration",
    level: 4,
    topic: "standup",
    order: 2,
    titleVi: "Báo task lớn hơn ước tính và hỏi ưu tiên",
    contextVi:
      "Bạn ước tính ticket xuất hồ sơ người dùng ra file CSV mất 2 ngày, hạn là thứ Sáu. Hôm nay bạn phát hiện phải chạy một database migration cho bảng lớn, nên có thể không kịp. Bạn đang nói với PM trong stand-up. PM chấp nhận giao bản nhỏ hơn nếu có lý do rõ ràng.",
    taskVi:
      "Nói với PM bằng tiếng Anh: giải thích vì sao ticket lớn hơn dự kiến, nói thẳng rủi ro trễ hạn, hỏi PM muốn giữ đủ phạm vi hay giao bản nhỏ trước, và hẹn thời điểm gửi ước tính mới.",
    phrases: [
      { en: "It's bigger than I estimated.", vi: "Việc này lớn hơn tôi đã ước tính." },
      { en: "I probably can't finish it by …", vi: "Có lẽ tôi không kịp xong trước …" },
      { en: "Would you prefer … or …?", vi: "Bạn muốn … hay …?" },
      { en: "I'll send a new estimate by …", vi: "Tôi sẽ gửi ước tính mới trước …" },
    ],
    sampleEn:
      "The CSV export ticket is bigger than I estimated because it needs a database migration on a large table. I probably can't finish it by Friday. Would you prefer the full scope later, or a smaller version first? I'll send a new estimate by tomorrow morning.",
    sampleVi:
      "Ticket xuất CSV lớn hơn tôi ước tính vì cần chạy database migration trên một bảng lớn. Có lẽ tôi không kịp xong trước thứ Sáu. Bạn muốn đủ phạm vi nhưng muộn hơn, hay một bản nhỏ hơn giao trước? Tôi sẽ gửi ước tính mới trước sáng mai.",
    keyPoints: [
      { id: "bigger-than-estimate", vi: "Nói ticket lớn hơn ước tính ban đầu" },
      { id: "reason-migration", vi: "Giải thích lý do: cần migration trên bảng lớn" },
      { id: "deadline-risk", vi: "Nói thẳng rằng có thể không kịp thứ Sáu" },
      { id: "ask-scope-choice", vi: "Hỏi PM chọn đủ phạm vi hay bản nhỏ trước" },
      { id: "new-estimate-time", vi: "Hẹn gửi ước tính mới trước sáng mai" },
    ],
    retryPromptVi:
      "Luyện lại, lần này task là tích hợp thông báo đẩy (push notification) cho Android, nguyên nhân là phải cập nhật SDK trước, người nghe là tech lead, và bạn hẹn ước tính mới vào cuối ngày hôm nay.",
  },
  {
    id: "l4-standup-3-decline-extra-task-politely",
    level: 4,
    topic: "standup",
    order: 3,
    titleVi: "Từ chối nhận thêm việc gấp một cách lịch sự",
    contextVi:
      "Bạn đang làm tính năng thử lại thanh toán (payment retry) cho backend, hạn là ngày mai. Ngay sau stand-up, tech lead nhắn: \"Bạn nhận giúp ticket sửa email xác nhận đơn hàng nhé, gấp lắm.\" Nếu bạn đổi sang ngay, task thanh toán sẽ trễ khoảng một ngày. Bạn muốn giúp nhưng không muốn bỏ dở việc đang có hạn.",
    taskVi:
      "Trả lời tech lead bằng tiếng Anh: không từ chối cộc lốc, nói rõ bạn đang làm gì và hạn khi nào, nêu hậu quả nếu đổi việc, và đưa ra một lựa chọn thay thế (thời điểm khác, người khác, hoặc hỏi nên tạm dừng việc nào).",
    phrases: [
      { en: "I'd be happy to help, but …", vi: "Tôi sẵn lòng giúp, nhưng …" },
      { en: "that task will probably slip by …", vi: "task đó nhiều khả năng sẽ trễ …" },
      { en: "Could we look at it …?", vi: "Chúng ta có thể xem xét nó … được không?" },
      { en: "Which one should I pause?", vi: "Tôi nên tạm dừng việc nào?" },
    ],
    sampleEn:
      "I'd be happy to help, but I'm finishing the payment retry task, which is due tomorrow. If I switch now, that task will probably slip by a day. Could we look at the email ticket after lunch tomorrow, or is there someone else who can start it today? If it's really urgent, which one should I pause?",
    sampleVi:
      "Tôi sẵn lòng giúp, nhưng tôi đang hoàn thành task thử lại thanh toán, hạn là ngày mai. Nếu đổi việc ngay, task đó nhiều khả năng sẽ trễ một ngày. Chúng ta có thể xem ticket email sau bữa trưa ngày mai không, hay có ai khác bắt đầu được ngay hôm nay? Nếu thật sự gấp, tôi nên tạm dừng việc nào?",
    keyPoints: [
      { id: "willing-to-help", vi: "Thể hiện thiện chí giúp đỡ, không từ chối cộc lốc" },
      { id: "current-task-deadline", vi: "Nêu việc đang làm (payment retry) và hạn là ngày mai" },
      { id: "consequence-slip", vi: "Nói hậu quả: nếu đổi việc, task hiện tại trễ một ngày" },
      { id: "alternative-offer", vi: "Đề xuất làm sau trưa mai hoặc giao người khác" },
      { id: "ask-priority", vi: "Hỏi nên tạm dừng việc nào nếu thật sự gấp" },
    ],
    retryPromptVi:
      "Luyện lại, lần này bạn là lập trình viên web đang sửa lỗi CSS trước buổi demo 4 giờ chiều, người nhờ là PM muốn bạn viết thêm một báo cáo, và bạn chỉ có thể nhận vào sáng hôm sau.",
  },
  {
    id: "l4-standup-4-slow-dashboard-unknown-cause",
    level: 4,
    topic: "standup",
    order: 4,
    titleVi: "Báo tiến độ khi chưa tìm ra nguyên nhân",
    contextVi:
      "Trang dashboard báo cáo của web app thỉnh thoảng mất hơn 10 giây mới tải xong. Bạn đã xem lại truy vấn trong code và thêm log thời gian, nhưng vẫn chưa biết chậm do database hay do frontend. Bạn chưa có quyền xem log production. PM hỏi trong stand-up: \"Khi nào xong vụ dashboard chậm?\".",
    taskVi:
      "Trả lời PM bằng tiếng Anh: nói thật là chưa biết nguyên nhân, kể ngắn bạn đã kiểm tra gì, nói bạn cần thêm thông tin hoặc quyền gì, và hẹn lúc sẽ có cập nhật tiếp theo.",
    phrases: [
      { en: "I don't know the cause yet.", vi: "Tôi chưa biết nguyên nhân." },
      { en: "So far, I've checked …", vi: "Cho đến giờ, tôi đã kiểm tra …" },
      { en: "I need access to …", vi: "Tôi cần quyền truy cập …" },
      { en: "I'll give you an update by …", vi: "Tôi sẽ cập nhật cho bạn trước …" },
    ],
    sampleEn:
      "I don't know the cause yet, so I can't give you a reliable date. So far, I've checked the queries in the code and added timing logs, but I can't tell if the slowness comes from the database or the frontend. I need access to the production logs to go further. I'll give you an update by noon tomorrow.",
    sampleVi:
      "Tôi chưa biết nguyên nhân nên chưa thể đưa ra ngày đáng tin cậy. Cho đến giờ, tôi đã kiểm tra các truy vấn trong code và thêm log thời gian, nhưng chưa phân biệt được chậm do database hay frontend. Tôi cần quyền truy cập log production để đi tiếp. Tôi sẽ cập nhật cho bạn trước trưa mai.",
    keyPoints: [
      { id: "cause-unknown", vi: "Nói thẳng chưa biết nguyên nhân, chưa thể hứa ngày xong" },
      { id: "checked-so-far", vi: "Kể đã kiểm tra truy vấn và thêm log thời gian" },
      { id: "cannot-tell-db-or-fe", vi: "Chưa xác định chậm do database hay frontend" },
      { id: "need-prod-logs", vi: "Cần quyền xem log production" },
      { id: "next-update-time", vi: "Hẹn cập nhật trước trưa mai" },
    ],
    retryPromptVi:
      "Luyện lại, lần này lỗi là ứng dụng Android thỉnh thoảng bị đứng khi mở danh sách tin nhắn, bạn đã thử trên 2 máy thật nhưng không tái hiện được, bạn cần file log từ người dùng, và hẹn cập nhật vào 5 giờ chiều.",
  },
  {
    id: "l4-standup-5-ask-senior-pairing-memory-leak",
    level: 4,
    topic: "standup",
    order: 5,
    titleVi: "Nhờ đồng nghiệp senior ngồi cùng debug",
    contextVi:
      "Bạn đã mất 2 ngày với một memory leak trong service Node.js xử lý hàng đợi (queue): bộ nhớ tăng đều, vài giờ sau thì container bị khởi động lại. Bạn đã thử chụp heap snapshot và tắt từng consumer nhưng chưa ra kết quả. Chị Mai là senior rất rành Node.js, chiều nay chị rảnh sau 2 giờ. Bạn nói với chị trong stand-up.",
    taskVi:
      "Nhờ chị Mai giúp bằng tiếng Anh. Bạn tự chọn cách mở lời, trình bày vấn đề và những gì đã thử, đề xuất một khung thời gian cụ thể, và cảm ơn lịch sự.",
    phrases: [
      { en: "Could you spare 30 minutes to …?", vi: "Chị dành 30 phút để … được không?" },
      { en: "I've already tried …", vi: "Tôi đã thử …" },
      { en: "I'm stuck on …", vi: "Tôi đang bị kẹt ở …" },
      { en: "Would 2:30 work for you?", vi: "2 giờ 30 có tiện cho chị không?" },
    ],
    sampleEn:
      "Mai, I'm stuck on a memory leak in the queue service, and I've been on it for two days. I've already tried heap snapshots and disabling each consumer, but the memory still keeps growing. Could you spare 30 minutes to look at it with me? Would 2:30 work for you? I really appreciate your help.",
    sampleVi:
      "Mai, em đang bị kẹt ở một memory leak trong queue service và đã làm việc này hai ngày rồi. Em đã thử heap snapshot và tắt từng consumer, nhưng bộ nhớ vẫn tăng. Chị dành 30 phút xem cùng em được không? 2 giờ 30 có tiện cho chị không? Em rất cảm ơn sự giúp đỡ của chị.",
    keyPoints: [
      { id: "stuck-memory-leak", vi: "Nói đang kẹt ở memory leak trong queue service" },
      { id: "what-tried", vi: "Kể đã thử heap snapshot và tắt từng consumer" },
      { id: "ask-30-min", vi: "Nhờ dành khoảng 30 phút xem cùng" },
      { id: "propose-time", vi: "Đề xuất giờ cụ thể (2 giờ 30)" },
      { id: "thank-politely", vi: "Cảm ơn lịch sự" },
    ],
    retryPromptVi:
      "Luyện lại, lần này bạn nhờ anh tech lead trong cuộc họp video (không phải chat) giúp xem một lỗi CORS chỉ xảy ra trên Safari, bạn đã thử đổi header nhưng chưa hết, và đề xuất 15 phút vào 4 giờ chiều.",
  },
  {
    id: "l4-standup-6-handover-before-leave-ios",
    level: 4,
    topic: "standup",
    order: 6,
    titleVi: "Bàn giao công việc iOS trước kỳ nghỉ",
    contextVi:
      "Bạn là lập trình viên iOS và sẽ nghỉ phép từ thứ Năm tuần này đến hết tuần sau. Bạn đang làm tính năng đăng nhập bằng Face ID: phần giao diện đã xong, phần lưu token vào Keychain chưa xong, và còn một lỗi nhỏ trên iOS 16. Đồng nghiệp Tuấn sẽ tiếp quản. Bạn gặp Tuấn trong cuộc họp ngắn.",
    taskVi:
      "Bàn giao cho Tuấn bằng tiếng Anh: tóm tắt tình trạng hiện tại, nói rõ phần nào còn dở và lỗi đã biết, hỏi Tuấn cần thêm thông tin gì, và nói cách liên lạc hoặc thời điểm bạn có thể trả lời trước khi nghỉ.",
    phrases: [
      { en: "Here's where things stand.", vi: "Đây là tình hình hiện tại." },
      { en: "The remaining work is …", vi: "Phần việc còn lại là …" },
      { en: "Let me know if you need anything else.", vi: "Cứ nói nếu bạn cần thêm gì." },
      { en: "I'm reachable until …", vi: "Tôi liên lạc được đến …" },
    ],
    sampleEn:
      "Here's where things stand: the Face ID screen is done, but I haven't finished storing the token in the Keychain. There's also a small known bug on iOS 16. The remaining work is the Keychain part and that bug. Let me know if you need anything else, because I'm reachable until Wednesday evening.",
    sampleVi:
      "Đây là tình hình hiện tại: màn hình Face ID đã xong, nhưng tôi chưa hoàn thành việc lưu token vào Keychain. Còn một lỗi nhỏ đã biết trên iOS 16. Phần việc còn lại là phần Keychain và lỗi đó. Cứ nói nếu bạn cần thêm gì, vì tôi liên lạc được đến tối thứ Tư.",
    keyPoints: [
      { id: "status-summary", vi: "Tóm tắt: giao diện Face ID đã xong" },
      { id: "unfinished-keychain", vi: "Phần lưu token vào Keychain chưa xong" },
      { id: "known-ios16-bug", vi: "Nêu lỗi nhỏ đã biết trên iOS 16" },
      { id: "ask-what-else", vi: "Hỏi Tuấn cần thêm thông tin gì" },
      { id: "reachable-until", vi: "Nói liên lạc được đến tối thứ Tư" },
    ],
    retryPromptVi:
      "Luyện lại, lần này bạn là lập trình viên backend bàn giao một job migration dữ liệu đã chạy 60% trên staging cho chị Hạnh, qua tin nhắn Slack, và bạn chỉ trả lời được đến 12 giờ trưa thứ Sáu.",
  },

  // ───────────── qa ─────────────
  {
    id: "l4-qa-1-ask-details-android-login-report",
    level: 4,
    topic: "qa",
    order: 1,
    titleVi: "Hỏi QA thêm thông tin về lỗi đăng nhập Android",
    contextVi:
      "QA nhắn trên Slack: \"Đăng nhập trên Android không được, sửa gấp giúp mình.\" Không có ảnh chụp, không nói máy nào, bản Android nào, hay thông báo lỗi ra sao. Bạn đã thử đăng nhập trên máy Pixel của bạn và vẫn bình thường.",
    taskVi:
      "Trả lời QA bằng tiếng Anh: nói bạn muốn giúp ngay, báo rằng trên máy bạn chưa tái hiện được, hỏi 2–3 thông tin cần thiết để tìm lỗi (ví dụ máy, phiên bản Android, bước thực hiện, log), và hẹn sẽ xem ngay khi có thông tin.",
    phrases: [
      { en: "I couldn't reproduce it on …", vi: "Tôi không tái hiện được lỗi trên …" },
      { en: "Could you tell me which … you used?", vi: "Bạn cho tôi biết bạn dùng … nào được không?" },
      { en: "Could you send me …?", vi: "Bạn gửi cho tôi … được không?" },
      { en: "As soon as I get …, I'll …", vi: "Ngay khi tôi có …, tôi sẽ …" },
    ],
    sampleEn:
      "Thanks for reporting this. I couldn't reproduce it on my Pixel, so I need a bit more information. Could you tell me which device and Android version you used? Could you also send me the exact steps and a screenshot or log? As soon as I get them, I'll start investigating.",
    sampleVi:
      "Cảm ơn bạn đã báo lỗi. Tôi không tái hiện được trên máy Pixel của mình nên cần thêm một chút thông tin. Bạn cho tôi biết bạn dùng máy và phiên bản Android nào được không? Bạn cũng gửi giúp tôi các bước thực hiện chính xác và ảnh chụp hoặc log nhé. Ngay khi có, tôi sẽ bắt đầu điều tra.",
    keyPoints: [
      { id: "thanks-for-report", vi: "Cảm ơn QA đã báo lỗi" },
      { id: "cannot-reproduce", vi: "Nói chưa tái hiện được trên máy Pixel của mình" },
      { id: "ask-device-os", vi: "Hỏi máy và phiên bản Android QA đã dùng" },
      { id: "ask-steps-log", vi: "Xin các bước chính xác và ảnh chụp hoặc log" },
      { id: "will-investigate", vi: "Hẹn điều tra ngay khi có thông tin" },
    ],
    retryPromptVi:
      "Luyện lại, lần này QA báo \"ứng dụng iOS bị treo khi bấm thanh toán\", bạn không tái hiện được trên iPhone 14, và bạn nói qua cuộc gọi nhanh (không phải chat) rằng bạn cần phiên bản iOS và số build.",
  },
  {
    id: "l4-qa-2-cannot-reproduce-push-notification",
    level: 4,
    topic: "qa",
    order: 2,
    titleVi: "Báo chưa tái hiện được lỗi push notification",
    contextVi:
      "QA báo thông báo đẩy (push notification) của app đặt bàn không hiện trên iPhone khi app đang chạy nền. Bạn đã thử trên iPhone 13 (iOS 17) với build staging và thông báo vẫn hiện. Bạn nghi ngờ do quyền thông báo bị tắt hoặc chế độ Focus, nhưng chưa chắc.",
    taskVi:
      "Phản hồi QA bằng tiếng Anh: nói bạn đã thử gì và chưa tái hiện được, nêu một hai nguyên nhân có thể và hỏi QA kiểm tra, xin thông tin thiết bị, rồi nói bạn sẽ làm gì tiếp theo.",
    phrases: [
      { en: "I tried it on …, and it worked.", vi: "Tôi đã thử trên …, và nó chạy được." },
      { en: "It might be related to …", vi: "Có thể nó liên quan đến …" },
      { en: "Could you double-check …?", vi: "Bạn kiểm tra lại … giúp tôi được không?" },
      { en: "Let's compare …", vi: "Hãy so sánh …" },
    ],
    sampleEn:
      "I tried it on an iPhone 13 with iOS 17 and the staging build, and the notification showed up. It might be related to the notification permission or a Focus mode on your device. Could you double-check those settings and tell me your iOS version and build number? If it still fails, let's compare our devices and I'll add more logging.",
    sampleVi:
      "Tôi đã thử trên iPhone 13 chạy iOS 17 với build staging và thông báo vẫn hiện. Có thể nó liên quan đến quyền thông báo hoặc chế độ Focus trên máy bạn. Bạn kiểm tra lại các cài đặt đó và cho tôi biết phiên bản iOS cùng số build được không? Nếu vẫn lỗi, hãy so sánh hai máy và tôi sẽ thêm log.",
    keyPoints: [
      { id: "tried-and-works", vi: "Đã thử trên iPhone 13, iOS 17, build staging và thông báo hiện" },
      { id: "possible-cause", vi: "Nêu nguyên nhân có thể: quyền thông báo hoặc chế độ Focus" },
      { id: "ask-recheck", vi: "Nhờ QA kiểm tra lại cài đặt" },
      { id: "ask-version-build", vi: "Xin phiên bản iOS và số build" },
      { id: "next-step-logging", vi: "Bước tiếp theo: so sánh máy và thêm log" },
    ],
    retryPromptVi:
      "Luyện lại, lần này thông báo không hiện trên Android 14 (Samsung), bạn đã thử trên Pixel 7 và hiện bình thường, nghi ngờ do tính năng tiết kiệm pin, và bạn gửi tin cho PM thay vì QA.",
  },
  {
    id: "l4-qa-3-qa-needs-build-today-cause-unknown",
    level: 4,
    topic: "qa",
    order: 3,
    titleVi: "QA cần build trong hôm nay nhưng chưa rõ nguyên nhân lỗi",
    contextVi:
      "Pipeline CI của app Android bị lỗi từ sáng: bước build trả về lỗi Gradle mà bạn chưa hiểu nguyên nhân (hôm qua vẫn chạy được, hôm nay chưa ai đổi cấu hình theo bạn biết). QA nhắn: \"Hôm nay mình cần build để test trước 5 giờ chiều, có được không?\".",
    taskVi:
      "Trả lời QA bằng tiếng Anh: báo tình trạng hiện tại, nói thật rằng bạn chưa biết nguyên nhân, hỏi QA hoặc nhóm DevOps thông tin có thể giúp, và hẹn thời điểm cập nhật kế tiếp.",
    phrases: [
      { en: "The pipeline has been failing since …", vi: "Pipeline bị lỗi từ …" },
      { en: "I'm still looking into the cause.", vi: "Tôi vẫn đang tìm nguyên nhân." },
      { en: "Do you know if anything changed …?", vi: "Bạn có biết có gì thay đổi … không?" },
      { en: "I can't promise a build by …, but …", vi: "Tôi không thể hứa có build trước …, nhưng …" },
    ],
    sampleEn:
      "The pipeline has been failing since this morning with a Gradle error, and I'm still looking into the cause. Do you know if anything changed in the build configuration yesterday? I can't promise a build by 5 p.m., but I'll update you at 2 p.m. with a clearer picture.",
    sampleVi:
      "Pipeline bị lỗi từ sáng nay với lỗi Gradle và tôi vẫn đang tìm nguyên nhân. Bạn có biết hôm qua có gì thay đổi trong cấu hình build không? Tôi không thể hứa có build trước 5 giờ chiều, nhưng tôi sẽ cập nhật lúc 2 giờ chiều khi đã rõ hơn.",
    keyPoints: [
      { id: "pipeline-failing", vi: "Báo pipeline lỗi Gradle từ sáng nay" },
      { id: "cause-unknown", vi: "Nói vẫn chưa biết nguyên nhân" },
      { id: "ask-recent-change", vi: "Hỏi có thay đổi cấu hình nào hôm qua không" },
      { id: "no-promise-5pm", vi: "Không hứa chắc có build trước 5 giờ chiều" },
      { id: "update-at-2pm", vi: "Hẹn cập nhật lúc 2 giờ chiều" },
    ],
    retryPromptVi:
      "Luyện lại, lần này build iOS lỗi ký chứng chỉ (code signing) nên chưa lên TestFlight được, người hỏi là PM cần demo cho khách lúc 10 giờ sáng mai, và bạn hẹn cập nhật sau 1 tiếng.",
  },
  {
    id: "l4-qa-4-not-a-bug-rate-limit-by-design",
    level: 4,
    topic: "qa",
    order: 4,
    titleVi: "Giải thích lịch sự rằng đây là hành vi theo thiết kế",
    contextVi:
      "QA tạo ticket lỗi: gọi API tìm kiếm liên tục thì lần thứ 6 trong một phút bị trả 429. Theo spec bạn nhận được từ PM, giới hạn là 5 yêu cầu mỗi phút cho mỗi người dùng để chống lạm dụng. Bạn không muốn bác bỏ ticket một cách thô, nhưng cũng không muốn sửa thứ không phải lỗi.",
    taskVi:
      "Trả lời QA trong ticket bằng tiếng Anh: cảm ơn, giải thích đây là hành vi theo thiết kế kèm số liệu, nói bạn hiểu vì sao thấy lạ, và đề xuất bước tiếp theo (kiểm tra lại spec với PM hoặc cập nhật tài liệu).",
    phrases: [
      { en: "This is the expected behavior.", vi: "Đây là hành vi đúng như dự kiến." },
      { en: "According to the spec, …", vi: "Theo spec thì …" },
      { en: "I can see why this looks like a bug.", vi: "Tôi hiểu vì sao nó trông giống lỗi." },
      { en: "Let's confirm with …", vi: "Hãy xác nhận với …" },
    ],
    sampleEn:
      "Thanks for catching this. I can see why it looks like a bug, but this is the expected behavior. According to the spec, the search API allows five requests per minute per user, so the sixth one returns a 429. Let's confirm the limit with the PM, and if the number is wrong, I'll change it right away.",
    sampleVi:
      "Cảm ơn bạn đã phát hiện. Tôi hiểu vì sao nó trông giống lỗi, nhưng đây là hành vi đúng như dự kiến. Theo spec, API tìm kiếm cho phép năm yêu cầu mỗi phút cho mỗi người dùng nên yêu cầu thứ sáu trả về 429. Hãy xác nhận con số này với PM, và nếu sai thì tôi sẽ sửa ngay.",
    keyPoints: [
      { id: "thank-qa", vi: "Cảm ơn QA đã phát hiện" },
      { id: "expected-behavior", vi: "Nói đây là hành vi theo thiết kế, không phải lỗi" },
      { id: "spec-number", vi: "Dẫn số liệu: 5 yêu cầu mỗi phút mỗi người dùng, yêu cầu thứ 6 trả 429" },
      { id: "empathize", vi: "Thừa nhận QA có lý do thấy lạ" },
      { id: "confirm-with-pm", vi: "Đề xuất xác nhận với PM và sẵn sàng sửa nếu spec sai" },
    ],
    retryPromptVi:
      "Luyện lại, lần này QA báo lỗi vì link xác nhận email hết hạn sau 15 phút, spec ghi rõ 15 phút, và bạn nói trực tiếp trong cuộc họp (giọng điệu thân mật hơn) và đề xuất cập nhật tài liệu thay vì sửa code.",
  },
  {
    id: "l4-qa-5-negotiate-retest-scope-before-deadline",
    level: 4,
    topic: "qa",
    order: 5,
    titleVi: "Thương lượng phạm vi kiểm thử lại với QA",
    contextVi:
      "Bạn vừa sửa lỗi hiển thị giỏ hàng trên trang thanh toán của web app. QA nói họ sẽ chạy lại cả 40 test case hồi quy và hứa kết quả lúc 4 giờ chiều, nhưng PM muốn phát hành lúc 3 giờ. Bạn biết thay đổi chỉ ảnh hưởng khoảng 10 case về giỏ hàng và mã giảm giá.",
    taskVi:
      "Nói với QA bằng tiếng Anh: giải thích thay đổi ảnh hưởng đến phần nào, đề xuất ưu tiên test một nhóm nhỏ trước, hỏi QA có đồng ý không và cần gì từ bạn, và hứa hỗ trợ khi cần.",
    phrases: [
      { en: "The change only affects …", vi: "Thay đổi chỉ ảnh hưởng đến …" },
      { en: "Could we prioritize …?", vi: "Chúng ta có thể ưu tiên … không?" },
      { en: "Are you comfortable with that?", vi: "Bạn có thấy ổn với cách đó không?" },
      { en: "Just tell me what you need from me.", vi: "Cứ nói bạn cần gì từ tôi." },
    ],
    sampleEn:
      "The change only affects the cart and the discount code logic, about 10 of the 40 test cases. Could we prioritize those first and run the rest after the release decision? Are you comfortable with that, or do you see any other risky area? Just tell me what you need from me, and I'll prepare the test data right now.",
    sampleVi:
      "Thay đổi chỉ ảnh hưởng đến giỏ hàng và logic mã giảm giá, khoảng 10 trong 40 test case. Chúng ta có thể ưu tiên các case đó trước và chạy phần còn lại sau quyết định phát hành không? Bạn có thấy ổn không, hay bạn thấy khu vực rủi ro nào khác? Cứ nói bạn cần gì từ tôi, và tôi sẽ chuẩn bị dữ liệu test ngay bây giờ.",
    keyPoints: [
      { id: "scope-of-change", vi: "Nói thay đổi chỉ ảnh hưởng giỏ hàng và mã giảm giá (khoảng 10/40 case)" },
      { id: "propose-prioritize", vi: "Đề xuất ưu tiên test nhóm case đó trước, phần còn lại sau" },
      { id: "ask-agreement", vi: "Hỏi QA có đồng ý và có thấy khu vực rủi ro khác không" },
      { id: "offer-support", vi: "Chủ động hỗ trợ, chuẩn bị dữ liệu test" },
    ],
    retryPromptVi:
      "Luyện lại, lần này bạn sửa lỗi quyền camera trên Android, chỉ ảnh hưởng 6 trong 25 test case, QA cần đến 6 giờ chiều, và bạn đề xuất test thêm trên hai máy Samsung trước khi phát hành.",
  },
  {
    id: "l4-qa-6-support-customer-cannot-upload-invoice",
    level: 4,
    topic: "qa",
    order: 6,
    titleVi: "Phản hồi bộ phận hỗ trợ về lỗi tải hóa đơn",
    contextVi:
      "Chị Linh ở bộ phận hỗ trợ khách hàng nhắn: một khách doanh nghiệp không tải được file hóa đơn PDF lên cổng thanh toán (một web app dùng Next.js), khách rất bực và hỏi bao giờ xong. Chị chỉ nói \"không upload được\", chưa có thông báo lỗi, kích thước file hay trình duyệt. Bạn chưa xem log nên chưa biết nguyên nhân.",
    taskVi:
      "Trả lời chị Linh bằng tiếng Anh, dùng ngôn ngữ dễ hiểu cho người không làm kỹ thuật: thể hiện bạn quan tâm, hỏi thêm thông tin cần thiết, nói bạn sẽ kiểm tra gì, và hẹn thời điểm báo lại để chị có gì nói với khách.",
    phrases: [
      { en: "I understand this is urgent.", vi: "Tôi hiểu việc này gấp." },
      { en: "Could you ask the customer …?", vi: "Chị hỏi khách giúp tôi … được không?" },
      { en: "I'll check the server logs for …", vi: "Tôi sẽ kiểm tra log máy chủ để tìm …" },
      { en: "I'll get back to you by …", vi: "Tôi sẽ phản hồi chị trước …" },
    ],
    sampleEn:
      "I understand this is urgent, Linh. I don't know the cause yet, so could you ask the customer for the error message, the file size, and the browser they used? Meanwhile, I'll check the server logs for failed uploads from today. I'll get back to you by 3 p.m. so you have something to tell them.",
    sampleVi:
      "Tôi hiểu việc này gấp, chị Linh. Tôi chưa biết nguyên nhân, nên chị hỏi giúp khách thông báo lỗi, kích thước file và trình duyệt họ dùng được không? Trong lúc đó, tôi sẽ kiểm tra log máy chủ để tìm các lần tải lên thất bại hôm nay. Tôi sẽ phản hồi chị trước 3 giờ chiều để chị có gì nói với khách.",
    keyPoints: [
      { id: "acknowledge-urgency", vi: "Thể hiện hiểu việc gấp" },
      { id: "cause-unknown", vi: "Nói chưa biết nguyên nhân" },
      { id: "ask-customer-info", vi: "Nhờ hỏi khách: thông báo lỗi, kích thước file, trình duyệt" },
      { id: "check-server-logs", vi: "Nói sẽ kiểm tra log máy chủ các lần tải lên lỗi" },
      { id: "reply-time", vi: "Hẹn phản hồi trước 3 giờ chiều" },
    ],
    retryPromptVi:
      "Luyện lại, lần này người nhắn là anh quản lý vận hành, vấn đề là khách không nhận được email đặt lại mật khẩu, bạn cần địa chỉ email và giờ khách bấm gửi, và bạn hẹn báo lại sau 90 phút.",
  },

  // ───────────── review ─────────────
  {
    id: "l4-review-1-clarify-vague-reviewer-comment",
    level: 4,
    topic: "review",
    order: 1,
    titleVi: "Hỏi lại khi comment review quá mơ hồ",
    contextVi:
      "Bạn mở pull request thêm bộ nhớ đệm (cache) cho danh sách sản phẩm. Anh Khoa, tech lead, để lại một comment duy nhất trên hàm getProducts: \"Chỗ này chưa ổn.\" Bạn không biết anh lo về hiệu năng, độ đúng của cache hay cách đặt tên. Bạn muốn sửa nhanh để kịp merge hôm nay.",
    taskVi:
      "Trả lời comment trên PR bằng tiếng Anh: cảm ơn, nói bạn chưa hiểu rõ điểm anh lo ngại, hỏi cụ thể anh muốn đổi gì (đưa ra 2 khả năng), và nói bạn sẽ sửa khi có phản hồi.",
    phrases: [
      { en: "Thanks for the review.", vi: "Cảm ơn anh đã review." },
      { en: "Could you clarify what you mean by …?", vi: "Anh có thể làm rõ ý anh về … không?" },
      { en: "Are you concerned about … or …?", vi: "Anh lo về … hay …?" },
      { en: "I'll update the PR once …", vi: "Em sẽ cập nhật PR khi …" },
    ],
    sampleEn:
      "Thanks for the review. Could you clarify what you'd like me to change in getProducts? Are you concerned about the cache expiry time or about the function naming? I'll update the PR as soon as I know what you'd like to change.",
    sampleVi:
      "Cảm ơn anh đã review. Anh có thể làm rõ anh muốn em đổi gì ở getProducts không? Anh lo về thời gian hết hạn của cache hay về cách đặt tên hàm? Em sẽ cập nhật PR ngay khi biết anh muốn đổi gì.",
    keyPoints: [
      { id: "thank-reviewer", vi: "Cảm ơn người review" },
      { id: "ask-clarify", vi: "Nhờ làm rõ ý của comment" },
      { id: "two-possible-concerns", vi: "Hỏi cụ thể: thời gian hết hạn cache hay cách đặt tên" },
      { id: "will-update-pr", vi: "Hứa cập nhật PR khi có phản hồi" },
    ],
    retryPromptVi:
      "Luyện lại, lần này comment mơ hồ là \"Logic này hơi lạ\" trên một migration SQL, người review là chị Vy, bạn đoán chị lo về tốc độ trên bảng lớn hoặc khả năng rollback, và bạn trả lời trong cuộc họp ngắn.",
  },
  {
    id: "l4-review-2-disagree-politely-split-follow-up-ticket",
    level: 4,
    topic: "review",
    order: 2,
    titleVi: "Không đồng ý với đề xuất refactor và đề nghị làm sau",
    contextVi:
      "Trong PR sửa lỗi tính phí vận chuyển, reviewer yêu cầu bạn tách toàn bộ logic giá ra một service riêng. Việc đó mất ít nhất 2 ngày và làm PR phình to, trong khi lỗi hiện tại đang ảnh hưởng khách hàng thật. Bạn đồng ý rằng refactor là ý hay, nhưng muốn tách thành ticket sau.",
    taskVi:
      "Trả lời reviewer bằng tiếng Anh: ghi nhận ý kiến, nói bạn lo về điều gì nếu làm ngay, đề xuất cách làm khác (merge bản sửa trước, tạo ticket refactor), và hỏi reviewer có đồng ý không.",
    phrases: [
      { en: "I agree that … would be cleaner.", vi: "Tôi đồng ý rằng … sẽ gọn hơn." },
      { en: "My concern is that …", vi: "Mối lo của tôi là …" },
      { en: "How about we …?", vi: "Hay là chúng ta …?" },
      { en: "Does that sound reasonable to you?", vi: "Anh thấy vậy có hợp lý không?" },
    ],
    sampleEn:
      "I agree that a separate pricing service would be cleaner. My concern is that it would take at least two days, and customers are affected by this bug right now. How about we merge this fix first and create a follow-up ticket for the refactor? Does that sound reasonable to you?",
    sampleVi:
      "Tôi đồng ý rằng một service tính giá riêng sẽ gọn hơn. Mối lo của tôi là việc đó mất ít nhất hai ngày, trong khi khách hàng đang bị ảnh hưởng bởi lỗi này. Hay là chúng ta merge bản sửa này trước rồi tạo ticket riêng cho việc refactor? Anh thấy vậy có hợp lý không?",
    keyPoints: [
      { id: "acknowledge-idea", vi: "Công nhận refactor sẽ gọn hơn" },
      { id: "concern-time-impact", vi: "Lo về thời gian (ít nhất 2 ngày) khi khách đang bị ảnh hưởng" },
      { id: "propose-follow-up", vi: "Đề xuất merge bản sửa trước và tạo ticket refactor sau" },
      { id: "ask-agreement", vi: "Hỏi reviewer có đồng ý không" },
    ],
    retryPromptVi:
      "Luyện lại, lần này reviewer muốn bạn thêm bộ test end-to-end cho cả luồng đăng ký trong PR sửa một lỗi chính tả trên giao diện iOS, bạn đề xuất chỉ thêm test đơn vị, và nói bằng giọng lịch sự với đồng nghiệp ngang cấp.",
  },
  {
    id: "l4-review-3-request-urgent-review-hotfix",
    level: 4,
    topic: "review",
    order: 3,
    titleVi: "Nhờ review gấp một PR hotfix",
    contextVi:
      "Trên production, nút thanh toán bị vô hiệu hóa với khoảng 8% người dùng Safari sau bản phát hành sáng nay. Bạn đã có bản sửa nhỏ (đổi 12 dòng, đã test trên staging) và cần một người review để deploy. Chị Ngọc, tech lead, đang bận nhưng chị là người duy nhất có quyền approve lúc này.",
    taskVi:
      "Nhắn chị Ngọc bằng tiếng Anh: nói đây là hotfix và ảnh hưởng thế nào, mô tả PR nhỏ cỡ nào và đã test gì, xin review trong khung giờ cụ thể, và nói bạn sẵn sàng giải thích nhanh nếu chị cần.",
    phrases: [
      { en: "I need an urgent review on …", vi: "Tôi cần review gấp cho …" },
      { en: "It's a small change:", vi: "Đây là thay đổi nhỏ:" },
      { en: "I've already tested it on …", vi: "Tôi đã test trên …" },
      { en: "Could you take a look within …?", vi: "Chị xem giúp trong vòng … được không?" },
    ],
    sampleEn:
      "I need an urgent review on a hotfix PR, because about 8% of Safari users can't click the checkout button. It's a small change: only 12 lines, and I've already tested it on staging. Could you take a look within the next 30 minutes? I'm happy to walk you through it on a quick call.",
    sampleVi:
      "Tôi cần review gấp cho một PR hotfix, vì khoảng 8% người dùng Safari không bấm được nút thanh toán. Đây là thay đổi nhỏ: chỉ 12 dòng và tôi đã test trên staging. Chị xem giúp trong vòng 30 phút tới được không? Tôi sẵn sàng giải thích nhanh qua một cuộc gọi.",
    keyPoints: [
      { id: "urgent-hotfix-impact", vi: "Nói rõ đây là hotfix, ảnh hưởng 8% người dùng Safari không bấm được nút thanh toán" },
      { id: "small-change", vi: "PR nhỏ: 12 dòng" },
      { id: "tested-staging", vi: "Đã test trên staging" },
      { id: "ask-time-window", vi: "Xin review trong 30 phút" },
      { id: "offer-walkthrough", vi: "Sẵn sàng giải thích nhanh qua cuộc gọi" },
    ],
    retryPromptVi:
      "Luyện lại, lần này hotfix là lỗi crash khi mở camera trên Android 14 ảnh hưởng 3% người dùng, PR đổi 40 dòng và mới test trên 2 máy thật, bạn xin review trong vòng 1 tiếng và nhắn trên Slack cho anh Đạt.",
  },
  {
    id: "l4-review-4-ask-to-split-large-pr",
    level: 4,
    topic: "review",
    order: 4,
    titleVi: "Nhờ đồng nghiệp tách PR quá lớn",
    contextVi:
      "Bạn được giao review PR của Minh, một lập trình viên mới: 1.200 dòng thay đổi, gồm cả đổi schema database, thêm endpoint mới và sửa giao diện React. Bạn không thể review kỹ trong một lần và rủi ro bỏ sót lỗi rất cao. Minh dễ tự ái nên bạn muốn nói khéo.",
    taskVi:
      "Nói với Minh bằng tiếng Anh: khen một điểm tích cực, giải thích lịch sự vì sao PR khó review, đề xuất cách tách thành các PR nhỏ cụ thể, và đề nghị hỗ trợ nếu Minh cần.",
    phrases: [
      { en: "Nice work on …", vi: "Làm tốt phần … đấy." },
      { en: "It's hard for me to review …", vi: "Mình khó review … kỹ được." },
      { en: "Would it be possible to split this into …?", vi: "Có thể tách cái này thành … không?" },
      { en: "I'm happy to help with …", vi: "Mình sẵn lòng giúp việc …" },
    ],
    sampleEn:
      "Nice work on the new endpoint, Minh. It's hard for me to review 1,200 lines properly, and I don't want to miss anything important. Would it be possible to split this into three PRs: the database schema, the endpoint, and the React changes? I'm happy to help with that if you'd like.",
    sampleVi:
      "Làm tốt phần endpoint mới đấy, Minh. Mình khó review kỹ 1.200 dòng, và mình không muốn bỏ sót điều gì quan trọng. Có thể tách thành ba PR: schema database, endpoint và phần React không? Mình sẵn lòng giúp việc đó nếu bạn muốn.",
    keyPoints: [
      { id: "praise-first", vi: "Khen phần endpoint mới trước" },
      { id: "reason-too-large", vi: "Giải thích khó review kỹ 1.200 dòng và sợ bỏ sót" },
      { id: "propose-split", vi: "Đề xuất tách thành 3 PR: schema, endpoint, giao diện React" },
      { id: "offer-help", vi: "Đề nghị hỗ trợ" },
    ],
    retryPromptVi:
      "Luyện lại, lần này PR có 900 dòng gồm cả nâng cấp thư viện và sửa logic OAuth, người nhận là một lập trình viên senior hơn bạn, và bạn đề xuất tách phần nâng cấp thư viện ra PR riêng.",
  },
  {
    id: "l4-review-5-require-tests-negotiate-scope",
    level: 4,
    topic: "review",
    order: 5,
    titleVi: "Thương lượng việc bổ sung test trong code review",
    contextVi:
      "Bạn review PR của Hà thêm tính năng hoàn tiền. PR không có test, mà đây là luồng liên quan đến tiền. Hà trả lời: \"Mình không kịp thêm test, deadline là chiều nay, để sau được không?\" Bạn nghĩ test cho luồng hoàn tiền là bắt buộc, nhưng các test cho phần giao diện thì có thể làm sau.",
    taskVi:
      "Trả lời Hà bằng tiếng Anh: thông cảm với áp lực deadline, giải thích vì sao phần hoàn tiền cần test ngay, đề xuất một thỏa hiệp rõ ràng, và nói bạn sẽ approve khi điều kiện được đáp ứng.",
    phrases: [
      { en: "I understand the deadline pressure.", vi: "Mình hiểu áp lực deadline." },
      { en: "I'd feel uncomfortable merging … without tests.", vi: "Mình không yên tâm merge … khi chưa có test." },
      { en: "A compromise could be …", vi: "Một cách thỏa hiệp có thể là …" },
      { en: "I'll approve it as soon as …", vi: "Mình sẽ approve ngay khi …" },
    ],
    sampleEn:
      "I understand the deadline pressure, Ha. But I'd feel uncomfortable merging the refund logic without tests, because a bug there could cost real money. A compromise could be adding tests only for the refund flow now, and the UI tests in a follow-up ticket. I'll approve it as soon as those refund tests pass.",
    sampleVi:
      "Mình hiểu áp lực deadline, Hà. Nhưng mình không yên tâm merge logic hoàn tiền khi chưa có test, vì một lỗi ở đó có thể làm mất tiền thật. Một cách thỏa hiệp là chỉ thêm test cho luồng hoàn tiền bây giờ, còn test giao diện làm ở ticket sau. Mình sẽ approve ngay khi các test hoàn tiền đó chạy qua.",
    keyPoints: [
      { id: "empathize-deadline", vi: "Thông cảm với áp lực deadline" },
      { id: "reason-money-risk", vi: "Giải thích luồng hoàn tiền cần test vì có thể mất tiền thật" },
      { id: "compromise", vi: "Đề xuất chỉ test luồng hoàn tiền trước, test giao diện làm sau" },
      { id: "approve-condition", vi: "Hứa approve khi các test hoàn tiền chạy qua" },
    ],
    retryPromptVi:
      "Luyện lại, lần này PR thêm webhook nhận sự kiện thanh toán, người viết là Quân, deadline là cuối tuần, bạn yêu cầu test cho việc xử lý trùng lặp (idempotency) và cho phép bỏ qua test log, trao đổi qua comment trên PR.",
  },
  {
    id: "l4-review-6-ask-compatibility-renamed-json-field",
    level: 4,
    topic: "review",
    order: 6,
    titleVi: "Hỏi về tương thích ngược khi đổi tên trường JSON",
    contextVi:
      "Bạn là lập trình viên mobile đang review PR của Dũng (backend Java): PR đổi tên trường \"userName\" thành \"username\" trong phản hồi của API hồ sơ. Các bản app Android và iOS cũ vẫn đọc \"userName\", và khoảng 30% người dùng chưa cập nhật app. PR không đề cập đến việc giữ trường cũ.",
    taskVi:
      "Để lại comment trên PR bằng tiếng Anh: nêu mối lo cụ thể về app bản cũ, hỏi Dũng đã tính đến chưa, đề xuất một hướng xử lý, và hỏi khi nào có thể thống nhất cách làm.",
    phrases: [
      { en: "I'm worried that …", vi: "Mình lo rằng …" },
      { en: "Have you considered …?", vi: "Bạn đã cân nhắc … chưa?" },
      { en: "One option is to keep both fields until …", vi: "Một cách là giữ cả hai trường cho đến khi …" },
      { en: "Can we agree on this before …?", vi: "Chúng ta thống nhất việc này trước khi … được không?" },
    ],
    sampleEn:
      "I'm worried that older Android and iOS apps still read userName, and about 30% of our users haven't updated yet. Have you considered backward compatibility? One option is to keep both fields until most users have the new app version. Can we agree on this before the PR is merged?",
    sampleVi:
      "Mình lo rằng các app Android và iOS cũ vẫn đọc userName, và khoảng 30% người dùng chưa cập nhật. Bạn đã cân nhắc tính tương thích ngược chưa? Một cách là giữ cả hai trường cho đến khi đa số người dùng có bản app mới. Chúng ta thống nhất việc này trước khi merge PR được không?",
    keyPoints: [
      { id: "concern-old-apps", vi: "Lo app cũ vẫn đọc userName, 30% người dùng chưa cập nhật" },
      { id: "ask-compat-considered", vi: "Hỏi Dũng đã cân nhắc tương thích ngược chưa" },
      { id: "keep-both-fields", vi: "Đề xuất giữ cả hai trường cho đến khi đa số cập nhật" },
      { id: "agree-before-merge", vi: "Đề nghị thống nhất trước khi merge" },
    ],
    retryPromptVi:
      "Luyện lại, lần này PR đổi kiểu dữ liệu của trường price từ số nguyên sang chuỗi trong API đơn hàng, app web React cũ vẫn dùng như số, và bạn hỏi qua tin nhắn Slack gửi riêng cho Dũng với giọng thân thiện.",
  },

  // ───────────── api ─────────────
  {
    id: "l4-api-1-ask-backend-about-429-limit",
    level: 4,
    topic: "api",
    order: 1,
    titleVi: "Hỏi backend về giới hạn khi gặp lỗi 429",
    contextVi:
      "App web của bạn gọi API tìm kiếm của nhóm backend và thỉnh thoảng nhận lỗi 429 Too Many Requests khi người dùng gõ nhanh. Bạn không biết giới hạn là bao nhiêu và phản hồi có header Retry-After hay không. Bạn nhắn chị Trang bên backend trên Slack.",
    taskVi:
      "Nhắn chị Trang bằng tiếng Anh: mô tả lỗi bạn gặp, hỏi giới hạn hiện tại và cách thử lại đề xuất, nói bạn tạm thời sẽ làm gì ở phía frontend, và hẹn kiểm tra lại khi có câu trả lời.",
    phrases: [
      { en: "We're getting 429 errors from …", vi: "Chúng tôi đang nhận lỗi 429 từ …" },
      { en: "What's the rate limit for …?", vi: "Giới hạn tần suất của … là bao nhiêu?" },
      { en: "Does the response include …?", vi: "Phản hồi có kèm … không?" },
      { en: "For now, we'll …", vi: "Trước mắt, chúng tôi sẽ …" },
    ],
    sampleEn:
      "Hi Trang, we're getting 429 errors from the search API when users type quickly. What's the rate limit for each user? Does the response include a Retry-After header? For now, we'll debounce the input on the frontend, and I'll check with you again tomorrow.",
    sampleVi:
      "Chào chị Trang, chúng em đang nhận lỗi 429 từ API tìm kiếm khi người dùng gõ nhanh. Giới hạn cho mỗi người dùng là bao nhiêu ạ? Phản hồi có kèm header Retry-After không? Trước mắt, chúng em sẽ debounce ô nhập ở frontend, và em sẽ hỏi lại chị vào ngày mai.",
    keyPoints: [
      { id: "describe-429", vi: "Mô tả lỗi 429 khi người dùng gõ nhanh" },
      { id: "ask-limit", vi: "Hỏi giới hạn tần suất cho mỗi người dùng" },
      { id: "ask-retry-after", vi: "Hỏi phản hồi có header Retry-After không" },
      { id: "temporary-debounce", vi: "Trước mắt sẽ debounce ở frontend" },
      { id: "follow-up-tomorrow", vi: "Hẹn hỏi lại vào ngày mai" },
    ],
    retryPromptVi:
      "Luyện lại, lần này app iOS gọi API lấy vị trí tài xế và bị 429 mỗi 10 giây, bạn hỏi anh Phát qua email (văn phong trang trọng hơn), và trước mắt bạn sẽ giảm tần suất gọi xuống 30 giây một lần.",
  },
  {
    id: "l4-api-2-payment-timeout-unknown-cause",
    level: 4,
    topic: "api",
    order: 2,
    titleVi: "Báo tình trạng timeout với API đối tác khi chưa rõ nguyên nhân",
    contextVi:
      "Service của bạn gọi API thanh toán của đối tác và khoảng 3% yêu cầu bị timeout sau 10 giây từ hôm qua. Bạn chưa biết lỗi do mạng, do đối tác hay do code của bạn. Bạn có request ID của 5 yêu cầu lỗi. Bạn đang viết cho Sơn, đầu mối kỹ thuật bên đối tác, bằng email.",
    taskVi:
      "Viết cho Sơn bằng tiếng Anh: mô tả lỗi kèm số liệu, nói bạn chưa biết nguyên nhân, yêu cầu họ kiểm tra log theo request ID bạn gửi kèm, và hỏi khi nào họ có thể phản hồi.",
    phrases: [
      { en: "We've seen about … of requests time out.", vi: "Chúng tôi thấy khoảng … yêu cầu bị timeout." },
      { en: "We haven't identified the root cause yet.", vi: "Chúng tôi chưa xác định được nguyên nhân gốc." },
      { en: "Could you check your logs for …?", vi: "Anh kiểm tra log của anh theo … được không?" },
      { en: "When can we expect …?", vi: "Khi nào chúng tôi có thể nhận được …?" },
    ],
    sampleEn:
      "Hi Son, since yesterday we've seen about 3% of requests to your payment API time out after 10 seconds. We haven't identified the root cause yet, so we can't say if it's on our side or yours. Could you check your logs for the five request IDs I attached? When can we expect your answer?",
    sampleVi:
      "Chào Sơn, từ hôm qua chúng tôi thấy khoảng 3% yêu cầu gửi đến API thanh toán của anh bị timeout sau 10 giây. Chúng tôi chưa xác định được nguyên nhân gốc, nên chưa thể nói lỗi ở phía chúng tôi hay phía anh. Anh kiểm tra log theo năm request ID tôi đính kèm được không? Khi nào chúng tôi có thể nhận được phản hồi của anh?",
    keyPoints: [
      { id: "describe-timeout", vi: "Mô tả: khoảng 3% yêu cầu bị timeout sau 10 giây từ hôm qua" },
      { id: "root-cause-unknown", vi: "Chưa biết nguyên nhân, không khẳng định lỗi phía nào" },
      { id: "ask-check-logs", vi: "Nhờ kiểm tra log theo 5 request ID đính kèm" },
      { id: "ask-response-time", vi: "Hỏi khi nào họ có thể phản hồi" },
    ],
    retryPromptVi:
      "Luyện lại, lần này lỗi là 12% yêu cầu gọi API gửi SMS trả về lỗi 502 từ 8 giờ sáng, bạn viết bằng tin nhắn Slack cho nhóm đối tác, đính kèm thời điểm bắt đầu lỗi, và bạn cần phản hồi trong 2 tiếng vì ảnh hưởng đến đăng ký người dùng.",
  },
  {
    id: "l4-api-3-negotiate-deprecation-date-old-apps",
    level: 4,
    topic: "api",
    order: 3,
    titleVi: "Thương lượng lại ngày ngừng hỗ trợ một trường API",
    contextVi:
      "Nhóm backend thông báo sẽ xóa trường \"phone\" khỏi API hồ sơ sau 2 tuần. Là lập trình viên mobile, bạn biết app Android bản cũ vẫn đọc trường này và cần ít nhất 6 tuần để người dùng kịp cập nhật. Phát hành bản mới lên cửa hàng cũng mất khoảng 1 tuần để được duyệt. Bạn nói chuyện với anh Hiếu, trưởng nhóm backend.",
    taskVi:
      "Trao đổi với anh Hiếu bằng tiếng Anh: hiểu lý do của họ, giải thích vì sao 2 tuần là quá ngắn cho mobile, đề xuất ngày mới hoặc kế hoạch giữ trường tạm thời, và hỏi họ có thể chấp nhận không.",
    phrases: [
      { en: "I understand why you want to …", vi: "Tôi hiểu vì sao các anh muốn …" },
      { en: "Two weeks is too short for …", vi: "Hai tuần là quá ngắn cho …" },
      { en: "Could we extend the deadline to …?", vi: "Chúng ta có thể gia hạn đến … không?" },
      { en: "Would that be acceptable?", vi: "Như vậy có chấp nhận được không?" },
    ],
    sampleEn:
      "I understand why you want to remove the phone field. But two weeks is too short for mobile, because the store review takes about a week and many users update slowly. Could we extend the deadline to six weeks and keep the field until then? Would that be acceptable for your team?",
    sampleVi:
      "Tôi hiểu vì sao các anh muốn xóa trường phone. Nhưng hai tuần là quá ngắn đối với mobile, vì việc duyệt trên cửa hàng ứng dụng mất khoảng một tuần và nhiều người dùng cập nhật chậm. Chúng ta có thể gia hạn đến sáu tuần và giữ trường này đến lúc đó không? Như vậy có chấp nhận được với nhóm anh không?",
    keyPoints: [
      { id: "understand-reason", vi: "Thể hiện hiểu lý do muốn xóa trường" },
      { id: "two-weeks-too-short", vi: "Giải thích 2 tuần quá ngắn: duyệt cửa hàng 1 tuần, người dùng cập nhật chậm" },
      { id: "propose-six-weeks", vi: "Đề xuất gia hạn đến 6 tuần và giữ trường đến lúc đó" },
      { id: "ask-acceptable", vi: "Hỏi nhóm backend có chấp nhận không" },
    ],
    retryPromptVi:
      "Luyện lại, lần này backend muốn tắt endpoint v1 sau 10 ngày, bạn là lập trình viên web cần 4 tuần để chuyển hết trang sang v2, người nhận là PM, và bạn đề xuất cho chạy song song v1 và v2.",
  },
  {
    id: "l4-api-4-duplicate-webhook-ask-event-id",
    level: 4,
    topic: "api",
    order: 4,
    titleVi: "Hỏi đối tác về webhook gửi trùng và đề xuất idempotency",
    contextVi:
      "Hệ thống đặt hàng của bạn nhận webhook từ cổng thanh toán. Hôm qua có 14 đơn bị xử lý hai lần vì cùng một sự kiện được gửi lại sau vài giây. Bạn nghi ngờ cổng thanh toán gửi lại khi không nhận được phản hồi 200 kịp thời. Mỗi webhook có trường event_id, nhưng bạn không chắc nó giữ nguyên khi gửi lại.",
    taskVi:
      "Viết cho đội hỗ trợ kỹ thuật của cổng thanh toán bằng tiếng Anh: mô tả hiện tượng, hỏi event_id có ổn định khi gửi lại không và chính sách gửi lại ra sao, nói bạn sẽ xử lý phía mình thế nào, và hỏi họ xác nhận khi nào.",
    phrases: [
      { en: "The same event was delivered twice.", vi: "Cùng một sự kiện đã được gửi hai lần." },
      { en: "Does the event_id stay the same when …?", vi: "event_id có giữ nguyên khi … không?" },
      { en: "We plan to make our handler idempotent.", vi: "Chúng tôi dự định làm cho trình xử lý có tính idempotent." },
      { en: "Could you confirm by …?", vi: "Các bạn xác nhận giúp trước … được không?" },
    ],
    sampleEn:
      "Yesterday, 14 orders were processed twice because the same event was delivered twice a few seconds apart. Does the event_id stay the same when you retry a webhook, and what is your retry policy? We plan to make our handler idempotent by storing each event_id. Could you confirm by Thursday so we can design it correctly?",
    sampleVi:
      "Hôm qua, 14 đơn hàng bị xử lý hai lần vì cùng một sự kiện được gửi hai lần cách nhau vài giây. event_id có giữ nguyên khi các bạn gửi lại webhook không, và chính sách gửi lại của các bạn thế nào? Chúng tôi dự định làm trình xử lý có tính idempotent bằng cách lưu từng event_id. Các bạn xác nhận giúp trước thứ Năm để chúng tôi thiết kế cho đúng được không?",
    keyPoints: [
      { id: "describe-duplicates", vi: "Mô tả: 14 đơn bị xử lý hai lần do sự kiện gửi trùng" },
      { id: "ask-event-id-stable", vi: "Hỏi event_id có giữ nguyên khi gửi lại không" },
      { id: "ask-retry-policy", vi: "Hỏi chính sách gửi lại" },
      { id: "plan-idempotent", vi: "Nói sẽ làm idempotent bằng cách lưu event_id" },
      { id: "confirm-by-thursday", vi: "Nhờ xác nhận trước thứ Năm" },
    ],
    retryPromptVi:
      "Luyện lại, lần này nhà cung cấp gửi webhook giao hàng và 5% sự kiện đến sai thứ tự, bạn muốn hỏi liệu có trường timestamp hoặc số thứ tự hay không, bạn nói trong cuộc họp video với đối tác, và hẹn họ xác nhận trước cuối tuần.",
  },
  {
    id: "l4-api-5-refresh-token-401-unknown",
    level: 4,
    topic: "api",
    order: 5,
    titleVi: "Làm việc với đồng nghiệp khi refresh token trả 401",
    contextVi:
      "Người dùng app mobile của bạn bị đăng xuất khoảng 1 giờ sau khi đăng nhập. Qua log, bạn thấy việc làm mới token (OAuth refresh token) trả về 401. Bạn chưa biết do thời hạn refresh token cấu hình quá ngắn, do server xoay vòng token, hay do app gửi sai. PM Lan hỏi bạn tình trạng trong kênh chung và đồng nghiệp backend Quang có thể xem cấu hình.",
    taskVi:
      "Trả lời trong kênh chung bằng tiếng Anh: báo tình trạng cho Lan khi chưa biết nguyên nhân, nêu các giả thuyết bạn đang xét, nhờ Quang kiểm tra một điều cụ thể, và hẹn lúc cập nhật tiếp.",
    phrases: [
      { en: "We're seeing …", vi: "Chúng tôi đang thấy …" },
      { en: "It could be … or …", vi: "Có thể là … hoặc …" },
      { en: "Quang, could you check …?", vi: "Quang, bạn kiểm tra giúp … được không?" },
      { en: "I'll post an update at …", vi: "Tôi sẽ đăng cập nhật lúc …" },
    ],
    sampleEn:
      "Lan, we're seeing users logged out about an hour after login because the refresh token call returns 401. We don't know the cause yet. It could be a short refresh token lifetime or token rotation on the server. Quang, could you check the token expiry setting in the auth service? I'll post an update at 4 p.m.",
    sampleVi:
      "Lan, chúng ta đang thấy người dùng bị đăng xuất khoảng một giờ sau khi đăng nhập vì lệnh làm mới token trả về 401. Chúng tôi chưa biết nguyên nhân. Có thể là thời hạn refresh token ngắn hoặc server xoay vòng token. Quang, bạn kiểm tra giúp cấu hình thời hạn token trong auth service được không? Tôi sẽ đăng cập nhật lúc 4 giờ chiều.",
    keyPoints: [
      { id: "report-symptom", vi: "Báo hiện tượng: bị đăng xuất sau khoảng 1 giờ, refresh token trả 401" },
      { id: "cause-unknown", vi: "Nói chưa biết nguyên nhân" },
      { id: "hypotheses", vi: "Nêu giả thuyết: thời hạn ngắn hoặc server xoay vòng token" },
      { id: "ask-quang-check", vi: "Nhờ Quang kiểm tra cấu hình thời hạn token ở auth service" },
      { id: "update-4pm", vi: "Hẹn cập nhật lúc 4 giờ chiều" },
    ],
    retryPromptVi:
      "Luyện lại, lần này người dùng web bị lỗi 401 chỉ trên Safari sau khi đăng nhập bằng Google, bạn nghi do cookie bên thứ ba hoặc sai redirect URI, hãy báo cho tech lead và nhờ DevOps kiểm tra cấu hình, hẹn cập nhật vào ngày mai.",
  },
  {
    id: "l4-api-6-ops-export-200k-orders-pagination",
    level: 4,
    topic: "api",
    order: 6,
    titleVi: "Giải thích giới hạn xuất 200.000 đơn hàng cho nhóm vận hành",
    contextVi:
      "Anh Bình ở nhóm vận hành (không rành kỹ thuật) muốn một nút tải về toàn bộ 200.000 đơn hàng trong một lần gọi API. Bạn biết nếu làm vậy request sẽ timeout sau 30 giây và có thể làm chậm database cho người dùng khác. Các lựa chọn khả thi: phân trang (pagination) hoặc xuất bất đồng bộ rồi gửi link qua email. Bạn muốn biết anh thật sự cần dữ liệu gì và dùng vào việc gì.",
    taskVi:
      "Trả lời anh Bình bằng tiếng Anh dễ hiểu: giải thích ngắn gọn vì sao không thể xuất hết trong một lần, hỏi anh cần những cột và khoảng thời gian nào, đề xuất một hướng thay thế, và hẹn thời gian bạn gửi lại kế hoạch.",
    phrases: [
      { en: "That's a lot of data for one request.", vi: "Đó là quá nhiều dữ liệu cho một yêu cầu." },
      { en: "Could you tell me what you need it for?", vi: "Anh cho tôi biết anh cần nó để làm gì được không?" },
      { en: "What if we …?", vi: "Nếu chúng ta … thì sao?" },
      { en: "I'll send you a plan by …", vi: "Tôi sẽ gửi anh kế hoạch trước …" },
    ],
    sampleEn:
      "That's a lot of data for one request, Binh. It would time out after 30 seconds and could slow down the system for other users. Could you tell me which columns and date range you need, and what you need it for? What if we generate the file in the background and email you a download link? I'll send you a plan by tomorrow afternoon.",
    sampleVi:
      "Đó là quá nhiều dữ liệu cho một yêu cầu, anh Bình. Nó sẽ timeout sau 30 giây và có thể làm chậm hệ thống cho người dùng khác. Anh cho tôi biết anh cần những cột và khoảng thời gian nào, và dùng vào việc gì được không? Nếu chúng ta tạo file ở chế độ nền rồi gửi link tải qua email cho anh thì sao? Tôi sẽ gửi anh kế hoạch trước chiều mai.",
    keyPoints: [
      { id: "too-much-data", vi: "Giải thích 200.000 đơn là quá nhiều cho một lần gọi: timeout 30 giây, có thể làm chậm hệ thống" },
      { id: "ask-columns-range", vi: "Hỏi cần những cột và khoảng thời gian nào" },
      { id: "ask-purpose", vi: "Hỏi mục đích sử dụng dữ liệu" },
      { id: "propose-async-export", vi: "Đề xuất xuất ở chế độ nền và gửi link tải qua email" },
      { id: "plan-by-tomorrow", vi: "Hẹn gửi kế hoạch trước chiều mai" },
    ],
    retryPromptVi:
      "Luyện lại, lần này người đề nghị là khách hàng nội bộ bên kế toán, muốn kéo dữ liệu giao dịch 5 năm trong một lần, bạn đề xuất phân trang theo tháng thay vì xuất nền, và hẹn gửi kế hoạch trong tuần này.",
  },

  // ───────────── release ─────────────
  {
    id: "l4-release-1-testflight-build-failed-no-eta",
    level: 4,
    topic: "release",
    order: 1,
    titleVi: "Báo PM build TestFlight lỗi khi chưa có thời gian xong",
    contextVi:
      "PM Thảo hỏi: \"Build iOS lên TestFlight hôm nay được không? Mai mình cần gửi cho khách.\" Bước tải lên của pipeline đang thất bại vì lỗi ký chứng chỉ (provisioning profile hết hạn, theo như bạn thấy trong log). Bạn chưa chắc sau khi gia hạn thì còn lỗi nào khác không, và người giữ tài khoản Apple Developer đang nghỉ trưa.",
    taskVi:
      "Trả lời Thảo bằng tiếng Anh: nói thẳng tình trạng build, nguyên nhân bạn đã biết, điều chưa chắc, cần ai làm gì, và hẹn lúc cập nhật để Thảo biết có kịp gửi khách không.",
    phrases: [
      { en: "The build failed at …", vi: "Build bị lỗi ở bước …" },
      { en: "From the logs, it looks like …", vi: "Theo log thì có vẻ như …" },
      { en: "I need … to …", vi: "Tôi cần … để …" },
      { en: "I'll let you know by … whether we can make it.", vi: "Tôi sẽ báo trước … liệu có kịp không." },
    ],
    sampleEn:
      "The build failed at the upload step. From the logs, it looks like the provisioning profile has expired. I need the Apple Developer account owner to renew it, and I can't be sure there are no other issues after that. I'll let you know by 4 p.m. whether we can make it for tomorrow.",
    sampleVi:
      "Build bị lỗi ở bước tải lên. Theo log thì có vẻ provisioning profile đã hết hạn. Tôi cần người giữ tài khoản Apple Developer gia hạn nó, và tôi không chắc sau đó sẽ không còn lỗi nào khác. Tôi sẽ báo trước 4 giờ chiều liệu có kịp cho ngày mai không.",
    keyPoints: [
      { id: "build-failed-upload", vi: "Báo build lỗi ở bước tải lên TestFlight" },
      { id: "likely-cause-profile", vi: "Nguyên nhân có vẻ là provisioning profile hết hạn" },
      { id: "need-account-owner", vi: "Cần chủ tài khoản Apple Developer gia hạn" },
      { id: "uncertainty", vi: "Nói chưa chắc còn lỗi nào khác sau đó" },
      { id: "update-at-4pm", vi: "Hẹn báo lúc 4 giờ chiều liệu có kịp cho ngày mai" },
    ],
    retryPromptVi:
      "Luyện lại, lần này là build Android lên Play Console bị từ chối vì thiếu khai báo quyền, người hỏi là tech lead cần phát hành trước 6 giờ chiều, bạn chưa biết Google duyệt lại mất bao lâu, và hẹn cập nhật sau 1 tiếng.",
  },
  {
    id: "l4-release-2-crash-rate-spike-halt-rollout",
    level: 4,
    topic: "release",
    order: 2,
    titleVi: "Báo tăng đột biến tỷ lệ crash và đề xuất dừng phát hành",
    contextVi:
      "Bạn vừa phát hành từng phần (staged rollout) bản Android mới cho 20% người dùng. Sau 2 giờ, tỷ lệ crash tăng từ 0,4% lên 2,1%. Bạn chưa biết nguyên nhân, nghi ngờ do bản cập nhật SDK thanh toán trong bản này. Tech lead Hoàng nhắn: \"Tình hình sao rồi?\".",
    taskVi:
      "Trả lời Hoàng bằng tiếng Anh: báo số liệu, nói chưa biết nguyên nhân kèm giả thuyết, đề xuất tạm dừng tăng tỷ lệ phát hành, nói bạn sẽ kiểm tra gì, và hẹn thời điểm cập nhật.",
    phrases: [
      { en: "The crash rate has jumped from … to …", vi: "Tỷ lệ crash đã tăng từ … lên …" },
      { en: "I suspect …, but I haven't confirmed it.", vi: "Tôi nghi ngờ …, nhưng chưa xác nhận." },
      { en: "I suggest we pause the rollout.", vi: "Tôi đề xuất tạm dừng phát hành." },
      { en: "I'll post an update in 30 minutes.", vi: "Tôi sẽ đăng cập nhật sau 30 phút." },
    ],
    sampleEn:
      "The crash rate has jumped from 0.4% to 2.1% two hours after the rollout started at 20%. I suspect the payment SDK update, but I haven't confirmed it. I suggest we pause the rollout while I check the crash reports for the top stack trace. I'll post an update in 30 minutes.",
    sampleVi:
      "Tỷ lệ crash đã tăng từ 0,4% lên 2,1% hai giờ sau khi bắt đầu phát hành ở mức 20%. Tôi nghi ngờ là bản cập nhật SDK thanh toán, nhưng chưa xác nhận. Tôi đề xuất tạm dừng phát hành trong lúc tôi xem báo cáo crash để tìm stack trace phổ biến nhất. Tôi sẽ đăng cập nhật sau 30 phút.",
    keyPoints: [
      { id: "crash-numbers", vi: "Báo tỷ lệ crash từ 0,4% lên 2,1% ở mức phát hành 20%" },
      { id: "suspect-sdk", vi: "Nghi ngờ SDK thanh toán nhưng chưa xác nhận" },
      { id: "pause-rollout", vi: "Đề xuất tạm dừng phát hành" },
      { id: "check-stack-trace", vi: "Sẽ xem báo cáo crash để tìm stack trace phổ biến" },
      { id: "update-30-min", vi: "Hẹn cập nhật sau 30 phút" },
    ],
    retryPromptVi:
      "Luyện lại, lần này là bản iOS, crash rate tăng từ 0,2% lên 1,5% chỉ trên iOS 17.4, người nhận là PM (không rành kỹ thuật), bạn đề xuất tạm dừng và hẹn cập nhật sau 1 tiếng.",
  },
  {
    id: "l4-release-3-rollback-or-feature-flag-ask-info",
    level: 4,
    topic: "release",
    order: 3,
    titleVi: "Hỏi thông tin để quyết định rollback hay tắt feature flag",
    contextVi:
      "Sau bản phát hành tối qua, trang thanh toán của web app trả lỗi 500 với khoảng 5% yêu cầu. Bạn nghi do tính năng mã giảm giá mới, được bọc bởi một feature flag đang bật. Bạn chưa chắc việc tắt flag có đủ không, và cũng chưa biết rollback có ảnh hưởng đến migration database đã chạy hay không. Bạn đang trao đổi với chị Yến, tech lead, trong kênh sự cố.",
    taskVi:
      "Nhắn chị Yến bằng tiếng Anh: báo tình hình, nêu hai lựa chọn (tắt flag hoặc rollback), hỏi 1–2 thông tin cần để quyết định, và nói bạn sẽ làm gì ngay trong lúc chờ.",
    phrases: [
      { en: "We have two options:", vi: "Chúng ta có hai lựa chọn:" },
      { en: "Turning off the flag would …", vi: "Tắt flag sẽ …" },
      { en: "Do you know whether …?", vi: "Chị có biết … không?" },
      { en: "While we decide, I'll …", vi: "Trong lúc chúng ta quyết định, tôi sẽ …" },
    ],
    sampleEn:
      "About 5% of checkout requests are returning 500 errors since last night's release. We have two options: turning off the discount feature flag, or rolling back the whole release. Do you know whether the rollback would affect the database migration that already ran? While we decide, I'll pull the error logs to confirm the flag is the cause.",
    sampleVi:
      "Khoảng 5% yêu cầu thanh toán trả lỗi 500 kể từ bản phát hành tối qua. Chúng ta có hai lựa chọn: tắt feature flag mã giảm giá, hoặc rollback toàn bộ bản phát hành. Chị có biết rollback có ảnh hưởng đến migration database đã chạy không? Trong lúc chúng ta quyết định, tôi sẽ lấy log lỗi để xác nhận flag có phải nguyên nhân không.",
    keyPoints: [
      { id: "report-5xx", vi: "Báo khoảng 5% yêu cầu thanh toán trả lỗi 500 sau bản phát hành" },
      { id: "two-options", vi: "Nêu hai lựa chọn: tắt feature flag hoặc rollback toàn bộ" },
      { id: "ask-migration-impact", vi: "Hỏi rollback có ảnh hưởng migration đã chạy không" },
      { id: "check-logs-meanwhile", vi: "Trong lúc chờ sẽ lấy log để xác nhận nguyên nhân" },
    ],
    retryPromptVi:
      "Luyện lại, lần này sự cố là thông báo đẩy gửi trùng cho người dùng iOS sau bản backend mới, lựa chọn là tắt flag hoặc rollback, bạn hỏi anh trưởng nhóm DevOps xem rollback có mất bao lâu, và nói qua cuộc họp khẩn.",
  },
  {
    id: "l4-release-4-decline-friday-evening-deploy",
    level: 4,
    topic: "release",
    order: 4,
    titleVi: "Từ chối deploy tối thứ Sáu và đề xuất lịch khác",
    contextVi:
      "Lúc 4 giờ chiều thứ Sáu, PM Cường nhắn: \"Deploy tính năng mã giảm giá lên production luôn nhé, khách hàng đang chờ.\" Bạn biết bản này có thay đổi database migration, chưa chạy thử đầy đủ trên staging, và sau 6 giờ chiều cả nhóm nghỉ nên không ai theo dõi nếu có sự cố. Bạn không muốn gây xung đột.",
    taskVi:
      "Trả lời Cường bằng tiếng Anh: hiểu nhu cầu của khách, nói thẳng bạn không muốn deploy lúc này kèm lý do rủi ro, đề xuất lịch deploy thay thế cụ thể, và hỏi Cường có đồng ý không.",
    phrases: [
      { en: "I understand the customer is waiting.", vi: "Tôi hiểu khách hàng đang chờ." },
      { en: "I'd rather not deploy …, because …", vi: "Tôi không muốn deploy …, vì …" },
      { en: "If something goes wrong, …", vi: "Nếu có sự cố, …" },
      { en: "Would Monday morning work for you?", vi: "Sáng thứ Hai có được không anh?" },
    ],
    sampleEn:
      "I understand the customer is waiting, Cuong. But I'd rather not deploy this on a Friday evening, because it includes a database migration we haven't fully tested on staging. If something goes wrong, nobody will be around to fix it over the weekend. Would Monday morning work for you? I can finish the staging tests today so we're ready.",
    sampleVi:
      "Tôi hiểu khách hàng đang chờ, anh Cường. Nhưng tôi không muốn deploy vào tối thứ Sáu, vì bản này có database migration mà chúng ta chưa test đầy đủ trên staging. Nếu có sự cố, sẽ không có ai ở đây để sửa trong cuối tuần. Sáng thứ Hai có được không anh? Tôi có thể hoàn thành test trên staging trong hôm nay để sẵn sàng.",
    keyPoints: [
      { id: "understand-need", vi: "Thể hiện hiểu khách hàng đang chờ" },
      { id: "reason-migration-untested", vi: "Lý do: có migration chưa test đầy đủ trên staging" },
      { id: "reason-weekend-risk", vi: "Rủi ro: nếu có sự cố cuối tuần không có ai xử lý" },
      { id: "propose-monday", vi: "Đề xuất deploy sáng thứ Hai và hỏi PM có đồng ý không" },
      { id: "finish-staging-today", vi: "Hứa hoàn thành test staging trong hôm nay" },
    ],
    retryPromptVi:
      "Luyện lại, lần này người nhờ là giám đốc sản phẩm muốn phát hành bản iOS lên App Store lúc 11 giờ đêm trước ngày lễ, bạn đề xuất sáng hôm sau lúc 9 giờ, lý do là chưa có người trực, và bạn nói qua tin nhắn ngắn.",
  },
  {
    id: "l4-release-5-staging-migration-failed-blocks-release",
    level: 4,
    topic: "release",
    order: 5,
    titleVi: "Báo migration thất bại trên staging làm chậm phát hành",
    contextVi:
      "Bạn chạy database migration của bản phát hành ngày mai trên staging và nó dừng giữa chừng ở bước thêm chỉ mục cho bảng orders (khoảng 8 triệu dòng), với lỗi lock timeout. Dữ liệu staging có vẻ vẫn nguyên vẹn nhưng bạn chưa xác minh. Bạn chưa biết liệu production cũng sẽ gặp lỗi tương tự. Cả QA lẫn PM đều đang chờ trong kênh phát hành.",
    taskVi:
      "Đăng tin trong kênh phát hành bằng tiếng Anh cho QA và PM: báo chuyện gì đã xảy ra, ảnh hưởng đến kế hoạch phát hành ngày mai, điều bạn đã biết và chưa biết, bước tiếp theo, và hẹn lúc cập nhật. Bạn tự quyết cấu trúc tin nhắn.",
    phrases: [
      { en: "The migration failed on staging.", vi: "Migration đã thất bại trên staging." },
      { en: "This puts tomorrow's release at risk.", vi: "Việc này đặt bản phát hành ngày mai vào rủi ro." },
      { en: "What I know so far is …", vi: "Điều tôi biết cho đến giờ là …" },
      { en: "What I don't know yet is …", vi: "Điều tôi chưa biết là …" },
      { en: "Next, I'll …", vi: "Tiếp theo, tôi sẽ …" },
    ],
    sampleEn:
      "The migration failed on staging at the index step on the orders table with a lock timeout. This puts tomorrow's release at risk, so QA, please hold off on regression testing for now. What I know so far is that the data looks intact. What I don't know yet is whether production will fail the same way. Next, I'll rerun it with a longer timeout, and I'll update this channel at 5 p.m.",
    sampleVi:
      "Migration đã thất bại trên staging ở bước tạo chỉ mục cho bảng orders với lỗi lock timeout. Việc này đặt bản phát hành ngày mai vào rủi ro, nên QA hãy tạm hoãn kiểm thử hồi quy. Điều tôi biết cho đến giờ là dữ liệu có vẻ nguyên vẹn. Điều tôi chưa biết là production có lỗi giống vậy không. Tiếp theo, tôi sẽ chạy lại với timeout dài hơn và cập nhật kênh này lúc 5 giờ chiều.",
    keyPoints: [
      { id: "what-happened", vi: "Migration thất bại trên staging ở bước tạo chỉ mục bảng orders, lỗi lock timeout" },
      { id: "release-impact", vi: "Ảnh hưởng: bản phát hành ngày mai có rủi ro, QA tạm hoãn kiểm thử hồi quy" },
      { id: "known-unknown", vi: "Biết: dữ liệu có vẻ nguyên vẹn. Chưa biết: production có lỗi tương tự không" },
      { id: "next-step-rerun", vi: "Bước tiếp theo: chạy lại với timeout dài hơn" },
      { id: "update-5pm", vi: "Hẹn cập nhật kênh lúc 5 giờ chiều" },
    ],
    retryPromptVi:
      "Luyện lại, lần này job tạo dữ liệu chạy trong pipeline CI bị lỗi hết bộ nhớ khi build bản Android phát hành, kế hoạch phát hành là sáng mai, bạn báo trong cuộc họp khẩn 10 phút với PM và tech lead, và hẹn cập nhật sau 2 tiếng.",
  },
  {
    id: "l4-release-6-play-console-microphone-permission-rejected",
    level: 4,
    topic: "release",
    order: 6,
    titleVi: "Báo PM bản Android bị Play Console từ chối vì quyền micro",
    contextVi:
      "Bạn nộp bản cập nhật của ứng dụng ghi chú giọng nói lên Google Play Console. Sau 1 ngày, bản bị từ chối với thông báo mơ hồ về \"khai báo quyền microphone chưa phù hợp\". Chiến dịch quảng bá của PM Phương bắt đầu thứ Hai tuần sau. Bạn cần xem lại biểu mẫu khai báo dữ liệu và có thể phải kháng nghị, nhưng thời gian Google xử lý không ai biết trước.",
    taskVi:
      "Cập nhật cho PM Phương bằng tiếng Anh (không rành kỹ thuật): nói tình trạng, điều bạn chưa biết, đề xuất bạn sẽ làm gì và cần Phương hỗ trợ gì, nói rõ rủi ro với chiến dịch thứ Hai, và hẹn lúc báo lại.",
    phrases: [
      { en: "The update was rejected by …", vi: "Bản cập nhật bị … từ chối." },
      { en: "I'm not sure how long … will take.", vi: "Tôi không chắc … sẽ mất bao lâu." },
      { en: "It may affect …", vi: "Điều này có thể ảnh hưởng đến …" },
      { en: "Could you help me …?", vi: "Chị giúp tôi … được không?" },
    ],
    sampleEn:
      "The update was rejected by Google Play because of our microphone permission declaration. I'm not sure how long a review will take after we resubmit, so it may affect Monday's campaign. Today I'll fix the data safety form and send an appeal. Could you help me confirm what the app does with the voice recordings, so my answer is accurate? I'll update you by tomorrow morning.",
    sampleVi:
      "Bản cập nhật bị Google Play từ chối vì khai báo quyền microphone của chúng ta. Tôi không chắc việc duyệt lại sẽ mất bao lâu sau khi nộp lại, nên điều này có thể ảnh hưởng đến chiến dịch thứ Hai. Hôm nay tôi sẽ sửa biểu mẫu an toàn dữ liệu và gửi kháng nghị. Chị giúp tôi xác nhận ứng dụng xử lý các bản ghi âm giọng nói thế nào được không, để câu trả lời của tôi chính xác? Tôi sẽ cập nhật cho chị trước sáng mai.",
    keyPoints: [
      { id: "rejected-reason", vi: "Bản bị Google Play từ chối vì khai báo quyền microphone" },
      { id: "unknown-review-time", vi: "Chưa biết thời gian duyệt lại, có thể ảnh hưởng chiến dịch thứ Hai" },
      { id: "my-action", vi: "Hôm nay sửa biểu mẫu an toàn dữ liệu và gửi kháng nghị" },
      { id: "ask-pm-help", vi: "Nhờ PM xác nhận cách ứng dụng dùng bản ghi âm" },
      { id: "update-tomorrow", vi: "Hẹn cập nhật trước sáng mai" },
    ],
    retryPromptVi:
      "Luyện lại, lần này App Store từ chối bản iOS vì mô tả quyền camera chưa rõ, người nhận là khách hàng nội bộ bên marketing, ngày ra mắt là thứ Tư, và bạn chỉ có thể hẹn cập nhật vào 10 giờ sáng mai.",
  },
];
