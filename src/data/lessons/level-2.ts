import type { Exercise } from "../types";

export const LEVEL_2_EXERCISES: Exercise[] = [
  // ───────────── standup ─────────────
  {
    id: "l2-standup-1-yesterday-password-reset",
    level: 2,
    topic: "standup",
    order: 1,
    titleVi: "Báo việc hôm qua với khung Yesterday I finished",
    contextVi:
      "Sáng nay nhóm web họp stand-up qua Zoom. Hôm qua bạn đã làm xong form đặt lại mật khẩu (password reset form) cho trang đăng nhập và đã viết unit test cho nó.",
    taskVi:
      "Dùng khung \"Yesterday I finished … and I wrote …\". Điền … bằng việc đã xong (the password reset form) và thứ bạn đã viết (unit tests for it).",
    phrases: [
      { en: "Yesterday I finished … and I wrote …", vi: "Hôm qua tôi đã hoàn thành … và tôi đã viết …" },
      { en: "the password reset form", vi: "form đặt lại mật khẩu" },
      { en: "unit tests", vi: "bài kiểm thử đơn vị (unit test)" },
    ],
    sampleEn: "Yesterday I finished the password reset form, and I wrote unit tests for it.",
    sampleVi: "Hôm qua tôi đã hoàn thành form đặt lại mật khẩu và đã viết unit test cho nó.",
    keyPoints: [
      { id: "finished-reset-form", vi: "Đã hoàn thành form đặt lại mật khẩu" },
      { id: "wrote-unit-tests", vi: "Đã viết unit test cho form đó" },
    ],
    retryPromptVi:
      "Nói lại, lần này việc hôm qua là bạn đã deploy trang hồ sơ người dùng lên staging và sửa hai lỗi CSS trên Safari.",
  },
  {
    id: "l2-standup-2-today-plan-jira-ticket",
    level: 2,
    topic: "standup",
    order: 2,
    titleVi: "Nêu kế hoạch hôm nay kèm mã ticket Jira",
    contextVi:
      "Trong stand-up, tech lead hỏi bạn hôm nay làm gì. Bạn sẽ làm ticket SHOP-214 (thêm phân trang cho danh sách đơn hàng) và dự kiến xong trước giờ ăn trưa.",
    taskVi:
      "Dùng khung \"Today I'm working on … and I expect to finish it by …\". Điền tên ticket/việc (SHOP-214, pagination for the order list) và mốc thời gian (lunch).",
    phrases: [
      { en: "Today I'm working on … and I expect to finish it by …", vi: "Hôm nay tôi làm … và dự kiến xong trước …" },
      { en: "pagination", vi: "phân trang" },
      { en: "ticket", vi: "ticket (đầu việc trên Jira)" },
    ],
    sampleEn: "Today I'm working on SHOP-214, pagination for the order list, and I expect to finish it by lunch.",
    sampleVi: "Hôm nay tôi làm SHOP-214, phân trang cho danh sách đơn hàng, và dự kiến xong trước bữa trưa.",
    keyPoints: [
      { id: "working-on-shop-214", vi: "Hôm nay làm ticket SHOP-214 (phân trang danh sách đơn hàng)" },
      { id: "finish-by-lunch", vi: "Dự kiến xong trước giờ ăn trưa" },
    ],
    retryPromptVi:
      "Nói lại với việc khác: ticket APP-88 (thêm quyền camera cho ứng dụng iOS), dự kiến xong trước 3 giờ chiều.",
  },
  {
    id: "l2-standup-3-blocked-by-staging-database",
    level: 2,
    topic: "standup",
    order: 3,
    titleVi: "Báo bị chặn vì môi trường staging",
    contextVi:
      "Bạn đang làm tính năng xuất báo cáo, nhưng database trên staging đang không chạy migration được nên bạn không thể test. Đồng nghiệp backend tên Minh đang xử lý. Bạn báo trong stand-up.",
    taskVi:
      "Dùng khung \"I'm blocked by … because …\". Điền thứ đang chặn bạn (the staging database) và lý do (the migration keeps failing, so I can't test).",
    phrases: [
      { en: "I'm blocked by … because …", vi: "Tôi đang bị chặn bởi … vì …" },
      { en: "the migration keeps failing", vi: "migration cứ bị lỗi" },
      { en: "Minh is looking into it.", vi: "Minh đang xem xét việc này." },
    ],
    sampleEn: "I'm blocked by the staging database because the migration keeps failing. Minh is looking into it.",
    sampleVi: "Tôi đang bị chặn bởi database trên staging vì migration cứ bị lỗi. Minh đang xem xét việc này.",
    keyPoints: [
      { id: "blocked-by-staging-db", vi: "Bị chặn bởi database trên staging" },
      { id: "migration-failing", vi: "Lý do: migration liên tục lỗi nên không test được" },
      { id: "minh-investigating", vi: "Minh đang xử lý" },
    ],
    retryPromptVi:
      "Nói lại, lần này bạn bị chặn bởi một design chưa được duyệt (the design for the settings screen) vì designer chưa trả lời, và chị Lan (PM) đang nhắc designer.",
  },
  {
    id: "l2-standup-4-migration-progress-percent",
    level: 2,
    topic: "standup",
    order: 4,
    titleVi: "Báo tiến độ migration theo phần trăm",
    contextVi:
      "Bạn đang chuyển dữ liệu người dùng sang schema mới. Đến giờ đã chuyển được khoảng 60% bản ghi, và bạn nghĩ sẽ xong vào thứ Năm. PM hỏi bạn tiến độ.",
    taskVi:
      "Dùng khung \"The migration is about … percent done, and I should finish by …\". Điền 60 và thứ Năm.",
    phrases: [
      { en: "The migration is about … percent done, and I should finish by …", vi: "Migration xong khoảng … phần trăm, và tôi sẽ xong trước …" },
      { en: "on track", vi: "đúng tiến độ" },
    ],
    sampleEn: "The migration is about sixty percent done, and I should finish by Thursday. We are on track.",
    sampleVi: "Migration xong khoảng sáu mươi phần trăm, và tôi sẽ xong trước thứ Năm. Chúng ta đang đúng tiến độ.",
    keyPoints: [
      { id: "sixty-percent", vi: "Migration đã xong khoảng 60%" },
      { id: "finish-thursday", vi: "Dự kiến xong trước thứ Năm" },
    ],
    retryPromptVi:
      "Nói lại với số liệu mới: việc tối ưu truy vấn xong khoảng 30%, bạn sẽ xong trước thứ Hai tuần sau, và bạn nói thêm là hơi trễ so với kế hoạch (a little behind schedule).",
  },
  {
    id: "l2-standup-5-ask-teammate-for-help-cors",
    level: 2,
    topic: "standup",
    order: 5,
    titleVi: "Nhờ đồng nghiệp giúp debug lỗi CORS",
    contextVi:
      "Frontend của bạn gọi API trên staging nhưng trình duyệt báo lỗi CORS. Bạn đã thử thêm header Access-Control-Allow-Origin ở proxy local nhưng vẫn lỗi. Bạn muốn nhờ Hùng (backend) xem giúp trong stand-up.",
    taskVi:
      "Dùng khung \"Could you help me with …? I've already tried …\". Tự điền vấn đề (a CORS error on staging) và việc bạn đã thử (adding the header in my local proxy).",
    phrases: [
      { en: "Could you help me with …? I've already tried …", vi: "Bạn giúp tôi … được không? Tôi đã thử …" },
      { en: "CORS error", vi: "lỗi CORS" },
      { en: "after the meeting", vi: "sau cuộc họp" },
    ],
    sampleEn: "Hung, could you help me with a CORS error on staging? I've already tried adding the header in my local proxy.",
    sampleVi: "Hùng, bạn giúp tôi với lỗi CORS trên staging được không? Tôi đã thử thêm header trong proxy local rồi.",
    keyPoints: [
      { id: "ask-help-cors", vi: "Nhờ giúp xử lý lỗi CORS trên staging" },
      { id: "already-tried-header", vi: "Đã thử thêm header ở proxy local" },
    ],
    retryPromptVi:
      "Nói lại, lần này nhờ chị Thu (DevOps) giúp lỗi build CI bị timeout, và bạn đã thử chạy lại pipeline hai lần.",
  },
  {
    id: "l2-standup-6-ios-sdk-update-status-to-pm",
    level: 2,
    topic: "standup",
    order: 6,
    titleVi: "Tổng hợp stand-up của dev iOS về cập nhật SDK",
    contextVi:
      "Bạn là dev iOS của ứng dụng đặt phòng. Hôm qua bạn đã cập nhật SDK thanh toán lên phiên bản mới. Hôm nay bạn sẽ test luồng thanh toán trên iPhone thật. Bạn đang bị chặn vì chưa có tài khoản sandbox, và dự kiến xong vào thứ Sáu.",
    taskVi:
      "Nói bằng tiếng Anh với PM, dùng khung \"Yesterday I …, today I'm …, and I'm blocked by … \". Điền: đã cập nhật SDK thanh toán, hôm nay test trên iPhone thật, bị chặn vì chưa có tài khoản sandbox.",
    phrases: [
      { en: "Yesterday I …, today I'm …, and I'm blocked by …", vi: "Hôm qua tôi …, hôm nay tôi …, và tôi bị chặn bởi …" },
      { en: "payment SDK", vi: "SDK thanh toán" },
      { en: "sandbox account", vi: "tài khoản sandbox" },
    ],
    sampleEn: "Yesterday I updated the payment SDK, today I'm testing the checkout flow on a real iPhone, and I'm blocked by the missing sandbox account.",
    sampleVi: "Hôm qua tôi đã cập nhật SDK thanh toán, hôm nay tôi test luồng thanh toán trên iPhone thật, và tôi bị chặn vì thiếu tài khoản sandbox.",
    keyPoints: [
      { id: "updated-payment-sdk", vi: "Hôm qua đã cập nhật SDK thanh toán" },
      { id: "testing-on-iphone", vi: "Hôm nay test luồng thanh toán trên iPhone thật" },
      { id: "blocked-sandbox-account", vi: "Bị chặn vì chưa có tài khoản sandbox" },
    ],
    retryPromptVi:
      "Nói lại với vai dev Android: hôm qua bạn sửa lỗi đăng nhập, hôm nay bạn chuẩn bị bản build cho Play Console, và bạn bị chặn vì chưa có file keystore.",
  },

  // ───────────── qa ─────────────
  {
    id: "l2-qa-1-bug-happens-when-rotating-screen",
    level: 2,
    topic: "qa",
    order: 1,
    titleVi: "Mô tả lỗi xảy ra khi xoay màn hình",
    contextVi:
      "QA hỏi bạn lỗi trên Android là lỗi gì. Ứng dụng bị đóng đột ngột (crash) mỗi khi người dùng xoay màn hình ở trang giỏ hàng.",
    taskVi:
      "Dùng khung \"The bug happens when …\". Điền … bằng hành động gây lỗi (the user rotates the screen on the cart page).",
    phrases: [
      { en: "The bug happens when …", vi: "Lỗi xảy ra khi …" },
      { en: "rotates the screen", vi: "xoay màn hình" },
      { en: "the app crashes", vi: "ứng dụng bị crash" },
    ],
    sampleEn: "The bug happens when the user rotates the screen on the cart page, and the app crashes.",
    sampleVi: "Lỗi xảy ra khi người dùng xoay màn hình ở trang giỏ hàng, và ứng dụng bị crash.",
    keyPoints: [
      { id: "trigger-rotate-screen", vi: "Lỗi xảy ra khi xoay màn hình ở trang giỏ hàng" },
      { id: "app-crashes", vi: "Kết quả là ứng dụng bị crash" },
    ],
    retryPromptVi:
      "Nói lại với lỗi khác trên iOS: ứng dụng bị treo khi người dùng bấm nút Pay hai lần liên tiếp ở trang thanh toán.",
  },
  {
    id: "l2-qa-2-reproduce-on-chrome-not-safari",
    level: 2,
    topic: "qa",
    order: 2,
    titleVi: "Nói rõ lỗi tái hiện được trên trình duyệt nào",
    contextVi:
      "QA báo nút Submit của form liên hệ không bấm được. Bạn thử thì thấy lỗi chỉ xảy ra trên Safari 17, còn Chrome thì bình thường.",
    taskVi:
      "Dùng khung \"I can reproduce it on … but not on …\". Điền Safari 17 và Chrome, sau đó thêm một câu ngắn hỏi QA dùng trình duyệt nào.",
    phrases: [
      { en: "I can reproduce it on … but not on …", vi: "Tôi tái hiện được lỗi trên … nhưng không trên …" },
      { en: "Which browser are you using?", vi: "Bạn đang dùng trình duyệt nào?" },
    ],
    sampleEn: "I can reproduce it on Safari 17 but not on Chrome. Which browser are you using?",
    sampleVi: "Tôi tái hiện được lỗi trên Safari 17 nhưng không trên Chrome. Bạn đang dùng trình duyệt nào?",
    keyPoints: [
      { id: "repro-safari-only", vi: "Tái hiện được trên Safari 17, không trên Chrome" },
      { id: "ask-browser", vi: "Hỏi QA đang dùng trình duyệt nào" },
    ],
    retryPromptVi:
      "Nói lại: lỗi chỉ tái hiện trên Android 12 nhưng không trên Android 14, và bạn hỏi QA đang dùng thiết bị nào.",
  },
  {
    id: "l2-qa-3-steps-to-reproduce-microphone-permission",
    level: 2,
    topic: "qa",
    order: 3,
    titleVi: "Đọc các bước tái hiện lỗi quyền microphone",
    contextVi:
      "Ứng dụng gọi video bị im lặng khi người dùng từ chối quyền microphone. Bạn gửi các bước tái hiện cho QA trong Slack: mở ứng dụng, bấm nút Call, từ chối quyền microphone, rồi thấy màn hình đen.",
    taskVi:
      "Dùng khung \"First, I …. Then I …. Finally, I see …\". Điền các bước: open the app, tap Call, deny microphone access; kết quả: a black screen.",
    phrases: [
      { en: "First, I …. Then I …. Finally, I see …", vi: "Đầu tiên, tôi …. Sau đó tôi …. Cuối cùng, tôi thấy …" },
      { en: "deny microphone access", vi: "từ chối quyền microphone" },
      { en: "a black screen", vi: "một màn hình đen" },
    ],
    sampleEn: "First, I open the app and tap Call. Then I deny microphone access. Finally, I see a black screen.",
    sampleVi: "Đầu tiên, tôi mở ứng dụng và bấm Call. Sau đó tôi từ chối quyền microphone. Cuối cùng, tôi thấy một màn hình đen.",
    keyPoints: [
      { id: "open-app-tap-call", vi: "Mở ứng dụng và bấm Call" },
      { id: "deny-microphone", vi: "Từ chối quyền microphone" },
      { id: "black-screen-result", vi: "Kết quả là màn hình đen" },
    ],
    retryPromptVi:
      "Nói lại với lỗi push notification: mở ứng dụng, tắt quyền notification, đặt đơn hàng, và kết quả là không nhận được thông báo xác nhận.",
  },
  {
    id: "l2-qa-4-ask-qa-for-logs-and-build",
    level: 2,
    topic: "qa",
    order: 4,
    titleVi: "Hỏi QA thêm thông tin về bản build và log",
    contextVi:
      "QA báo trong Jira là \"deep link không mở đúng trang\" nhưng không ghi bản build, cũng không đính kèm log. Bạn cần hỏi thêm trước khi điều tra.",
    taskVi:
      "Dùng khung \"Could you tell me … and send me …?\". Hỏi QA đang dùng bản build nào (which build you tested) và nhờ gửi log (the logs).",
    phrases: [
      { en: "Could you tell me … and send me …?", vi: "Bạn cho tôi biết … và gửi tôi … được không?" },
      { en: "which build you tested", vi: "bạn đã test bản build nào" },
      { en: "the logs", vi: "các file log (nhật ký)" },
    ],
    sampleEn: "Could you tell me which build you tested and send me the logs? That will help me find the cause faster.",
    sampleVi: "Bạn cho tôi biết bạn đã test bản build nào và gửi tôi log được không? Việc đó sẽ giúp tôi tìm nguyên nhân nhanh hơn.",
    keyPoints: [
      { id: "ask-build-version", vi: "Hỏi QA đã test bản build nào" },
      { id: "ask-for-logs", vi: "Nhờ QA gửi log" },
    ],
    retryPromptVi:
      "Nói lại với dữ kiện khác: hỏi QA lỗi xảy ra trên môi trường nào (staging hay production) và nhờ gửi ảnh chụp màn hình (a screenshot).",
  },
  {
    id: "l2-qa-5-severity-of-checkout-bug",
    level: 2,
    topic: "qa",
    order: 5,
    titleVi: "Đánh giá mức độ nghiêm trọng của lỗi thanh toán",
    contextVi:
      "QA hỏi lỗi thanh toán thẻ trên trang checkout nghiêm trọng đến mức nào. Khoảng 8% người dùng bị trừ tiền hai lần. Bạn cho rằng đây là lỗi nghiêm trọng và cần sửa ngay hôm nay.",
    taskVi:
      "Dùng khung \"This is a … bug because …\". Tự chọn mức độ (critical) và nêu lý do (some users are charged twice), rồi nói bạn sẽ làm gì tiếp.",
    phrases: [
      { en: "This is a … bug because …", vi: "Đây là lỗi … vì …" },
      { en: "charged twice", vi: "bị trừ tiền hai lần" },
      { en: "fix it today", vi: "sửa nó trong hôm nay" },
    ],
    sampleEn: "This is a critical bug because some users are charged twice. I will fix it today.",
    sampleVi: "Đây là lỗi nghiêm trọng vì một số người dùng bị trừ tiền hai lần. Tôi sẽ sửa nó trong hôm nay.",
    keyPoints: [
      { id: "critical-severity", vi: "Đánh giá đây là lỗi nghiêm trọng (critical)" },
      { id: "charged-twice-reason", vi: "Lý do: một số người dùng bị trừ tiền hai lần" },
      { id: "fix-today", vi: "Sẽ sửa trong hôm nay" },
    ],
    retryPromptVi:
      "Nói lại với lỗi nhẹ: một biểu tượng bị lệch vài pixel trên trang cài đặt, đánh giá là low severity vì không ảnh hưởng chức năng, và bạn sẽ sửa trong sprint sau.",
  },
  {
    id: "l2-qa-6-duplicate-queue-messages-staging",
    level: 2,
    topic: "qa",
    order: 6,
    titleVi: "Tổng hợp báo lỗi hàng đợi gửi trùng email",
    contextVi:
      "Bạn là dev backend (Node.js). QA phát hiện trên staging, mỗi đơn hàng gửi hai email xác nhận. Bạn kiểm tra thì thấy một message trong queue bị xử lý hai lần khi worker khởi động lại. Bạn trả lời QA trong Slack.",
    taskVi:
      "Dùng khung \"I can reproduce it when …, and the cause is …\". Điền: the worker restarts; a message is processed twice. Có thể thêm một câu về việc bạn sẽ sửa.",
    phrases: [
      { en: "I can reproduce it when …, and the cause is …", vi: "Tôi tái hiện được khi …, và nguyên nhân là …" },
      { en: "the worker restarts", vi: "worker khởi động lại" },
      { en: "processed twice", vi: "bị xử lý hai lần" },
    ],
    sampleEn: "I can reproduce it when the worker restarts, and the cause is that one message is processed twice. I'll add a fix today.",
    sampleVi: "Tôi tái hiện được khi worker khởi động lại, và nguyên nhân là một message bị xử lý hai lần. Tôi sẽ thêm bản sửa trong hôm nay.",
    keyPoints: [
      { id: "repro-worker-restart", vi: "Tái hiện được khi worker khởi động lại" },
      { id: "cause-message-twice", vi: "Nguyên nhân: một message bị xử lý hai lần" },
      { id: "will-fix", vi: "Sẽ sửa trong hôm nay" },
    ],
    retryPromptVi:
      "Nói lại với lỗi cache: trên staging người dùng thấy giá cũ vì cache chưa được xóa sau khi cập nhật sản phẩm, và bạn sẽ sửa trước ngày mai.",
  },

  // ───────────── review ─────────────
  {
    id: "l2-review-1-open-pr-pagination",
    level: 2,
    topic: "review",
    order: 1,
    titleVi: "Giới thiệu pull request mới với tech lead",
    contextVi:
      "Bạn vừa mở một pull request thêm phân trang cho API danh sách khách hàng. Bạn nhắn tech lead trong Slack để báo và nhờ review.",
    taskVi:
      "Dùng khung \"I've opened a pull request that …\". Điền … bằng nội dung PR (adds pagination to the customer list API).",
    phrases: [
      { en: "I've opened a pull request that …", vi: "Tôi vừa mở một pull request để …" },
      { en: "adds pagination", vi: "thêm phân trang" },
      { en: "when you have time", vi: "khi bạn rảnh" },
    ],
    sampleEn: "I've opened a pull request that adds pagination to the customer list API. Could you review it when you have time?",
    sampleVi: "Tôi vừa mở một pull request thêm phân trang cho API danh sách khách hàng. Bạn review giúp khi rảnh được không?",
    keyPoints: [
      { id: "pr-adds-pagination", vi: "PR thêm phân trang cho API danh sách khách hàng" },
      { id: "ask-review", vi: "Nhờ review khi tiện" },
    ],
    retryPromptVi:
      "Nói lại với PR khác: PR sửa lỗi kéo-để-làm-mới (pull to refresh) trên Android, gửi cho đồng nghiệp tên Nam, và nhờ review trước chiều nay.",
  },
  {
    id: "l2-review-2-ask-reviewer-to-focus",
    level: 2,
    topic: "review",
    order: 2,
    titleVi: "Nhờ reviewer tập trung vào phần quan trọng",
    contextVi:
      "PR của bạn thay đổi 25 file, nhưng chỉ có logic refresh token trong file auth.ts là phần rủi ro nhất. Bạn muốn reviewer xem kỹ phần đó trước.",
    taskVi:
      "Dùng khung \"Could you take a look at …? I'm not sure about …\". Điền: the refresh token logic in auth.ts; the error handling.",
    phrases: [
      { en: "Could you take a look at …? I'm not sure about …", vi: "Bạn xem giúp … được không? Tôi chưa chắc về …" },
      { en: "refresh token logic", vi: "phần logic của refresh token" },
      { en: "error handling", vi: "xử lý lỗi" },
    ],
    sampleEn: "Could you take a look at the refresh token logic in auth.ts? I'm not sure about the error handling.",
    sampleVi: "Bạn xem giúp logic refresh token trong auth.ts được không? Tôi chưa chắc về phần xử lý lỗi.",
    keyPoints: [
      { id: "focus-refresh-token", vi: "Nhờ xem kỹ logic refresh token trong auth.ts" },
      { id: "unsure-error-handling", vi: "Nói rõ mình chưa chắc về phần xử lý lỗi" },
    ],
    retryPromptVi:
      "Nói lại với dữ kiện khác: nhờ xem kỹ câu truy vấn SQL trong file orders.py, và bạn chưa chắc về index của bảng.",
  },
  {
    id: "l2-review-3-suggest-rename-politely",
    level: 2,
    topic: "review",
    order: 3,
    titleVi: "Góp ý đổi tên biến một cách lịch sự",
    contextVi:
      "Khi review PR của đồng nghiệp tên Linh, bạn thấy biến tên là \"data2\" trong hàm tính phí vận chuyển. Bạn muốn góp ý đổi tên cho dễ hiểu, nhưng giữ giọng lịch sự.",
    taskVi:
      "Dùng khung \"I'd suggest … because …\". Điền: renaming data2 to shippingFee; it makes the code easier to read.",
    phrases: [
      { en: "I'd suggest … because …", vi: "Tôi đề nghị … vì …" },
      { en: "renaming", vi: "đổi tên" },
      { en: "easier to read", vi: "dễ đọc hơn" },
    ],
    sampleEn: "I'd suggest renaming data2 to shippingFee because it makes the code easier to read.",
    sampleVi: "Tôi đề nghị đổi tên data2 thành shippingFee vì như vậy code dễ đọc hơn.",
    keyPoints: [
      { id: "suggest-rename", vi: "Đề nghị đổi tên data2 thành shippingFee" },
      { id: "reason-readability", vi: "Lý do: code dễ đọc hơn" },
    ],
    retryPromptVi:
      "Nói lại với góp ý khác: đề nghị tách hàm dài 120 dòng thành hai hàm nhỏ vì dễ viết test hơn.",
  },
  {
    id: "l2-review-4-reply-after-feedback",
    level: 2,
    topic: "review",
    order: 4,
    titleVi: "Trả lời reviewer sau khi sửa theo góp ý",
    contextVi:
      "Reviewer để lại hai comment trên PR của bạn: thiếu kiểm tra giá trị null và thiếu test cho trường hợp lỗi mạng. Bạn đã sửa cả hai và push commit mới.",
    taskVi:
      "Dùng khung \"Thanks for the feedback. I've updated … and added …\". Điền: the null check; a test for network errors.",
    phrases: [
      { en: "Thanks for the feedback. I've updated … and added …", vi: "Cảm ơn góp ý. Tôi đã cập nhật … và thêm …" },
      { en: "null check", vi: "kiểm tra null" },
      { en: "Please take another look.", vi: "Bạn xem lại giúp tôi nhé." },
    ],
    sampleEn: "Thanks for the feedback. I've updated the null check and added a test for network errors. Please take another look.",
    sampleVi: "Cảm ơn góp ý. Tôi đã cập nhật phần kiểm tra null và thêm test cho lỗi mạng. Bạn xem lại giúp tôi nhé.",
    keyPoints: [
      { id: "thanks-feedback", vi: "Cảm ơn góp ý" },
      { id: "updated-null-check", vi: "Đã cập nhật phần kiểm tra null" },
      { id: "added-network-test", vi: "Đã thêm test cho lỗi mạng" },
    ],
    retryPromptVi:
      "Nói lại với việc khác: bạn đã đổi tên hàm theo góp ý và cập nhật tài liệu README, rồi nhờ reviewer xem lại.",
  },
  {
    id: "l2-review-5-disagree-with-reviewer-politely",
    level: 2,
    topic: "review",
    order: 5,
    titleVi: "Lịch sự không đồng ý với góp ý về cache",
    contextVi:
      "Reviewer đề nghị bạn thêm cache Redis cho một endpoint. Bạn thấy endpoint này chỉ được gọi vài lần mỗi giờ, nên cache chỉ làm code phức tạp thêm. Bạn muốn đề nghị để việc đó lại sau.",
    taskVi:
      "Dùng khung \"I see your point, but I'm not sure … because …. Could we …?\". Điền ý của bạn (a cache is not needed now; the endpoint is rarely called; leave it for a later ticket).",
    phrases: [
      { en: "I see your point, but I'm not sure … because …. Could we …?", vi: "Tôi hiểu ý bạn, nhưng tôi chưa chắc … vì …. Chúng ta có thể … không?" },
      { en: "rarely called", vi: "hiếm khi được gọi" },
      { en: "a later ticket", vi: "một ticket sau" },
    ],
    sampleEn: "I see your point, but I'm not sure we need a cache now because the endpoint is rarely called. Could we leave it for a later ticket?",
    sampleVi: "Tôi hiểu ý bạn, nhưng tôi chưa chắc bây giờ ta cần cache vì endpoint này hiếm khi được gọi. Chúng ta để việc đó cho một ticket sau được không?",
    keyPoints: [
      { id: "acknowledge-point", vi: "Ghi nhận ý kiến của reviewer" },
      { id: "reason-rarely-called", vi: "Lý do: endpoint hiếm khi được gọi" },
      { id: "propose-later-ticket", vi: "Đề nghị để lại cho ticket sau" },
    ],
    retryPromptVi:
      "Nói lại với tình huống khác: reviewer muốn bạn thêm thư viện mới để xử lý ngày giờ, bạn thấy hàm có sẵn là đủ vì chỉ dùng một chỗ, và đề nghị bàn lại nếu cần thêm.",
  },
  {
    id: "l2-review-6-review-css-pr-for-designer",
    level: 2,
    topic: "review",
    order: 6,
    titleVi: "Tổng hợp góp ý PR giao diện với designer",
    contextVi:
      "Bạn review PR của đồng nghiệp frontend cho trang pricing (Next.js). Trên điện thoại, các thẻ giá bị tràn khỏi màn hình ở độ rộng 360px. Designer Mai cũng ở trong luồng review, và bạn muốn góp ý lịch sự, nêu nguyên nhân và đề nghị cách sửa.",
    taskVi:
      "Dùng khung \"Thanks for the PR. I noticed … because …, so I'd suggest …\". Điền: the price cards overflow at 360px; the width is fixed; using a flexible width.",
    phrases: [
      { en: "Thanks for the PR. I noticed … because …, so I'd suggest …", vi: "Cảm ơn về PR. Tôi nhận thấy … vì …, nên tôi đề nghị …" },
      { en: "overflow", vi: "tràn ra ngoài" },
      { en: "a flexible width", vi: "chiều rộng linh hoạt" },
    ],
    sampleEn: "Thanks for the PR. I noticed the price cards overflow at 360px because the width is fixed, so I'd suggest using a flexible width.",
    sampleVi: "Cảm ơn về PR. Tôi nhận thấy các thẻ giá bị tràn ở 360px vì chiều rộng bị cố định, nên tôi đề nghị dùng chiều rộng linh hoạt.",
    keyPoints: [
      { id: "cards-overflow-360", vi: "Các thẻ giá bị tràn ở độ rộng 360px" },
      { id: "cause-fixed-width", vi: "Nguyên nhân: chiều rộng bị cố định" },
      { id: "suggest-flexible-width", vi: "Đề nghị dùng chiều rộng linh hoạt" },
    ],
    retryPromptVi:
      "Nói lại với tình huống khác: PR bằng Python, một vòng lặp gọi database trong mỗi lần lặp nên chạy chậm với 10.000 dòng, và bạn đề nghị truy vấn một lần cho cả danh sách.",
  },

  // ───────────── api ─────────────
  {
    id: "l2-api-1-endpoint-returns-error-when",
    level: 2,
    topic: "api",
    order: 1,
    titleVi: "Mô tả phản hồi lỗi của API cho đồng nghiệp backend",
    contextVi:
      "Khi gọi API tạo đơn hàng với giỏ hàng trống, bạn nhận được mã lỗi 500 thay vì 400. Bạn báo cho Dũng, đồng nghiệp backend.",
    taskVi:
      "Dùng khung \"The API returns … when …\". Điền: a 500 error; the cart is empty.",
    phrases: [
      { en: "The API returns … when …", vi: "API trả về … khi …" },
      { en: "a 500 error", vi: "lỗi 500" },
      { en: "I expected a 400.", vi: "Tôi mong đợi mã 400." },
    ],
    sampleEn: "The API returns a 500 error when the cart is empty. I expected a 400.",
    sampleVi: "API trả về lỗi 500 khi giỏ hàng trống. Tôi mong đợi mã 400.",
    keyPoints: [
      { id: "returns-500", vi: "API trả về lỗi 500" },
      { id: "when-cart-empty", vi: "Xảy ra khi giỏ hàng trống" },
      { id: "expected-400", vi: "Mong đợi mã 400" },
    ],
    retryPromptVi:
      "Nói lại với tình huống khác: API đăng nhập trả về 401 khi mật khẩu đúng nhưng tài khoản chưa được xác thực email, và bạn mong đợi 403.",
  },
  {
    id: "l2-api-2-explain-endpoint-and-payload",
    level: 2,
    topic: "api",
    order: 2,
    titleVi: "Giải thích endpoint và dữ liệu cần gửi",
    contextVi:
      "Một dev mobile mới vào nhóm hỏi cách gọi API tạo lịch hẹn. Endpoint là POST /appointments, body cần có hai trường: userId và startTime theo định dạng ISO 8601.",
    taskVi:
      "Dùng khung \"The endpoint is … and it needs …\". Điền: POST /appointments; userId and startTime in ISO 8601 format.",
    phrases: [
      { en: "The endpoint is … and it needs …", vi: "Endpoint là … và nó cần …" },
      { en: "request body", vi: "body của request" },
      { en: "ISO 8601 format", vi: "định dạng ISO 8601" },
    ],
    sampleEn: "The endpoint is POST /appointments, and it needs userId and startTime in ISO 8601 format in the request body.",
    sampleVi: "Endpoint là POST /appointments, và nó cần userId cùng startTime theo định dạng ISO 8601 trong body của request.",
    keyPoints: [
      { id: "endpoint-post-appointments", vi: "Endpoint là POST /appointments" },
      { id: "needs-userid-starttime", vi: "Cần userId và startTime" },
      { id: "iso-format", vi: "startTime theo định dạng ISO 8601" },
    ],
    retryPromptVi:
      "Nói lại với endpoint khác: GET /orders cần hai tham số query là status và page, và giá trị page bắt đầu từ 1.",
  },
  {
    id: "l2-api-3-rate-limit-429-explanation",
    level: 2,
    topic: "api",
    order: 3,
    titleVi: "Giải thích lỗi 429 do giới hạn tần suất",
    contextVi:
      "Dịch vụ của bạn gọi API bên thứ ba để gửi SMS. Sau vài phút, nó nhận lỗi 429 vì vượt giới hạn 100 request mỗi phút. PM hỏi vì sao một số tin nhắn không được gửi.",
    taskVi:
      "Dùng khung \"We get a 429 error because …, so we will …\". Điền: we send more than 100 requests per minute; add a retry with a delay.",
    phrases: [
      { en: "We get a 429 error because …, so we will …", vi: "Chúng tôi gặp lỗi 429 vì …, nên chúng tôi sẽ …" },
      { en: "rate limit", vi: "giới hạn tần suất" },
      { en: "retry with a delay", vi: "thử lại sau một khoảng chờ" },
    ],
    sampleEn: "We get a 429 error because we send more than 100 requests per minute, so we will add a retry with a delay.",
    sampleVi: "Chúng tôi gặp lỗi 429 vì gửi hơn 100 request mỗi phút, nên chúng tôi sẽ thêm cơ chế thử lại sau một khoảng chờ.",
    keyPoints: [
      { id: "error-429", vi: "Gặp lỗi 429" },
      { id: "cause-over-100-per-minute", vi: "Nguyên nhân: gửi hơn 100 request mỗi phút" },
      { id: "plan-retry-delay", vi: "Sẽ thêm cơ chế thử lại có độ trễ" },
    ],
    retryPromptVi:
      "Nói lại với dữ kiện khác: giới hạn là 20 request mỗi giây, và giải pháp là đưa các request vào queue (put the requests in a queue).",
  },
  {
    id: "l2-api-4-ask-backend-to-add-field",
    level: 2,
    topic: "api",
    order: 4,
    titleVi: "Nhờ backend thêm trường vào phản hồi API",
    contextVi:
      "App mobile cần hiển thị ảnh đại diện của người dùng trong danh sách bình luận, nhưng API hiện chỉ trả về tên. Bạn nhắn đồng nghiệp backend tên Phúc để nhờ thêm trường avatarUrl.",
    taskVi:
      "Dùng khung \"Could we add … to …? We need it for …\". Điền: avatarUrl; the comments response; showing profile pictures in the app.",
    phrases: [
      { en: "Could we add … to …? We need it for …", vi: "Chúng ta có thể thêm … vào … không? Chúng tôi cần nó để …" },
      { en: "the response", vi: "phản hồi (response)" },
      { en: "profile pictures", vi: "ảnh đại diện" },
    ],
    sampleEn: "Phuc, could we add avatarUrl to the comments response? We need it for showing profile pictures in the app.",
    sampleVi: "Phúc, chúng ta có thể thêm avatarUrl vào response của comments không? Chúng tôi cần nó để hiển thị ảnh đại diện trong ứng dụng.",
    keyPoints: [
      { id: "ask-add-avatar-url", vi: "Nhờ thêm trường avatarUrl vào response của comments" },
      { id: "reason-show-pictures", vi: "Lý do: hiển thị ảnh đại diện trong ứng dụng" },
    ],
    retryPromptVi:
      "Nói lại với yêu cầu khác: nhờ thêm trường totalCount vào response của danh sách sản phẩm để hiển thị số trang, gửi cho đồng nghiệp tên Quân.",
  },
  {
    id: "l2-api-5-announce-field-deprecation",
    level: 2,
    topic: "api",
    order: 5,
    titleVi: "Thông báo trường cũ sắp bị ngừng hỗ trợ",
    contextVi:
      "Bạn là dev backend. Trường price trong API sản phẩm sẽ bị ngừng hỗ trợ (deprecated) vào ngày 1 tháng 3. Các nhóm mobile và web cần chuyển sang trường priceAmount. Bạn đăng thông báo vào kênh Slack chung.",
    taskVi:
      "Dùng khung \"The field … will be deprecated on …, so please use … instead\". Tự điền: price; March 1st; priceAmount. Có thể thêm một câu mời mọi người hỏi nếu cần.",
    phrases: [
      { en: "The field … will be deprecated on …, so please use … instead", vi: "Trường … sẽ bị ngừng hỗ trợ vào …, nên hãy dùng … thay thế" },
      { en: "Let me know if you have any questions.", vi: "Cứ hỏi tôi nếu bạn có câu hỏi." },
    ],
    sampleEn: "The field price will be deprecated on March 1st, so please use priceAmount instead. Let me know if you have any questions.",
    sampleVi: "Trường price sẽ bị ngừng hỗ trợ vào ngày 1 tháng 3, nên hãy dùng priceAmount thay thế. Cứ hỏi tôi nếu bạn có câu hỏi.",
    keyPoints: [
      { id: "price-deprecated", vi: "Trường price sẽ bị ngừng hỗ trợ" },
      { id: "date-march-1", vi: "Ngày ngừng hỗ trợ là 1 tháng 3" },
      { id: "use-price-amount", vi: "Hãy dùng priceAmount thay thế" },
    ],
    retryPromptVi:
      "Nói lại với dữ kiện khác: endpoint /v1/users sẽ bị ngừng vào cuối tháng này, nhóm iOS cần chuyển sang /v2/users, và bạn mời mọi người hỏi nếu gặp vấn đề.",
  },
  {
    id: "l2-api-6-oauth-refresh-token-mobile-expired",
    level: 2,
    topic: "api",
    order: 6,
    titleVi: "Tổng hợp giải thích lỗi hết hạn refresh token",
    contextVi:
      "Bạn là dev mobile Android. Người dùng bị đăng xuất sau khoảng một giờ vì access token hết hạn và ứng dụng chưa dùng refresh token để lấy token mới. Bạn báo cho tech lead và nói bạn sẽ gọi endpoint refresh trước khi token hết hạn.",
    taskVi:
      "Dùng khung \"Users are logged out because …, so I will …\". Điền: the access token expires after one hour and the app does not refresh it; call the refresh endpoint before it expires.",
    phrases: [
      { en: "Users are logged out because …, so I will …", vi: "Người dùng bị đăng xuất vì …, nên tôi sẽ …" },
      { en: "access token expires", vi: "access token hết hạn" },
      { en: "refresh endpoint", vi: "endpoint làm mới token" },
    ],
    sampleEn: "Users are logged out because the access token expires after one hour and the app does not refresh it, so I will call the refresh endpoint before it expires.",
    sampleVi: "Người dùng bị đăng xuất vì access token hết hạn sau một giờ và ứng dụng không làm mới nó, nên tôi sẽ gọi endpoint làm mới trước khi nó hết hạn.",
    keyPoints: [
      { id: "users-logged-out", vi: "Người dùng bị đăng xuất" },
      { id: "cause-token-expires", vi: "Nguyên nhân: access token hết hạn sau một giờ và không được làm mới" },
      { id: "plan-call-refresh", vi: "Sẽ gọi endpoint refresh trước khi token hết hạn" },
    ],
    retryPromptVi:
      "Nói lại với tình huống khác (web): người dùng thấy lỗi 401 vì cookie phiên làm việc hết hạn sau 30 phút, và bạn sẽ gia hạn phiên khi người dùng còn thao tác.",
  },

  // ───────────── release ─────────────
  {
    id: "l2-release-1-build-failed-because",
    level: 2,
    topic: "release",
    order: 1,
    titleVi: "Báo build CI bị lỗi và nêu nguyên nhân",
    contextVi:
      "Pipeline CI của dự án web vừa đỏ. Bạn xem log và thấy lỗi do thiếu biến môi trường API_URL trong bước build. Bạn báo vào kênh Slack của nhóm.",
    taskVi:
      "Dùng khung \"The build failed because …\". Điền … bằng nguyên nhân (the API_URL variable is missing). Thêm một câu nói bạn đang sửa.",
    phrases: [
      { en: "The build failed because …", vi: "Build bị lỗi vì …" },
      { en: "environment variable", vi: "biến môi trường" },
      { en: "I'm fixing it now.", vi: "Tôi đang sửa ngay." },
    ],
    sampleEn: "The build failed because the API_URL variable is missing. I'm fixing it now.",
    sampleVi: "Build bị lỗi vì thiếu biến API_URL. Tôi đang sửa ngay.",
    keyPoints: [
      { id: "build-failed", vi: "Build bị lỗi" },
      { id: "cause-missing-api-url", vi: "Nguyên nhân: thiếu biến môi trường API_URL" },
      { id: "fixing-now", vi: "Đang sửa ngay" },
    ],
    retryPromptVi:
      "Nói lại với nguyên nhân khác: build iOS lên TestFlight bị lỗi vì chứng chỉ ký (signing certificate) đã hết hạn, và bạn sẽ nhờ chị Thu gia hạn.",
  },
  {
    id: "l2-release-2-release-plan-with-date",
    level: 2,
    topic: "release",
    order: 2,
    titleVi: "Thông báo kế hoạch phát hành với điều kiện",
    contextVi:
      "Nhóm dự định phát hành tính năng thanh toán bằng ví điện tử vào thứ Ba tuần sau, nhưng cần QA hoàn tất kiểm thử hồi quy trước. Bạn báo PM trong họp.",
    taskVi:
      "Dùng khung \"We plan to release … on … after …\". Điền: the e-wallet payment feature; next Tuesday; QA finishes regression testing.",
    phrases: [
      { en: "We plan to release … on … after …", vi: "Chúng tôi dự định phát hành … vào … sau khi …" },
      { en: "regression testing", vi: "kiểm thử hồi quy" },
      { en: "e-wallet", vi: "ví điện tử" },
    ],
    sampleEn: "We plan to release the e-wallet payment feature next Tuesday, after QA finishes regression testing.",
    sampleVi: "Chúng tôi dự định phát hành tính năng thanh toán bằng ví điện tử vào thứ Ba tuần sau, sau khi QA hoàn tất kiểm thử hồi quy.",
    keyPoints: [
      { id: "release-feature", vi: "Phát hành tính năng thanh toán bằng ví điện tử" },
      { id: "date-next-tuesday", vi: "Vào thứ Ba tuần sau" },
      { id: "condition-regression", vi: "Sau khi QA hoàn tất kiểm thử hồi quy" },
    ],
    retryPromptVi:
      "Nói lại với dữ kiện khác: phát hành tính năng chia sẻ vị trí trên Android vào thứ Năm, sau khi đã được duyệt trên Play Console.",
  },
  {
    id: "l2-release-3-rollback-after-release",
    level: 2,
    topic: "release",
    order: 3,
    titleVi: "Báo đã rollback vì lỗi sau phát hành",
    contextVi:
      "Sau khi deploy bản mới lên production lúc 9 giờ sáng, trang chủ bị lỗi 500 với một số người dùng. Nhóm đã rollback về phiên bản trước. Bạn báo khách hàng nội bộ (nhóm chăm sóc khách hàng).",
    taskVi:
      "Dùng khung \"We rolled back … because …\". Điền: the latest release; the home page returned errors for some users. Thêm câu nói hiện tại mọi thứ đã ổn định.",
    phrases: [
      { en: "We rolled back … because …", vi: "Chúng tôi đã rollback … vì …" },
      { en: "the latest release", vi: "bản phát hành mới nhất" },
      { en: "everything is stable now", vi: "mọi thứ đã ổn định" },
    ],
    sampleEn: "We rolled back the latest release because the home page returned errors for some users. Everything is stable now.",
    sampleVi: "Chúng tôi đã rollback bản phát hành mới nhất vì trang chủ trả về lỗi với một số người dùng. Hiện tại mọi thứ đã ổn định.",
    keyPoints: [
      { id: "rolled-back-release", vi: "Đã rollback bản phát hành mới nhất" },
      { id: "reason-home-page-errors", vi: "Lý do: trang chủ lỗi với một số người dùng" },
      { id: "now-stable", vi: "Hiện tại hệ thống ổn định" },
    ],
    retryPromptVi:
      "Nói lại với dữ kiện khác: bạn tắt feature flag của tính năng tìm kiếm mới thay vì rollback, vì kết quả tìm kiếm bị trống, và báo cho PM.",
  },
  {
    id: "l2-release-4-crash-rate-after-sdk-update",
    level: 2,
    topic: "release",
    order: 4,
    titleVi: "Báo tỷ lệ crash tăng sau khi cập nhật SDK",
    contextVi:
      "Sau khi phát hành phiên bản 4.2 của ứng dụng Android có cập nhật SDK quảng cáo, crash rate tăng từ 0,4% lên 2,1%. Bạn báo tech lead trong họp nhanh.",
    taskVi:
      "Dùng khung \"The crash rate went from … to … after …\". Điền: 0.4 percent; 2.1 percent; the SDK update in version 4.2. Thêm câu nói bạn đang điều tra.",
    phrases: [
      { en: "The crash rate went from … to … after …", vi: "Tỷ lệ crash tăng từ … lên … sau …" },
      { en: "I'm looking into it.", vi: "Tôi đang điều tra." },
    ],
    sampleEn: "The crash rate went from 0.4 percent to 2.1 percent after the SDK update in version 4.2. I'm looking into it.",
    sampleVi: "Tỷ lệ crash tăng từ 0,4% lên 2,1% sau khi cập nhật SDK trong phiên bản 4.2. Tôi đang điều tra.",
    keyPoints: [
      { id: "crash-rate-numbers", vi: "Crash rate tăng từ 0,4% lên 2,1%" },
      { id: "after-sdk-update", vi: "Sau khi cập nhật SDK trong phiên bản 4.2" },
      { id: "investigating", vi: "Đang điều tra" },
    ],
    retryPromptVi:
      "Nói lại với số liệu khác: crash rate trên iOS giảm từ 1,8% xuống 0,3% sau khi sửa lỗi bộ nhớ trong phiên bản 3.9.",
  },
  {
    id: "l2-release-5-hotfix-status-to-pm",
    level: 2,
    topic: "release",
    order: 5,
    titleVi: "Báo tình trạng hotfix cho PM",
    contextVi:
      "Lỗi không gửi được mã OTP đang ảnh hưởng người dùng mới. Bạn đã viết hotfix, nó đang được test trên staging, và bạn dự kiến đưa lên production trước 5 giờ chiều. PM đang chờ cập nhật trong Slack.",
    taskVi:
      "Dùng khung \"The hotfix fixes … and it's on … now. We will deploy it by …\". Tự điền: the OTP bug; staging; 5 p.m.",
    phrases: [
      { en: "The hotfix fixes … and it's on … now. We will deploy it by …", vi: "Hotfix sửa … và hiện nó đang ở … . Chúng tôi sẽ triển khai trước …" },
      { en: "deploy to production", vi: "triển khai lên production" },
    ],
    sampleEn: "The hotfix fixes the OTP bug, and it's on staging now. We will deploy it to production by 5 p.m.",
    sampleVi: "Hotfix sửa lỗi OTP, và hiện nó đang ở staging. Chúng tôi sẽ triển khai lên production trước 5 giờ chiều.",
    keyPoints: [
      { id: "hotfix-fixes-otp", vi: "Hotfix sửa lỗi không gửi được OTP" },
      { id: "currently-on-staging", vi: "Hiện đang ở staging" },
      { id: "deploy-by-5pm", vi: "Sẽ triển khai lên production trước 5 giờ chiều" },
    ],
    retryPromptVi:
      "Nói lại với dữ kiện khác: hotfix sửa lỗi deep link trên iOS, đang chờ Apple duyệt, và dự kiến phát hành sáng mai.",
  },
  {
    id: "l2-release-6-play-console-release-notes-customer",
    level: 2,
    topic: "release",
    order: 6,
    titleVi: "Tổng hợp thông báo bản cập nhật cho khách hàng nội bộ",
    contextVi:
      "Bạn là dev Android. Bản 5.0 của ứng dụng giao hàng vừa được gửi lên Play Console. Phiên bản này sửa lỗi thông báo đẩy (push notification) không hiện trên Android 13 và thêm chế độ tối (dark mode). Bạn viết ghi chú ngắn cho nhóm vận hành, những người không rành kỹ thuật.",
    taskVi:
      "Dùng khung \"Version … is on …. It fixes … and adds …\". Điền: 5.0; Play Console; push notifications on Android 13; dark mode.",
    phrases: [
      { en: "Version … is on …. It fixes … and adds …", vi: "Phiên bản … đang ở …. Nó sửa … và thêm …" },
      { en: "Play Console", vi: "trang quản lý ứng dụng Play Console" },
      { en: "dark mode", vi: "chế độ tối" },
    ],
    sampleEn: "Version 5.0 is on Play Console. It fixes push notifications on Android 13 and adds dark mode.",
    sampleVi: "Phiên bản 5.0 đang ở Play Console. Nó sửa lỗi thông báo đẩy trên Android 13 và thêm chế độ tối.",
    keyPoints: [
      { id: "version-on-play-console", vi: "Phiên bản 5.0 đã có trên Play Console" },
      { id: "fixes-push-android-13", vi: "Sửa lỗi thông báo đẩy trên Android 13" },
      { id: "adds-dark-mode", vi: "Thêm chế độ tối" },
    ],
    retryPromptVi:
      "Nói lại cho bản iOS 5.0 trên TestFlight: nó sửa lỗi đăng nhập bằng Face ID và thêm tính năng theo dõi đơn hàng, gửi cho nhóm chăm sóc khách hàng.",
  },
];
