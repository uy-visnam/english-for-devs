import type { Exercise } from "../types";

export const LEVEL_1_EXERCISES: Exercise[] = [
  // ───────────── standup ─────────────
  {
    id: "l1-standup-1-finished-login-page",
    level: 1,
    topic: "standup",
    order: 1,
    titleVi: "Báo việc đã xong hôm qua",
    contextVi:
      "Sáng nay bạn vào buổi daily stand-up. Đến lượt bạn, bạn muốn nói ngắn gọn rằng hôm qua bạn đã làm xong trang đăng nhập.",
    taskVi:
      "Đọc to câu mẫu bằng tiếng Anh, chậm và rõ. Nhấn nhẹ vào từ \"finished\" và \"yesterday\".",
    phrases: [
      { en: "I finished", vi: "Tôi đã hoàn thành" },
      { en: "the login page", vi: "trang đăng nhập" },
      { en: "yesterday", vi: "hôm qua" },
    ],
    sampleEn: "I finished the login page yesterday.",
    sampleVi: "Hôm qua tôi đã làm xong trang đăng nhập.",
    keyPoints: [
      { id: "finished-task", vi: "Đã hoàn thành việc" },
      { id: "login-page", vi: "Việc đó là trang đăng nhập" },
      { id: "yesterday", vi: "Xong vào hôm qua" },
    ],
    retryPromptVi:
      "Đọc lại với việc khác: bạn đã xong màn hình hồ sơ cá nhân trên iOS, nói \"I finished the profile screen on iOS yesterday.\"",
  },
  {
    id: "l1-standup-2-today-fixing-cart-bug",
    level: 1,
    topic: "standup",
    order: 2,
    titleVi: "Nói kế hoạch làm hôm nay",
    contextVi:
      "Vẫn trong buổi stand-up, trưởng nhóm hỏi bạn hôm nay làm gì. Bạn sẽ sửa lỗi giỏ hàng trên trang thanh toán.",
    taskVi:
      "Đọc to câu mẫu, chú ý rút gọn \"I'm\" nghe tự nhiên và ngắt hơi sau \"Today\".",
    phrases: [
      { en: "Today, I'm", vi: "Hôm nay tôi sẽ" },
      { en: "fixing", vi: "đang sửa" },
      { en: "the cart bug", vi: "lỗi giỏ hàng" },
    ],
    sampleEn: "Today, I'm fixing the cart bug.",
    sampleVi: "Hôm nay tôi sẽ sửa lỗi giỏ hàng.",
    keyPoints: [
      { id: "plan-today", vi: "Nói về kế hoạch hôm nay" },
      { id: "fix-cart-bug", vi: "Việc là sửa lỗi giỏ hàng" },
    ],
    retryPromptVi:
      "Đọc lại với kế hoạch khác: hôm nay bạn viết test cho API thanh toán, nói \"Today, I'm writing tests for the payment API.\"",
  },
  {
    id: "l1-standup-3-blocked-by-schema-change",
    level: 1,
    topic: "standup",
    order: 3,
    titleVi: "Báo đang bị chặn do đổi schema",
    contextVi:
      "Bạn không thể tiếp tục làm màn hình danh sách đơn hàng vì đồng nghiệp backend vừa đổi schema của API. Bạn báo điều này trong stand-up.",
    taskVi:
      "Đọc to câu mẫu. Chú ý phát âm rõ \"blocked\" (âm /t/ cuối) và \"schema\" (/ˈskiːmə/).",
    phrases: [
      { en: "I'm blocked by", vi: "Tôi đang bị chặn bởi" },
      { en: "the API schema change", vi: "việc đổi schema của API" },
    ],
    sampleEn: "I'm blocked by the API schema change.",
    sampleVi: "Tôi đang bị chặn bởi việc đổi schema của API.",
    keyPoints: [
      { id: "blocked", vi: "Đang bị chặn, không làm tiếp được" },
      { id: "schema-change", vi: "Nguyên nhân là việc đổi schema của API" },
    ],
    retryPromptVi:
      "Đọc lại với nguyên nhân khác: bạn đang chờ thiết kế từ designer, nói \"I'm blocked by the missing design files.\"",
  },
  {
    id: "l1-standup-4-need-one-more-day-migration",
    level: 1,
    topic: "standup",
    order: 4,
    titleVi: "Xin thêm một ngày cho database migration",
    contextVi:
      "Việc migrate cơ sở dữ liệu của bạn phức tạp hơn dự kiến. Bạn nói với PM rằng cần thêm một ngày để hoàn tất.",
    taskVi:
      "Đọc to câu mẫu, nhấn vào \"one more day\" để người nghe nắm ngay thời gian cần thêm.",
    phrases: [
      { en: "I need one more day", vi: "Tôi cần thêm một ngày" },
      { en: "for the database migration", vi: "cho việc migrate cơ sở dữ liệu" },
    ],
    sampleEn: "I need one more day for the database migration.",
    sampleVi: "Tôi cần thêm một ngày cho việc migrate cơ sở dữ liệu.",
    keyPoints: [
      { id: "need-more-time", vi: "Cần thêm một ngày" },
      { id: "database-migration", vi: "Cho việc migrate cơ sở dữ liệu" },
    ],
    retryPromptVi:
      "Đọc lại với thời gian khác: bạn cần thêm hai ngày để làm tích hợp thanh toán, nói \"I need two more days for the payment integration.\"",
  },
  {
    id: "l1-standup-5-profile-screen-ready-thursday",
    level: 1,
    topic: "standup",
    order: 5,
    titleVi: "Hẹn thời điểm xong màn hình",
    contextVi:
      "PM hỏi khi nào màn hình hồ sơ trên Android xong để kịp báo cáo với khách hàng nội bộ. Bạn ước tính là chiều thứ Năm.",
    taskVi:
      "Đọc to câu mẫu. Chú ý trọng âm của \"Thursday\" (/ˈθɜːrzdeɪ/) và đọc liền mạch cả câu.",
    phrases: [
      { en: "should be ready by", vi: "dự kiến sẽ xong trước" },
      { en: "Thursday afternoon", vi: "chiều thứ Năm" },
    ],
    sampleEn: "The profile screen should be ready by Thursday afternoon.",
    sampleVi: "Màn hình hồ sơ dự kiến sẽ xong trước chiều thứ Năm.",
    keyPoints: [
      { id: "profile-screen", vi: "Nói về màn hình hồ sơ" },
      { id: "estimate-thursday", vi: "Dự kiến xong trước chiều thứ Năm" },
    ],
    retryPromptVi:
      "Đọc lại với mốc khác: màn hình cài đặt thông báo xong trước thứ Sáu, nói \"The notification settings should be ready by Friday morning.\"",
  },
  {
    id: "l1-standup-6-nightly-import-job-behind",
    level: 1,
    topic: "standup",
    order: 6,
    titleVi: "Báo job nhập dữ liệu ban đêm bị chậm",
    contextVi:
      "Bạn là kỹ sư dữ liệu. Job nhập dữ liệu chạy mỗi đêm hôm nay chạy chậm hơn thường lệ. Bạn báo với tech lead trong buổi họp ngắn.",
    taskVi:
      "Đọc to câu mẫu một cách tự tin. Chú ý đọc rõ \"nightly\" và \"behind schedule\".",
    phrases: [
      { en: "The nightly import job", vi: "Job nhập dữ liệu chạy hằng đêm" },
      { en: "is running behind schedule", vi: "đang chạy trễ so với kế hoạch" },
      { en: "today", vi: "hôm nay" },
    ],
    sampleEn: "The nightly import job is running behind schedule today.",
    sampleVi: "Hôm nay job nhập dữ liệu ban đêm đang chạy trễ.",
    keyPoints: [
      { id: "nightly-job", vi: "Nói về job nhập dữ liệu hằng đêm" },
      { id: "behind-schedule", vi: "Hôm nay đang chạy trễ" },
    ],
    retryPromptVi:
      "Đọc lại với job khác: job gửi email báo cáo chạy chậm, nói \"The weekly report job is running behind schedule today.\"",
  },

  // ───────────── qa ─────────────
  {
    id: "l1-qa-1-android-login-button-crashes",
    level: 1,
    topic: "qa",
    order: 1,
    titleVi: "Báo nút đăng nhập làm app crash",
    contextVi:
      "Bạn đang test và thấy app Android bị đóng đột ngột mỗi khi bấm nút đăng nhập. Bạn nhắn cho developer qua Slack.",
    taskVi:
      "Đọc to câu mẫu, chú ý đọc rõ \"crashes\" (/ˈkræʃɪz/) và nhấn vào \"Android\".",
    phrases: [
      { en: "The login button", vi: "Nút đăng nhập" },
      { en: "crashes", vi: "làm app bị crash" },
      { en: "on Android", vi: "trên Android" },
    ],
    sampleEn: "The login button crashes on Android.",
    sampleVi: "Nút đăng nhập làm app bị crash trên Android.",
    keyPoints: [
      { id: "login-button", vi: "Nút đăng nhập là nơi gây lỗi" },
      { id: "crash-android", vi: "App bị crash trên Android" },
    ],
    retryPromptVi:
      "Đọc lại với lỗi khác: nút thanh toán làm app crash trên iOS, nói \"The checkout button crashes on iOS.\"",
  },
  {
    id: "l1-qa-2-reproduce-on-safari",
    level: 1,
    topic: "qa",
    order: 2,
    titleVi: "Xác nhận tái hiện được lỗi trên Safari",
    contextVi:
      "Developer nói lỗi không xảy ra trên Chrome. Bạn đã thử lại bằng Safari và thấy lỗi xuất hiện, nên bạn trả lời xác nhận.",
    taskVi:
      "Đọc to câu mẫu. Chú ý đọc rõ \"reproduce\" (/ˌriːprəˈdjuːs/) và nhấn vào \"Safari\".",
    phrases: [
      { en: "I can reproduce it", vi: "Tôi tái hiện được lỗi" },
      { en: "on Safari", vi: "trên Safari" },
    ],
    sampleEn: "I can reproduce it on Safari.",
    sampleVi: "Tôi tái hiện được lỗi trên Safari.",
    keyPoints: [
      { id: "can-reproduce", vi: "Tái hiện được lỗi" },
      { id: "safari", vi: "Trên trình duyệt Safari" },
    ],
    retryPromptVi:
      "Đọc lại với thiết bị khác: bạn tái hiện được lỗi trên Android 13, nói \"I can reproduce it on Android thirteen.\"",
  },
  {
    id: "l1-qa-3-error-after-tapping-submit-twice",
    level: 1,
    topic: "qa",
    order: 3,
    titleVi: "Mô tả bước gây lỗi khi bấm Gửi hai lần",
    contextVi:
      "Bạn tìm ra lỗi chỉ xuất hiện khi người dùng bấm nút Gửi hai lần liên tiếp trên form đặt phòng. Bạn ghi điều đó vào Jira ticket và đọc lại cho developer nghe.",
    taskVi:
      "Đọc to câu mẫu, ngắt nhẹ trước \"after\" và nhấn vào \"twice\".",
    phrases: [
      { en: "The error appears", vi: "Lỗi xuất hiện" },
      { en: "after I tap Submit twice", vi: "sau khi tôi bấm Gửi hai lần" },
    ],
    sampleEn: "The error appears after I tap Submit twice.",
    sampleVi: "Lỗi xuất hiện sau khi tôi bấm Gửi hai lần.",
    keyPoints: [
      { id: "error-appears", vi: "Có lỗi xuất hiện" },
      { id: "tap-submit-twice", vi: "Điều kiện là bấm Gửi hai lần" },
    ],
    retryPromptVi:
      "Đọc lại với điều kiện khác: lỗi xuất hiện sau khi xoay màn hình, nói \"The error appears after I rotate the screen.\"",
  },
  {
    id: "l1-qa-4-only-happens-on-staging",
    level: 1,
    topic: "qa",
    order: 4,
    titleVi: "Nói lỗi chỉ xảy ra trên staging",
    contextVi:
      "PM lo lắng lỗi ảnh hưởng người dùng thật. Bạn đã kiểm tra cả hai môi trường và chỉ thấy lỗi trên staging, không thấy trên production.",
    taskVi:
      "Đọc to câu mẫu, nhấn tương phản giữa \"staging\" và \"production\".",
    phrases: [
      { en: "It only happens on staging", vi: "Nó chỉ xảy ra trên staging" },
      { en: "not on production", vi: "không phải trên production" },
    ],
    sampleEn: "It only happens on staging, not on production.",
    sampleVi: "Lỗi chỉ xảy ra trên staging, không phải trên production.",
    keyPoints: [
      { id: "staging-only", vi: "Lỗi chỉ có trên staging" },
      { id: "not-production", vi: "Production không bị lỗi" },
    ],
    retryPromptVi:
      "Đọc lại với phạm vi khác: lỗi chỉ xảy ra trên iOS, không phải Android, nói \"It only happens on iOS, not on Android.\"",
  },
  {
    id: "l1-qa-5-ask-steps-to-reproduce",
    level: 1,
    topic: "qa",
    order: 5,
    titleVi: "Nhờ QA gửi các bước tái hiện lỗi",
    contextVi:
      "Bạn là developer. QA báo một lỗi hiển thị nhưng ticket không ghi cách tái hiện. Bạn nhắn lịch sự nhờ QA bổ sung.",
    taskVi:
      "Đọc to câu mẫu với ngữ điệu lịch sự: lên giọng nhẹ ở cuối vì đây là câu hỏi.",
    phrases: [
      { en: "Could you share", vi: "Bạn có thể chia sẻ... không" },
      { en: "the steps to reproduce it", vi: "các bước để tái hiện lỗi" },
    ],
    sampleEn: "Could you share the steps to reproduce it?",
    sampleVi: "Bạn có thể chia sẻ các bước để tái hiện lỗi này không?",
    keyPoints: [
      { id: "polite-request", vi: "Nhờ lịch sự bằng câu hỏi" },
      { id: "steps-to-reproduce", vi: "Cần các bước tái hiện lỗi" },
    ],
    retryPromptVi:
      "Đọc lại với yêu cầu khác: nhờ QA gửi ảnh chụp màn hình, nói \"Could you send me a screenshot of the error?\"",
  },
  {
    id: "l1-qa-6-push-notification-missing-ios",
    level: 1,
    topic: "qa",
    order: 6,
    titleVi: "Báo push notification không đến trên iOS",
    contextVi:
      "Bạn test ứng dụng đặt vé trên iPhone. Thông báo đẩy về chuyến bay bị đổi giờ không hề hiện lên, trong khi Android nhận bình thường. Bạn báo với đồng nghiệp backend.",
    taskVi:
      "Đọc to câu mẫu, chú ý đọc rõ \"notification\" (/ˌnoʊtɪfɪˈkeɪʃn/) và \"arrive\".",
    phrases: [
      { en: "The push notification", vi: "Thông báo đẩy" },
      { en: "does not arrive", vi: "không đến" },
      { en: "on iOS", vi: "trên iOS" },
    ],
    sampleEn: "The push notification does not arrive on iOS.",
    sampleVi: "Thông báo đẩy không đến được trên iOS.",
    keyPoints: [
      { id: "push-notification", vi: "Nói về thông báo đẩy" },
      { id: "not-arriving-ios", vi: "Không đến trên iOS" },
    ],
    retryPromptVi:
      "Đọc lại với lỗi khác: email xác nhận không đến trên web, nói \"The confirmation email does not arrive on the web version.\"",
  },

  // ───────────── review ─────────────
  {
    id: "l1-review-1-ask-to-review-my-pr",
    level: 1,
    topic: "review",
    order: 1,
    titleVi: "Nhờ đồng nghiệp review pull request",
    contextVi:
      "Bạn vừa mở pull request cho tính năng lọc sản phẩm. Bạn nhắn đồng nghiệp trong Slack để nhờ họ xem giúp.",
    taskVi:
      "Đọc to câu mẫu với giọng lịch sự, lên giọng nhẹ ở cuối câu hỏi.",
    phrases: [
      { en: "Could you review", vi: "Bạn có thể review... không" },
      { en: "my pull request", vi: "pull request của tôi" },
    ],
    sampleEn: "Could you review my pull request?",
    sampleVi: "Bạn có thể review pull request của tôi không?",
    keyPoints: [
      { id: "polite-request", vi: "Nhờ lịch sự" },
      { id: "review-pr", vi: "Nhờ review pull request của mình" },
    ],
    retryPromptVi:
      "Đọc lại với người khác: nhờ tech lead xem giúp thay đổi database, nói \"Could you take a look at my database changes?\"",
  },
  {
    id: "l1-review-2-left-comments-on-your-pr",
    level: 1,
    topic: "review",
    order: 2,
    titleVi: "Báo đã để lại comment trên PR",
    contextVi:
      "Bạn vừa review xong pull request của đồng nghiệp và để lại vài góp ý nhỏ. Bạn nhắn để họ biết.",
    taskVi:
      "Đọc to câu mẫu, nhấn vào \"few comments\" và đọc rõ \"left\" (/left/).",
    phrases: [
      { en: "I left a few comments", vi: "Tôi đã để lại vài comment" },
      { en: "on your PR", vi: "trên PR của bạn" },
    ],
    sampleEn: "I left a few comments on your PR.",
    sampleVi: "Tôi đã để lại vài comment trên PR của bạn.",
    keyPoints: [
      { id: "left-comments", vi: "Đã để lại vài comment" },
      { id: "on-your-pr", vi: "Trên PR của đồng nghiệp" },
    ],
    retryPromptVi:
      "Đọc lại với mức độ khác: bạn có nhiều góp ý, nói \"I left several comments on your PR, mostly about naming.\"",
  },
  {
    id: "l1-review-3-add-unit-test",
    level: 1,
    topic: "review",
    order: 3,
    titleVi: "Đề nghị thêm unit test",
    contextVi:
      "Khi review, bạn thấy hàm tính phí vận chuyển chưa có test. Bạn viết comment lịch sự đề nghị tác giả bổ sung.",
    taskVi:
      "Đọc to câu mẫu, nhấn vào \"unit test\" và đọc rõ \"function\" (/ˈfʌŋkʃn/).",
    phrases: [
      { en: "Please add", vi: "Vui lòng thêm" },
      { en: "a unit test", vi: "một unit test" },
      { en: "for this function", vi: "cho hàm này" },
    ],
    sampleEn: "Please add a unit test for this function.",
    sampleVi: "Vui lòng thêm một unit test cho hàm này.",
    keyPoints: [
      { id: "add-test", vi: "Đề nghị thêm unit test" },
      { id: "for-function", vi: "Cho hàm đang review" },
    ],
    retryPromptVi:
      "Đọc lại với yêu cầu khác: đề nghị đổi tên biến, nói \"Please rename this variable to something clearer.\"",
  },
  {
    id: "l1-review-4-thanks-ill-fix-it-today",
    level: 1,
    topic: "review",
    order: 4,
    titleVi: "Cảm ơn góp ý và hẹn sửa trong hôm nay",
    contextVi:
      "Đồng nghiệp vừa góp ý trên pull request của bạn. Bạn cảm ơn và hứa sẽ sửa xong trong ngày.",
    taskVi:
      "Đọc to câu mẫu, giọng thân thiện; đọc \"I'll\" thật gọn.",
    phrases: [
      { en: "Thanks for the feedback", vi: "Cảm ơn góp ý của bạn" },
      { en: "I'll fix it today", vi: "Tôi sẽ sửa trong hôm nay" },
    ],
    sampleEn: "Thanks for the feedback, I'll fix it today.",
    sampleVi: "Cảm ơn góp ý của bạn, hôm nay tôi sẽ sửa.",
    keyPoints: [
      { id: "thank-feedback", vi: "Cảm ơn về góp ý" },
      { id: "fix-today", vi: "Hứa sẽ sửa trong hôm nay" },
    ],
    retryPromptVi:
      "Đọc lại với thời hạn khác: bạn sẽ sửa vào sáng mai, nói \"Thanks for catching that, I'll update it tomorrow morning.\"",
  },
  {
    id: "l1-review-5-looks-good-one-concern",
    level: 1,
    topic: "review",
    order: 5,
    titleVi: "Đồng ý với PR nhưng nêu một mối lo",
    contextVi:
      "Bạn review thay đổi CSS cho trang chủ. Nhìn chung ổn, nhưng bạn lo về hiển thị trên màn hình nhỏ và muốn nói điều đó một cách nhẹ nhàng.",
    taskVi:
      "Đọc to câu mẫu, ngắt ở dấu phẩy và nhấn vào \"but\" để báo hiệu có điểm cần bàn thêm.",
    phrases: [
      { en: "This change looks good", vi: "Thay đổi này trông ổn" },
      { en: "but I have one concern", vi: "nhưng tôi có một băn khoăn" },
    ],
    sampleEn: "This change looks good, but I have one concern.",
    sampleVi: "Thay đổi này trông ổn, nhưng tôi có một băn khoăn.",
    keyPoints: [
      { id: "looks-good", vi: "Đánh giá chung là ổn" },
      { id: "one-concern", vi: "Có một điểm băn khoăn" },
    ],
    retryPromptVi:
      "Đọc lại với phản hồi khác: bạn thấy logic đúng nhưng chưa rõ về hiệu năng, nói \"The logic is correct, but I'm not sure about the performance.\"",
  },
  {
    id: "l1-review-6-migration-may-lock-orders-table",
    level: 1,
    topic: "review",
    order: 6,
    titleVi: "Cảnh báo migration có thể khóa bảng orders",
    contextVi:
      "Bạn là tech lead Java đang review một database migration thêm cột vào bảng orders rất lớn. Bạn lo nó khóa bảng khi chạy trên production và muốn cảnh báo tác giả.",
    taskVi:
      "Đọc to câu mẫu, nhấn vào \"lock\" và \"production\" vì đây là phần cảnh báo.",
    phrases: [
      { en: "This migration might lock", vi: "Migration này có thể khóa" },
      { en: "the orders table", vi: "bảng orders" },
      { en: "in production", vi: "trên production" },
    ],
    sampleEn: "This migration might lock the orders table in production.",
    sampleVi: "Migration này có thể khóa bảng orders trên production.",
    keyPoints: [
      { id: "migration-risk", vi: "Migration có rủi ro khóa bảng" },
      { id: "orders-production", vi: "Bảng orders trên production" },
    ],
    retryPromptVi:
      "Đọc lại với rủi ro khác: truy vấn mới có thể làm chậm trang báo cáo, nói \"This query might slow down the reports page.\"",
  },

  // ───────────── api ─────────────
  {
    id: "l1-api-1-api-returns-429",
    level: 1,
    topic: "api",
    order: 1,
    titleVi: "Báo API trả về lỗi 429",
    contextVi:
      "Ứng dụng của bạn gọi API tìm kiếm quá nhiều lần và nhận lỗi giới hạn tốc độ. Bạn nhắn đồng nghiệp backend để báo.",
    taskVi:
      "Đọc to câu mẫu. Số \"429\" đọc là \"four twenty-nine\" hoặc \"four two nine\".",
    phrases: [
      { en: "The API returns", vi: "API trả về" },
      { en: "a 429 error", vi: "lỗi 429 (quá nhiều request)" },
    ],
    sampleEn: "The API returns a 429 error.",
    sampleVi: "API trả về lỗi 429.",
    keyPoints: [
      { id: "api-returns", vi: "Nói về phản hồi của API" },
      { id: "error-429", vi: "Lỗi là 429" },
    ],
    retryPromptVi:
      "Đọc lại với mã lỗi khác: API trả về lỗi 500, nói \"The API returns a 500 error after login.\"",
  },
  {
    id: "l1-api-2-request-times-out",
    level: 1,
    topic: "api",
    order: 2,
    titleVi: "Báo request bị timeout sau 30 giây",
    contextVi:
      "Trang báo cáo của bạn gọi một endpoint rất chậm. Request luôn bị ngắt sau ba mươi giây và bạn báo cho chủ service.",
    taskVi:
      "Đọc to câu mẫu, chú ý đọc rõ \"times out\" và \"thirty\" (/ˈθɜːrti/).",
    phrases: [
      { en: "The request times out", vi: "Request bị timeout" },
      { en: "after thirty seconds", vi: "sau ba mươi giây" },
    ],
    sampleEn: "The request times out after thirty seconds.",
    sampleVi: "Request bị timeout sau ba mươi giây.",
    keyPoints: [
      { id: "request-timeout", vi: "Request bị timeout" },
      { id: "thirty-seconds", vi: "Sau ba mươi giây" },
    ],
    retryPromptVi:
      "Đọc lại với con số khác: timeout sau mười giây trên mạng di động, nói \"The request times out after ten seconds on mobile data.\"",
  },
  {
    id: "l1-api-3-refresh-token-expires-one-hour",
    level: 1,
    topic: "api",
    order: 3,
    titleVi: "Giải thích refresh token hết hạn sau một giờ",
    contextVi:
      "Người dùng bị đăng xuất bất ngờ trên app. Bạn tìm ra nguyên nhân là refresh token hết hạn sau một giờ và giải thích với PM.",
    taskVi:
      "Đọc to câu mẫu, chú ý đọc rõ \"refresh token\" và \"expires\" (/ɪkˈspaɪərz/).",
    phrases: [
      { en: "The refresh token expires", vi: "Refresh token hết hạn" },
      { en: "after one hour", vi: "sau một giờ" },
    ],
    sampleEn: "The refresh token expires after one hour.",
    sampleVi: "Refresh token hết hạn sau một giờ.",
    keyPoints: [
      { id: "refresh-token", vi: "Nói về refresh token" },
      { id: "expires-one-hour", vi: "Hết hạn sau một giờ" },
    ],
    retryPromptVi:
      "Đọc lại với thời hạn khác: access token hết hạn sau mười lăm phút, nói \"The access token expires after fifteen minutes.\"",
  },
  {
    id: "l1-api-4-add-pagination-to-endpoint",
    level: 1,
    topic: "api",
    order: 4,
    titleVi: "Đề xuất thêm phân trang cho endpoint",
    contextVi:
      "Endpoint danh sách người dùng trả về hàng chục nghìn bản ghi một lần và làm app chậm. Bạn đề xuất với tech lead thêm phân trang.",
    taskVi:
      "Đọc to câu mẫu, nhấn vào \"pagination\" (/ˌpædʒɪˈneɪʃn/) và \"endpoint\".",
    phrases: [
      { en: "We should add", vi: "Chúng ta nên thêm" },
      { en: "pagination", vi: "phân trang" },
      { en: "to this endpoint", vi: "vào endpoint này" },
    ],
    sampleEn: "We should add pagination to this endpoint.",
    sampleVi: "Chúng ta nên thêm phân trang vào endpoint này.",
    keyPoints: [
      { id: "suggest-add", vi: "Đề xuất thêm một thứ" },
      { id: "pagination", vi: "Thứ cần thêm là phân trang cho endpoint" },
    ],
    retryPromptVi:
      "Đọc lại với đề xuất khác: nên thêm cache cho API giá sản phẩm, nói \"We should add a cache to the product price API.\"",
  },
  {
    id: "l1-api-5-webhook-sends-duplicate-event",
    level: 1,
    topic: "api",
    order: 5,
    titleVi: "Báo webhook thỉnh thoảng gửi trùng sự kiện",
    contextVi:
      "Hệ thống thanh toán của đối tác thỉnh thoảng gửi cùng một webhook hai lần, khiến đơn hàng bị xử lý trùng. Bạn báo với đồng nghiệp backend.",
    taskVi:
      "Đọc to câu mẫu, nhấn vào \"sometimes\" và \"same event twice\".",
    phrases: [
      { en: "The webhook sometimes sends", vi: "Webhook thỉnh thoảng gửi" },
      { en: "the same event twice", vi: "cùng một sự kiện hai lần" },
    ],
    sampleEn: "The webhook sometimes sends the same event twice.",
    sampleVi: "Webhook thỉnh thoảng gửi cùng một sự kiện hai lần.",
    keyPoints: [
      { id: "webhook", vi: "Nói về webhook" },
      { id: "duplicate-event", vi: "Thỉnh thoảng gửi trùng một sự kiện hai lần" },
    ],
    retryPromptVi:
      "Đọc lại với hiện tượng khác: hàng đợi thỉnh thoảng bỏ sót tin nhắn, nói \"The queue sometimes drops messages during peak hours.\"",
  },
  {
    id: "l1-api-6-deprecate-old-price-field",
    level: 1,
    topic: "api",
    order: 6,
    titleVi: "Thông báo sẽ ngừng hỗ trợ trường price cũ",
    contextVi:
      "Bạn là backend developer. Bạn đã thêm trường giá mới và sẽ ngừng hỗ trợ trường price cũ vào tháng sau. Bạn thông báo cho nhóm mobile trong kênh chung.",
    taskVi:
      "Đọc to câu mẫu, nhấn vào \"deprecate\" (/ˈdeprɪkeɪt/) và \"next month\".",
    phrases: [
      { en: "We will deprecate", vi: "Chúng tôi sẽ ngừng hỗ trợ" },
      { en: "the old price field", vi: "trường price cũ" },
      { en: "next month", vi: "vào tháng sau" },
    ],
    sampleEn: "We will deprecate the old price field next month.",
    sampleVi: "Chúng tôi sẽ ngừng hỗ trợ trường price cũ vào tháng sau.",
    keyPoints: [
      { id: "deprecate-field", vi: "Sẽ ngừng hỗ trợ trường price cũ" },
      { id: "next-month", vi: "Thời điểm là tháng sau" },
    ],
    retryPromptVi:
      "Đọc lại với phiên bản khác: ngừng hỗ trợ API phiên bản một vào cuối quý, nói \"We will retire version one of the API at the end of the quarter.\"",
  },

  // ───────────── release ─────────────
  {
    id: "l1-release-1-testflight-build-ready",
    level: 1,
    topic: "release",
    order: 1,
    titleVi: "Báo bản TestFlight đã sẵn sàng để test",
    contextVi:
      "Pipeline CI vừa đẩy xong bản build iOS lên TestFlight. Bạn nhắn QA trong Slack để họ bắt đầu kiểm thử.",
    taskVi:
      "Đọc to câu mẫu, chú ý đọc rõ \"TestFlight\" và \"testing\".",
    phrases: [
      { en: "The TestFlight build", vi: "Bản build trên TestFlight" },
      { en: "is ready for testing", vi: "đã sẵn sàng để test" },
    ],
    sampleEn: "The TestFlight build is ready for testing.",
    sampleVi: "Bản build trên TestFlight đã sẵn sàng để test.",
    keyPoints: [
      { id: "testflight-build", vi: "Nói về bản build TestFlight" },
      { id: "ready-testing", vi: "Đã sẵn sàng để test" },
    ],
    retryPromptVi:
      "Đọc lại với nền tảng khác: bản build Android trên Play Console đã sẵn sàng, nói \"The Android build on Play Console is ready for testing.\"",
  },
  {
    id: "l1-release-2-rolled-back-because-crash",
    level: 1,
    topic: "release",
    order: 2,
    titleVi: "Báo đã rollback bản phát hành vì crash",
    contextVi:
      "Sau khi phát hành, app bắt đầu crash với nhiều người dùng. Nhóm đã rollback về bản trước và bạn báo trong kênh sự cố.",
    taskVi:
      "Đọc to câu mẫu, chú ý đọc rõ \"rolled back\" và \"crash\".",
    phrases: [
      { en: "We rolled back", vi: "Chúng tôi đã rollback" },
      { en: "the release", vi: "bản phát hành" },
      { en: "because of a crash", vi: "vì một lỗi crash" },
    ],
    sampleEn: "We rolled back the release because of a crash.",
    sampleVi: "Chúng tôi đã rollback bản phát hành vì một lỗi crash.",
    keyPoints: [
      { id: "rolled-back", vi: "Đã rollback bản phát hành" },
      { id: "reason-crash", vi: "Lý do là lỗi crash" },
    ],
    retryPromptVi:
      "Đọc lại với nguyên nhân khác: rollback vì lỗi thanh toán, nói \"We rolled back the release because of a payment error.\"",
  },
  {
    id: "l1-release-3-hotfix-deployed-production",
    level: 1,
    topic: "release",
    order: 3,
    titleVi: "Thông báo hotfix đã lên production",
    contextVi:
      "Bạn vừa deploy bản hotfix sửa lỗi đăng nhập lên production. Bạn báo cho PM và QA trong kênh Slack.",
    taskVi:
      "Đọc to câu mẫu, nhấn vào \"hotfix\" và \"production\".",
    phrases: [
      { en: "The hotfix", vi: "Bản hotfix" },
      { en: "is deployed", vi: "đã được deploy" },
      { en: "to production", vi: "lên production" },
    ],
    sampleEn: "The hotfix is deployed to production.",
    sampleVi: "Bản hotfix đã được deploy lên production.",
    keyPoints: [
      { id: "hotfix", vi: "Nói về bản hotfix" },
      { id: "deployed-production", vi: "Đã deploy lên production" },
    ],
    retryPromptVi:
      "Đọc lại với môi trường khác: hotfix mới chỉ ở staging, nói \"The hotfix is deployed to staging, not production yet.\"",
  },
  {
    id: "l1-release-4-crash-rate-dropped-below-one-percent",
    level: 1,
    topic: "release",
    order: 4,
    titleVi: "Báo tỷ lệ crash đã giảm dưới 1%",
    contextVi:
      "Sau hotfix, bạn kiểm tra dashboard và thấy tỷ lệ crash của app đã giảm xuống dưới một phần trăm. Bạn báo tin tốt này cho tech lead.",
    taskVi:
      "Đọc to câu mẫu, nhấn vào \"dropped\" và \"one percent\".",
    phrases: [
      { en: "The crash rate", vi: "Tỷ lệ crash" },
      { en: "dropped", vi: "đã giảm" },
      { en: "below one percent", vi: "xuống dưới một phần trăm" },
    ],
    sampleEn: "The crash rate dropped below one percent.",
    sampleVi: "Tỷ lệ crash đã giảm xuống dưới một phần trăm.",
    keyPoints: [
      { id: "crash-rate", vi: "Nói về tỷ lệ crash" },
      { id: "below-one-percent", vi: "Đã giảm xuống dưới 1%" },
    ],
    retryPromptVi:
      "Đọc lại với số liệu khác: tỷ lệ crash vẫn ở mức hai phần trăm, nói \"The crash rate is still around two percent.\"",
  },
  {
    id: "l1-release-5-feature-flag-off-until-qa-approves",
    level: 1,
    topic: "release",
    order: 5,
    titleVi: "Giải thích feature flag tắt cho đến khi QA duyệt",
    contextVi:
      "Tính năng mới đã được merge nhưng chưa được kiểm thử xong. PM hỏi vì sao người dùng chưa thấy tính năng, và bạn giải thích về feature flag.",
    taskVi:
      "Đọc to câu mẫu, nhấn vào \"off\" và \"approves\" (/əˈpruːvz/).",
    phrases: [
      { en: "The feature flag is off", vi: "Feature flag đang tắt" },
      { en: "until QA approves", vi: "cho đến khi QA duyệt" },
    ],
    sampleEn: "The feature flag is off until QA approves.",
    sampleVi: "Feature flag sẽ tắt cho đến khi QA duyệt.",
    keyPoints: [
      { id: "flag-off", vi: "Feature flag đang tắt" },
      { id: "wait-qa", vi: "Chờ QA duyệt mới bật" },
    ],
    retryPromptVi:
      "Đọc lại với điều kiện khác: bật flag sau khi khách hàng nội bộ xác nhận, nói \"The feature flag stays off until the client confirms.\"",
  },
  {
    id: "l1-release-6-play-console-review-friday",
    level: 1,
    topic: "release",
    order: 6,
    titleVi: "Hẹn thời điểm Play Console duyệt xong",
    contextVi:
      "Bạn là Android developer vừa gửi bản cập nhật lên Play Console. Khách hàng nội bộ hỏi khi nào người dùng nhận được bản mới, bạn ước tính là sáng thứ Sáu.",
    taskVi:
      "Đọc to câu mẫu, nhấn vào \"review\" và \"Friday morning\".",
    phrases: [
      { en: "The Play Console review", vi: "Quá trình duyệt trên Play Console" },
      { en: "will finish by", vi: "sẽ xong trước" },
      { en: "Friday morning", vi: "sáng thứ Sáu" },
    ],
    sampleEn: "The Play Console review will finish by Friday morning.",
    sampleVi: "Quá trình duyệt trên Play Console sẽ xong trước sáng thứ Sáu.",
    keyPoints: [
      { id: "play-console-review", vi: "Nói về việc duyệt trên Play Console" },
      { id: "friday-morning", vi: "Dự kiến xong trước sáng thứ Sáu" },
    ],
    retryPromptVi:
      "Đọc lại với nền tảng khác: App Store duyệt xong trước thứ Hai, nói \"The App Store review will finish by Monday evening.\"",
  },
];
