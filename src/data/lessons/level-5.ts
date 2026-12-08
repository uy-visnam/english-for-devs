import type { Exercise } from "../types";

export const LEVEL_5_EXERCISES: Exercise[] = [
  // ───────────── standup ─────────────
  {
    id: "l5-standup-1-cut-filter-scope-or-extend",
    level: 5,
    topic: "standup",
    order: 1,
    titleVi: "Đề xuất cắt bớt phạm vi bộ lọc tìm kiếm hay lùi hạn",
    contextVi:
      "Trong buổi stand-up, bạn đang làm tính năng bộ lọc tìm kiếm cho trang danh sách sản phẩm (React). Hạn demo là thứ Sáu. Bộ lọc theo giá và theo danh mục đã xong. Bộ lọc theo đánh giá sao còn thiếu và cần thêm 3 ngày vì API chưa trả về điểm trung bình. PM hỏi: \"Bạn thấy nên làm gì?\". Hai phương án: (A) demo thứ Sáu với hai bộ lọc đã xong, bộ lọc sao để sprint sau; (B) lùi demo sang thứ Tư tuần sau để có đủ ba bộ lọc.",
    taskVi:
      "Trả lời PM bằng tiếng Anh: nêu hai phương án, đề xuất MỘT phương án, giải thích lý do, nói rõ điều phải đánh đổi và nêu bước tiếp theo bạn sẽ làm.",
    phrases: [
      { en: "I'd recommend …", vi: "Tôi đề xuất …" },
      { en: "The trade-off is that …", vi: "Điểm đánh đổi là …" },
      { en: "to keep the demo on track", vi: "để demo vẫn đúng tiến độ" },
      { en: "as a next step", vi: "bước tiếp theo" },
    ],
    sampleEn:
      "We have two options. We can demo the price and category filters on Friday, or push the demo to next Wednesday to include the rating filter. I'd recommend the first option, because the two finished filters already cover most searches and the demo date stays fixed. The trade-off is that stakeholders won't see the rating filter yet. As a next step, I'll ask the backend team to expose the average rating, and I'll show a mock of the rating filter in the demo.",
    sampleVi:
      "Chúng ta có hai lựa chọn. Có thể demo bộ lọc giá và danh mục vào thứ Sáu, hoặc lùi demo sang thứ Tư tuần sau để có cả bộ lọc đánh giá. Tôi đề xuất phương án đầu, vì hai bộ lọc đã xong đã phủ phần lớn các lượt tìm kiếm và ngày demo giữ nguyên. Đánh đổi là các bên liên quan chưa thấy bộ lọc đánh giá. Bước tiếp theo, tôi sẽ nhờ nhóm backend trả về điểm trung bình, và demo kèm một bản mock của bộ lọc đánh giá.",
    keyPoints: [
      { id: "recommend-demo-friday", vi: "Đề xuất demo thứ Sáu với hai bộ lọc đã xong" },
      { id: "reason-covers-most-searches", vi: "Lý do: hai bộ lọc phủ phần lớn lượt tìm kiếm và giữ nguyên ngày demo" },
      { id: "tradeoff-no-rating-filter", vi: "Đánh đổi: chưa có bộ lọc đánh giá sao trong buổi demo" },
      { id: "next-step-backend-rating", vi: "Bước tiếp theo: nhờ backend trả điểm trung bình, demo kèm mock" },
    ],
    retryPromptVi:
      "Làm lại, lần này người hỏi là tech lead và bạn đề xuất phương án B (lùi demo sang thứ Tư) vì tech lead lo bộ lọc thiếu sẽ gây hiểu nhầm với khách hàng nội bộ. Nêu rõ rủi ro của việc lùi hạn.",
  },
  {
    id: "l5-standup-2-pair-or-solo-migration",
    level: 5,
    topic: "standup",
    order: 2,
    titleVi: "Chọn pair với đồng nghiệp hay tự xử lý migration đang kẹt",
    contextVi:
      "Bạn là backend dev (Python). Đã 2 ngày bạn kẹt ở migration thêm cột vào bảng orders có 40 triệu dòng: chạy thử trên staging mất hơn 20 phút và khóa bảng. Trong stand-up, tech lead hỏi bạn muốn tiếp tục một mình hay xin Lan, người đã từng migrate bảng lớn, pair cùng. Pair sẽ tốn khoảng nửa ngày của Lan, nhưng Lan đang gấp một hotfix khác.",
    taskVi:
      "Nói bằng tiếng Anh với tech lead: so sánh hai cách làm, đề xuất một cách, nêu lý do, rủi ro hoặc cái giá phải trả, và bạn sẽ làm gì ngay sau stand-up.",
    phrases: [
      { en: "I'm leaning towards …", vi: "Tôi nghiêng về …" },
      { en: "lock the table", vi: "khóa bảng" },
      { en: "it costs us half a day", vi: "nó tốn của chúng ta nửa ngày" },
      { en: "right after stand-up", vi: "ngay sau buổi stand-up" },
    ],
    sampleEn:
      "I could keep going alone, or pair with Lan for half a day. I'm leaning towards pairing, because the migration locks the table for over twenty minutes and I've already lost two days on it. The cost is that Lan loses half a day on her hotfix, so I'd ask her to join only after the hotfix is out. The risk of working alone is that I might ship a slow migration to production. Right after stand-up, I'll write down what I've tried and send it to Lan, so the pairing session is short.",
    sampleVi:
      "Tôi có thể tiếp tục một mình, hoặc pair với Lan nửa ngày. Tôi nghiêng về pair, vì migration khóa bảng hơn hai mươi phút và tôi đã mất hai ngày cho nó. Cái giá là Lan mất nửa ngày cho hotfix của chị ấy, nên tôi sẽ chỉ nhờ chị ấy sau khi hotfix xong. Rủi ro của làm một mình là tôi có thể đưa một migration chậm lên production. Ngay sau stand-up, tôi sẽ ghi lại những gì đã thử và gửi cho Lan để buổi pair ngắn hơn.",
    keyPoints: [
      { id: "recommend-pair-with-lan", vi: "Đề xuất pair với Lan" },
      { id: "reason-lock-and-lost-time", vi: "Lý do: migration khóa bảng hơn 20 phút, đã mất 2 ngày" },
      { id: "tradeoff-lan-time-and-solo-risk", vi: "Đánh đổi: Lan mất nửa ngày; làm một mình có thể đưa migration chậm lên production" },
      { id: "next-step-share-notes", vi: "Bước tiếp theo: ghi lại những gì đã thử, gửi Lan, chờ hotfix xong rồi pair" },
    ],
    retryPromptVi:
      "Làm lại, lần này bạn chọn tự xử lý một mình vì Lan nghỉ phép đến thứ Năm. Nêu cách giảm rủi ro: chạy migration theo từng lô 10.000 dòng vào ngoài giờ cao điểm.",
  },
  {
    id: "l5-standup-3-bugs-before-new-feature",
    level: 5,
    topic: "standup",
    order: 3,
    titleVi: "Thuyết phục PM ưu tiên sửa lỗi trước tính năng mới trong sprint",
    contextVi:
      "Bạn là mobile dev iOS. Sprint này còn 4 ngày. PM muốn bạn bắt đầu tính năng \"lưu địa chỉ yêu thích\" (ước tính 3 ngày). Nhưng backlog còn 5 lỗi mức cao do QA báo, trong đó có một lỗi làm app thoát đột ngột khi mở lại từ nền, ảnh hưởng 1,8% phiên. Nếu làm tính năng mới, các lỗi này sẽ không kịp sửa trong sprint.",
    taskVi:
      "Trình bày bằng tiếng Anh với PM: hai hướng đi, đề xuất một hướng, lý do dựa trên số liệu, cái phải hy sinh và cách bạn giảm tác động đến kế hoạch.",
    phrases: [
      { en: "I'd like to propose …", vi: "Tôi muốn đề xuất …" },
      { en: "affects 1.8% of sessions", vi: "ảnh hưởng 1,8% phiên" },
      { en: "push the feature to the next sprint", vi: "đẩy tính năng sang sprint sau" },
      { en: "to limit the impact", vi: "để hạn chế tác động" },
    ],
    sampleEn:
      "I'd like to propose fixing the open bugs first and moving the favorite addresses feature to the next sprint. One of the bugs makes the app crash when it returns from the background, and it affects 1.8% of sessions. If I start the feature now, none of the five bugs will be fixed this sprint. The downside is that the feature slips by about a week. To limit the impact, I'll write the design notes for the feature this sprint, so we can start coding on day one of the next sprint.",
    sampleVi:
      "Tôi muốn đề xuất sửa các lỗi đang mở trước và chuyển tính năng địa chỉ yêu thích sang sprint sau. Một lỗi làm app crash khi quay lại từ nền, và nó ảnh hưởng 1,8% phiên. Nếu tôi bắt đầu tính năng bây giờ, cả năm lỗi sẽ không được sửa trong sprint này. Điểm bất lợi là tính năng trễ khoảng một tuần. Để hạn chế tác động, tôi sẽ viết sẵn ghi chú thiết kế cho tính năng trong sprint này, để có thể code ngay từ ngày đầu sprint sau.",
    keyPoints: [
      { id: "propose-bugs-first", vi: "Đề xuất sửa lỗi trước, dời tính năng sang sprint sau" },
      { id: "reason-crash-1-8-percent", vi: "Lý do: lỗi crash ảnh hưởng 1,8% phiên, nếu làm tính năng thì 5 lỗi không kịp sửa" },
      { id: "tradeoff-feature-slips-week", vi: "Đánh đổi: tính năng trễ khoảng một tuần" },
      { id: "mitigation-design-notes", vi: "Giảm tác động: viết sẵn ghi chú thiết kế để code ngay sprint sau" },
    ],
    retryPromptVi:
      "Làm lại, lần này bạn là dev Android và lỗi nghiêm trọng nhất là thông báo đẩy không đến với 6% người dùng Android 14. Người nghe là PM đang chịu áp lực từ khách hàng nội bộ muốn tính năng mới vào cuối tháng.",
  },
  {
    id: "l5-standup-4-split-oauth-ticket",
    level: 5,
    topic: "standup",
    order: 4,
    titleVi: "Đề xuất tách ticket đăng nhập OAuth thành hai phần để báo tiến độ",
    contextVi:
      "Ticket PAY-212 \"Đăng nhập bằng OAuth\" đã quá 5 ngày so với ước tính 3 ngày. Phần đăng nhập và lấy token đã chạy trên staging. Phần refresh token tự động và xử lý khi token hết hạn giữa chừng thì chưa làm, cần thêm khoảng 4 ngày. Tech lead hỏi trong stand-up: \"Ticket này khi nào xong?\". Bạn có thể giữ một ticket và báo trễ, hoặc tách thành hai ticket để đóng phần đã xong ngay.",
    taskVi:
      "Trả lời bằng tiếng Anh: nêu hai cách, đề xuất một cách, lý do, rủi ro nếu chọn cách đó và việc bạn sẽ làm hôm nay.",
    phrases: [
      { en: "split the ticket into two", vi: "tách ticket thành hai" },
      { en: "gives us a clearer picture", vi: "giúp chúng ta thấy rõ hơn" },
      { en: "the risk is that …", vi: "rủi ro là …" },
      { en: "I'll update the board today", vi: "hôm nay tôi sẽ cập nhật bảng công việc" },
    ],
    sampleEn:
      "I could keep one ticket and report that it's late, or split it into two. I suggest splitting it: one ticket for login and token retrieval, which already works on staging, and one for automatic token refresh. This gives us a clearer picture, because the first part can be tested and closed now. The risk is that people may think the feature is finished, so I'll label the second ticket as required before release. Today I'll create the new ticket and update the board.",
    sampleVi:
      "Tôi có thể giữ một ticket và báo là bị trễ, hoặc tách thành hai. Tôi đề nghị tách: một ticket cho đăng nhập và lấy token, phần này đã chạy trên staging, và một ticket cho tự động refresh token. Cách này giúp chúng ta thấy rõ hơn, vì phần đầu có thể được test và đóng ngay. Rủi ro là mọi người có thể nghĩ tính năng đã xong, nên tôi sẽ gắn nhãn ticket thứ hai là bắt buộc trước khi phát hành. Hôm nay tôi sẽ tạo ticket mới và cập nhật bảng công việc.",
    keyPoints: [
      { id: "suggest-split-ticket", vi: "Đề xuất tách thành hai ticket: đăng nhập/lấy token và tự động refresh token" },
      { id: "reason-first-part-testable", vi: "Lý do: phần đầu đã chạy trên staging, test và đóng được ngay" },
      { id: "risk-looks-finished", vi: "Rủi ro: mọi người tưởng tính năng đã xong; giảm bằng nhãn bắt buộc trước release" },
      { id: "next-step-create-ticket", vi: "Bước tiếp theo: hôm nay tạo ticket mới và cập nhật bảng" },
    ],
    retryPromptVi:
      "Làm lại, lần này người hỏi là PM chứ không phải tech lead, và PM chỉ quan tâm ngày phát hành. Hãy nêu ngày dự kiến xong phần refresh token (thứ Ba tuần sau) và nói một câu về rủi ro lịch.",
  },
  {
    id: "l5-standup-5-async-standup-proposal",
    level: 5,
    topic: "standup",
    order: 5,
    titleVi: "Đề xuất chuyển stand-up sang cập nhật bằng văn bản trên Slack",
    contextVi:
      "Nhóm bạn có 7 người, ở hai múi giờ (Hà Nội và Singapore chênh 1 giờ, nhưng hai đồng nghiệp làm từ Berlin). Buổi stand-up 15 phút lúc 9:30 sáng thường kéo dài 25 phút vì mọi người thảo luận kỹ thuật, và các bạn ở Berlin phải dậy lúc 4:30 sáng. Sếp trực tiếp, chị Hà, hỏi ý kiến bạn về việc đổi cách họp trong buổi retro.",
    taskVi:
      "Trình bày bằng tiếng Anh với chị Hà: các lựa chọn bạn thấy, đề xuất của bạn, lý do, điều nhóm có thể mất, và cách thử nghiệm.",
    phrases: [
      { en: "run a two-week trial", vi: "chạy thử hai tuần" },
      { en: "written updates in Slack", vi: "cập nhật bằng văn bản trên Slack" },
      { en: "we might lose …", vi: "chúng ta có thể mất …" },
      { en: "review it at the next retro", vi: "đánh giá lại ở buổi retro tới" },
    ],
    sampleEn:
      "We could keep the daily call, shorten it, or move to written updates in Slack. I'd suggest written updates on three days a week, and a short call on the other two. The call regularly runs over, and our colleagues in Berlin have to join at 4:30 in the morning. The trade-off is that we might lose some spontaneous discussion, and blockers could stay hidden. To reduce that risk, we can ask everyone to post blockers first, and review the experiment at the next retro after two weeks.",
    sampleVi:
      "Chúng ta có thể giữ cuộc họp hằng ngày, rút ngắn nó, hoặc chuyển sang cập nhật bằng văn bản trên Slack. Tôi đề xuất cập nhật bằng văn bản ba ngày mỗi tuần, và họp ngắn hai ngày còn lại. Cuộc họp thường xuyên bị quá giờ, và các đồng nghiệp ở Berlin phải vào lúc 4:30 sáng. Đánh đổi là chúng ta có thể mất bớt các cuộc thảo luận tự nhiên, và các vướng mắc có thể bị che đi. Để giảm rủi ro, ta yêu cầu mọi người ghi vướng mắc trước, và đánh giá thử nghiệm ở buổi retro sau hai tuần.",
    keyPoints: [
      { id: "propose-hybrid-async", vi: "Đề xuất: cập nhật văn bản 3 ngày/tuần, họp ngắn 2 ngày" },
      { id: "reason-overrun-timezone", vi: "Lý do: cuộc họp quá giờ và đồng nghiệp Berlin phải dậy 4:30 sáng" },
      { id: "tradeoff-lose-discussion-hidden-blockers", vi: "Đánh đổi: mất thảo luận tự nhiên, vướng mắc có thể bị che" },
      { id: "next-step-blockers-first-retro", vi: "Bước tiếp theo: ghi vướng mắc trước, đánh giá lại ở retro sau 2 tuần" },
    ],
    retryPromptVi:
      "Làm lại, lần này nhóm chỉ có 4 người, tất cả cùng một múi giờ, nhưng stand-up hay bị lạc đề. Đề xuất giữ họp nhưng đổi cách tổ chức (ví dụ giới hạn 10 phút, thảo luận sâu để sau). Người nghe là cả nhóm.",
  },
  {
    id: "l5-standup-6-postpone-compose-migration",
    level: 5,
    topic: "standup",
    order: 6,
    titleVi: "Nên hoãn việc chuyển giao diện Android sang Jetpack Compose",
    contextVi:
      "Bạn là dev Android trong nhóm mobile. Kế hoạch quý này có mục chuyển màn hình cài đặt từ XML sang Jetpack Compose, ước tính 6 ngày. Nhưng hai tuần nữa app phải nộp bản cho đợt khuyến mãi lớn, và màn hình thanh toán vẫn còn 3 lỗi mở. Trong buổi cập nhật tiến độ, quản lý kỹ thuật hỏi bạn có nên giữ kế hoạch chuyển đổi không.",
    taskVi:
      "Tự tổ chức câu trả lời bằng tiếng Anh: phương án giữ kế hoạch và phương án hoãn, bạn đề xuất gì và vì sao, rủi ro khi chọn như vậy, và bước tiếp theo cụ thể.",
    phrases: [
      { en: "defer the migration", vi: "hoãn việc chuyển đổi" },
      { en: "technical debt", vi: "nợ kỹ thuật" },
      { en: "before the promotion launch", vi: "trước khi khuyến mãi bắt đầu" },
    ],
    sampleEn:
      "I recommend we defer the Compose migration until after the promotion launch. The payment screen still has three open bugs, and those matter more for revenue than the settings screen. If we migrate now, we'd spend six days on work that users won't notice. The downside is that we keep some technical debt for another month, and the old XML code stays harder to maintain. I'd create a ticket with a clear estimate and schedule it for the first sprint after the launch.",
    sampleVi:
      "Tôi đề nghị hoãn việc chuyển sang Compose đến sau đợt khuyến mãi. Màn hình thanh toán vẫn còn ba lỗi mở, và những lỗi đó quan trọng với doanh thu hơn màn hình cài đặt. Nếu chuyển ngay, chúng ta tốn sáu ngày cho thứ mà người dùng không nhận ra. Điểm bất lợi là ta giữ thêm một tháng nợ kỹ thuật, và code XML cũ vẫn khó bảo trì hơn. Tôi sẽ tạo một ticket có ước tính rõ ràng và xếp vào sprint đầu tiên sau đợt khuyến mãi.",
    keyPoints: [
      { id: "recommend-defer-migration", vi: "Đề xuất hoãn việc chuyển sang Compose đến sau khuyến mãi" },
      { id: "reason-payment-bugs-revenue", vi: "Lý do: 3 lỗi ở màn hình thanh toán quan trọng với doanh thu hơn, người dùng không nhận ra việc chuyển đổi" },
      { id: "tradeoff-tech-debt", vi: "Đánh đổi: giữ nợ kỹ thuật thêm một tháng, code XML khó bảo trì" },
      { id: "next-step-ticket-schedule", vi: "Bước tiếp theo: tạo ticket có ước tính, xếp vào sprint sau khuyến mãi" },
    ],
    retryPromptVi:
      "Làm lại, lần này bạn là dev web (Next.js) cân nhắc hoãn nâng cấp phiên bản framework trước một đợt freeze code, người nghe là PM không rành kỹ thuật nên bạn cần giải thích rủi ro bằng ngôn ngữ đơn giản.",
  },

  // ───────────── qa ─────────────
  {
    id: "l5-qa-1-ship-with-known-android-bug",
    level: 5,
    topic: "qa",
    order: 1,
    titleVi: "Phát hành kèm lỗi nhỏ đã biết hay chờ sửa xong lỗi hiển thị trên Android",
    contextVi:
      "QA (chị Mai) phát hiện lỗi: trên Android 11 với màn hình nhỏ (5 inch), nút \"Thanh toán\" bị che một nửa bởi bàn phím khi nhập mã giảm giá. Người dùng vẫn bấm được nếu cuộn xuống. Theo analytics, thiết bị này chỉ chiếm 3% người dùng. Bản phát hành dự kiến chiều nay. Sửa lỗi cần khoảng nửa ngày và phải test lại.",
    taskVi:
      "Nói bằng tiếng Anh với chị Mai trong cuộc họp ngắn: nêu hai phương án, đề xuất một, lý do, rủi ro và việc cần làm tiếp theo (ví dụ ghi ticket, thông báo).",
    phrases: [
      { en: "a known issue", vi: "một lỗi đã biết" },
      { en: "a workaround", vi: "cách xử lý tạm" },
      { en: "only affects about 3% of users", vi: "chỉ ảnh hưởng khoảng 3% người dùng" },
      { en: "I'll log it in Jira", vi: "Tôi sẽ ghi nó vào Jira" },
    ],
    sampleEn:
      "We can ship this afternoon with a known issue, or wait half a day for the fix. I'd recommend shipping, because the bug only affects about 3% of users, and they can still tap the button by scrolling down. Waiting would delay the whole release for a small problem. The risk is that some users get confused and contact support. So I'll log the bug in Jira as the top item for the next patch, and add it to the release notes as a known issue.",
    sampleVi:
      "Chúng ta có thể phát hành chiều nay kèm một lỗi đã biết, hoặc chờ nửa ngày để sửa. Tôi đề nghị phát hành, vì lỗi chỉ ảnh hưởng khoảng 3% người dùng, và họ vẫn bấm được nút bằng cách cuộn xuống. Chờ đợi sẽ làm trễ cả bản phát hành chỉ vì một vấn đề nhỏ. Rủi ro là một số người dùng bối rối và liên hệ hỗ trợ. Vì vậy tôi sẽ ghi lỗi vào Jira là mục ưu tiên đầu cho bản vá tiếp theo, và thêm vào release notes như một lỗi đã biết.",
    keyPoints: [
      { id: "recommend-ship-now", vi: "Đề xuất phát hành chiều nay kèm lỗi đã biết" },
      { id: "reason-3-percent-workaround", vi: "Lý do: chỉ 3% người dùng bị ảnh hưởng, vẫn cuộn xuống bấm được" },
      { id: "risk-support-contacts", vi: "Rủi ro: người dùng bối rối, liên hệ hỗ trợ" },
      { id: "next-step-jira-release-notes", vi: "Bước tiếp theo: ghi Jira ưu tiên đầu cho bản vá, thêm vào release notes" },
    ],
    retryPromptVi:
      "Làm lại, lần này lỗi nghiêm trọng hơn: nút bị che hoàn toàn và không cuộn được trên 12% thiết bị. Hãy đề xuất chờ bản sửa, nhưng đưa ra cách giảm trễ (ví dụ test chỉ trên 3 thiết bị chính).",
  },
  {
    id: "l5-qa-2-hotfix-or-batch-flaky-test",
    level: 5,
    topic: "qa",
    order: 2,
    titleVi: "Xử lý bài test tự động hay lỗi ngẫu nhiên: sửa ngay hay tắt tạm",
    contextVi:
      "Pipeline CI có một bài test end-to-end của luồng đặt lịch (Playwright) hay thất bại ngẫu nhiên, khoảng 1 trong 5 lần chạy, không do code mới. Mỗi lần thất bại, cả nhóm phải chạy lại pipeline mất 12 phút. QA lead anh Tuấn hỏi bạn: tắt tạm bài test hay dành một ngày để tìm nguyên nhân gốc (nghi do chờ animation).",
    taskVi:
      "Nói bằng tiếng Anh với anh Tuấn: so sánh hai phương án, đề xuất một, lý do, rủi ro và bước tiếp theo.",
    phrases: [
      { en: "a flaky test", vi: "bài test chập chờn" },
      { en: "root cause", vi: "nguyên nhân gốc" },
      { en: "quarantine the test", vi: "cách ly bài test (tạm loại khỏi pipeline chính)" },
      { en: "lose coverage", vi: "mất độ phủ test" },
    ],
    sampleEn:
      "I see two options: quarantine the flaky test, or spend a day finding the root cause. I'd choose to quarantine it for now, because it fails about one run in five and wastes twelve minutes each time. The risk is that we lose coverage of the booking flow in the meantime. To reduce that risk, I'll move the test to a separate nightly job so it still runs, and I'll create a ticket to fix the animation wait. If the cause is simple, I'll fix it within this sprint.",
    sampleVi:
      "Tôi thấy hai lựa chọn: cách ly bài test chập chờn, hoặc dành một ngày tìm nguyên nhân gốc. Tôi chọn cách ly nó trước, vì nó thất bại khoảng một trong năm lần chạy và mỗi lần phí mười hai phút. Rủi ro là trong thời gian đó chúng ta mất độ phủ của luồng đặt lịch. Để giảm rủi ro, tôi sẽ chuyển bài test sang một job chạy hằng đêm để nó vẫn được chạy, và tạo ticket sửa phần chờ animation. Nếu nguyên nhân đơn giản, tôi sẽ sửa trong sprint này.",
    keyPoints: [
      { id: "choose-quarantine", vi: "Đề xuất cách ly bài test chập chờn trước" },
      { id: "reason-fails-one-in-five", vi: "Lý do: thất bại 1/5 lần chạy, mỗi lần phí 12 phút" },
      { id: "risk-lose-coverage", vi: "Rủi ro: mất độ phủ luồng đặt lịch; giảm bằng job chạy hằng đêm" },
      { id: "next-step-ticket-fix-wait", vi: "Bước tiếp theo: tạo ticket sửa phần chờ animation, sửa trong sprint nếu đơn giản" },
    ],
    retryPromptVi:
      "Làm lại, lần này bài test lỗi là bài kiểm tra thanh toán (nhạy cảm hơn), nên bạn đề xuất KHÔNG tắt mà dành một ngày tìm nguyên nhân gốc. Người nghe là PM thay vì QA lead.",
  },
  {
    id: "l5-qa-3-reproduce-or-add-logging",
    level: 5,
    topic: "qa",
    order: 3,
    titleVi: "Không tái hiện được lỗi: thêm log chẩn đoán hay yêu cầu QA thử thêm",
    contextVi:
      "Một người dùng báo ứng dụng đặt phòng thỉnh thoảng hiển thị trắng màn hình sau khi đăng nhập trên iPhone. Bạn và QA (anh Long) đã thử 30 lần trên iOS 17 mà không tái hiện được. Bạn có thể (A) thêm log chi tiết và phát hành bản nhỏ để thu thông tin, hoặc (B) nhờ QA thử thêm trên nhiều thiết bị cũ trong 2 ngày. Quản lý sản phẩm muốn có hướng xử lý trong buổi họp chiều nay.",
    taskVi:
      "Trình bày bằng tiếng Anh với anh Long và PM: các phương án, đề xuất của bạn, lý do, rủi ro, và bước tiếp theo.",
    phrases: [
      { en: "we can't reproduce it", vi: "chúng ta không tái hiện được" },
      { en: "add diagnostic logging", vi: "thêm log chẩn đoán" },
      { en: "collect more data", vi: "thu thập thêm dữ liệu" },
      { en: "without leaking personal data", vi: "mà không làm lộ dữ liệu cá nhân" },
    ],
    sampleEn:
      "Since we can't reproduce the blank screen after thirty attempts, I'd suggest adding diagnostic logging in a small release. The alternative is asking QA to test more old devices for two days, but that may still find nothing. With the logs, we collect real data from the users who hit the issue. The risk is that logging could expose personal data, so I'll log only screen names and error codes. After the release, I'll check the logs every morning and share the first findings by Friday.",
    sampleVi:
      "Vì chúng ta không tái hiện được màn hình trắng sau ba mươi lần thử, tôi đề xuất thêm log chẩn đoán trong một bản phát hành nhỏ. Cách còn lại là nhờ QA thử thêm trên các thiết bị cũ trong hai ngày, nhưng có thể vẫn không tìm ra gì. Với log, chúng ta thu được dữ liệu thật từ những người dùng gặp lỗi. Rủi ro là log có thể làm lộ dữ liệu cá nhân, nên tôi chỉ ghi tên màn hình và mã lỗi. Sau khi phát hành, tôi sẽ kiểm tra log mỗi sáng và chia sẻ những phát hiện đầu tiên trước thứ Sáu.",
    keyPoints: [
      { id: "suggest-diagnostic-logging", vi: "Đề xuất thêm log chẩn đoán trong một bản phát hành nhỏ" },
      { id: "reason-real-user-data", vi: "Lý do: thử thêm thiết bị cũ có thể vẫn không tìm ra gì; log cho dữ liệu thật" },
      { id: "risk-personal-data", vi: "Rủi ro: lộ dữ liệu cá nhân; giảm bằng chỉ ghi tên màn hình và mã lỗi" },
      { id: "next-step-check-logs-friday", vi: "Bước tiếp theo: kiểm tra log mỗi sáng, chia sẻ phát hiện trước thứ Sáu" },
    ],
    retryPromptVi:
      "Làm lại, lần này là lỗi trên web (Safari 16) chỉ xảy ra với 1 khách hàng nội bộ ở bộ phận kế toán. Nhóm không thể phát hành thêm bản mới trong tuần này nên bạn đề xuất xin quyền xem session của người đó (screen share) thay vì thêm log.",
  },
  {
    id: "l5-qa-4-severity-downgrade-negotiation",
    level: 5,
    topic: "qa",
    order: 4,
    titleVi: "Thuyết phục QA hạ mức độ nghiêm trọng của lỗi để kịp phát hành",
    contextVi:
      "QA gắn mức \"Blocker\" cho lỗi: trên trang hồ sơ, ảnh đại diện không cập nhật ngay sau khi người dùng tải ảnh mới, phải tải lại trang mới thấy (nguyên nhân là cache của CDN). Dữ liệu vẫn được lưu đúng. Bản phát hành là sáng mai, và nếu là Blocker thì phải hoãn. Bạn nghĩ nên là mức \"Minor\" và sửa trong bản vá tuần sau.",
    taskVi:
      "Nói bằng tiếng Anh với QA: đề xuất hạ mức độ, giải thích bằng dữ kiện, thừa nhận rủi ro hoặc điều QA lo ngại, và đề nghị một bước tiếp theo để cả hai đồng ý.",
    phrases: [
      { en: "I'd like to suggest lowering the severity", vi: "Tôi muốn đề nghị hạ mức độ nghiêm trọng" },
      { en: "the data is saved correctly", vi: "dữ liệu vẫn được lưu đúng" },
      { en: "I understand your concern", vi: "Tôi hiểu mối lo của bạn" },
      { en: "Would that work for you?", vi: "Bạn thấy như vậy được không?" },
    ],
    sampleEn:
      "I'd like to suggest lowering this bug from Blocker to Minor. The data is saved correctly, and the new photo appears after a refresh, so it's a display delay caused by CDN caching. I understand your concern that users may think the upload failed. To address that, I can add a short message saying that the photo may take a moment to update. Then we ship tomorrow and fix the cache headers in next week's patch. Would that work for you?",
    sampleVi:
      "Tôi muốn đề nghị hạ lỗi này từ Blocker xuống Minor. Dữ liệu vẫn được lưu đúng, và ảnh mới xuất hiện sau khi tải lại, nên đây là độ trễ hiển thị do cache của CDN. Tôi hiểu mối lo của bạn là người dùng có thể nghĩ việc tải ảnh đã thất bại. Để giải quyết, tôi có thể thêm một thông báo ngắn nói rằng ảnh có thể cần một lúc để cập nhật. Sau đó chúng ta phát hành ngày mai và sửa header cache trong bản vá tuần sau. Bạn thấy như vậy được không?",
    keyPoints: [
      { id: "propose-blocker-to-minor", vi: "Đề xuất hạ mức độ từ Blocker xuống Minor" },
      { id: "reason-data-saved-cdn-cache", vi: "Lý do: dữ liệu lưu đúng, chỉ là độ trễ hiển thị do cache CDN, tải lại là thấy" },
      { id: "acknowledge-user-confusion-mitigation", vi: "Thừa nhận lo ngại người dùng nghĩ tải ảnh thất bại; giảm bằng thông báo ngắn" },
      { id: "next-step-ship-patch-confirm", vi: "Bước tiếp theo: phát hành ngày mai, sửa cache header ở bản vá tuần sau, hỏi QA có đồng ý không" },
    ],
    retryPromptVi:
      "Làm lại, lần này lỗi là ứng dụng iOS hiển thị sai múi giờ trong lịch hẹn của khoảng 2% người dùng. Bạn đề nghị hạ từ Critical xuống Major, người nghe là QA lead, và đề nghị phát hành cùng feature flag tắt.",
  },
  {
    id: "l5-qa-5-regression-test-scope-tradeoff",
    level: 5,
    topic: "qa",
    order: 5,
    titleVi: "Chọn phạm vi regression test khi chỉ còn một ngày trước phát hành",
    contextVi:
      "Bạn là tech lead. Nhóm vừa nâng cấp thư viện xử lý ngày giờ ở backend (Java), ảnh hưởng đến báo giá, lịch hẹn và báo cáo. Bộ regression test đầy đủ mất 2 ngày của 2 QA, nhưng chỉ còn 1 ngày trước ngày phát hành đã hứa với khách hàng nội bộ. QA lead hỏi bạn nên làm gì.",
    taskVi:
      "Tự đưa ra phương án bằng tiếng Anh: các lựa chọn về phạm vi test hoặc ngày phát hành, đề xuất của bạn, lý do, rủi ro còn lại và cách theo dõi sau phát hành.",
    phrases: [
      { en: "risk-based testing", vi: "kiểm thử theo mức độ rủi ro" },
      { en: "the highest-risk areas", vi: "các khu vực rủi ro cao nhất" },
      { en: "monitor closely after release", vi: "theo dõi sát sau phát hành" },
      { en: "be ready to roll back", vi: "sẵn sàng rollback" },
    ],
    sampleEn:
      "We can run the full regression and delay the release, or test only the highest-risk areas today. I'd recommend risk-based testing: quotes, appointments and reports, because those are the flows that use date calculations. This lets us keep the release date. The risk is that we may miss a bug in a less common flow. To reduce it, we'll release behind a feature flag, monitor errors closely after release, and be ready to roll back. The remaining tests can run over the next two days.",
    sampleVi:
      "Chúng ta có thể chạy toàn bộ regression và hoãn phát hành, hoặc hôm nay chỉ test các khu vực rủi ro cao nhất. Tôi đề nghị kiểm thử theo mức độ rủi ro: báo giá, lịch hẹn và báo cáo, vì đó là những luồng dùng tính toán ngày giờ. Cách này giúp giữ ngày phát hành. Rủi ro là chúng ta có thể bỏ sót lỗi ở một luồng ít gặp hơn. Để giảm rủi ro, chúng ta phát hành sau feature flag, theo dõi sát lỗi sau phát hành và sẵn sàng rollback. Các bài test còn lại có thể chạy trong hai ngày tới.",
    keyPoints: [
      { id: "recommend-risk-based-testing", vi: "Đề xuất test theo rủi ro: báo giá, lịch hẹn, báo cáo" },
      { id: "reason-keep-release-date", vi: "Lý do: đó là các luồng dùng tính toán ngày giờ, và giữ được ngày phát hành" },
      { id: "risk-miss-rare-flow-bug", vi: "Rủi ro: có thể bỏ sót lỗi ở luồng ít gặp" },
      { id: "next-step-flag-monitor-rollback", vi: "Bước tiếp theo: feature flag, theo dõi lỗi, sẵn sàng rollback, chạy phần test còn lại sau" },
    ],
    retryPromptVi:
      "Làm lại, lần này thay đổi là nâng cấp SDK thanh toán trên iOS và Android, deadline phát hành là sau 2 ngày thay vì 1. Bạn có thêm thời gian nên hãy đề xuất test đầy đủ luồng thanh toán và chỉ test nhanh các phần khác.",
  },
  {
    id: "l5-qa-6-accessibility-bug-voice-assistant",
    level: 5,
    topic: "qa",
    order: 6,
    titleVi: "Lỗi trợ năng phát hiện muộn trên màn hình đọc: sửa ngay hay lên lịch",
    contextVi:
      "Bạn là dev của ứng dụng ngân hàng nội bộ trên iOS. Một đồng nghiệp dùng VoiceOver báo rằng nút \"Xác nhận chuyển khoản\" không được đọc tên, chỉ nghe \"button\". Ứng dụng sẽ phát hành cho 300 nhân viên sau 3 ngày. Sửa lỗi này rất nhanh (1 giờ), nhưng cũng cần kiểm tra các màn hình khác (khoảng 1 ngày). Designer và QA đang chờ ý kiến của bạn.",
    taskVi:
      "Dùng cấu trúc bạn đã học ở các bài trước để nói bằng tiếng Anh: đề xuất, lý do, rủi ro hoặc điều phải đánh đổi, và bước tiếp theo. Tự chọn những phương án để so sánh.",
    phrases: [
      { en: "accessibility label", vi: "nhãn trợ năng" },
      { en: "screen reader", vi: "trình đọc màn hình" },
      { en: "audit the other screens", vi: "rà soát các màn hình khác" },
    ],
    sampleEn:
      "I'd recommend fixing the missing accessibility label today and auditing the other screens before release. The fix takes about an hour, and a screen reader user can't confirm a transfer without it, so this is a real blocker for them. The audit takes about a day, which uses time from our three-day window. The risk is that we may find more issues and need to cut a small feature. If that happens, I'll talk to the designer and QA tomorrow to decide what to remove.",
    sampleVi:
      "Tôi đề nghị sửa nhãn trợ năng bị thiếu ngay hôm nay và rà soát các màn hình khác trước khi phát hành. Việc sửa mất khoảng một giờ, và người dùng trình đọc màn hình không thể xác nhận chuyển khoản nếu thiếu nhãn, nên đây là lỗi chặn thật sự với họ. Việc rà soát mất khoảng một ngày, lấy từ khoảng thời gian ba ngày của chúng ta. Rủi ro là có thể tìm thêm lỗi và phải cắt một tính năng nhỏ. Nếu vậy, ngày mai tôi sẽ nói chuyện với designer và QA để quyết định bỏ gì.",
    keyPoints: [
      { id: "recommend-fix-and-audit", vi: "Đề xuất sửa nhãn ngay hôm nay và rà soát các màn hình khác trước phát hành" },
      { id: "reason-blocks-screen-reader-users", vi: "Lý do: người dùng trình đọc màn hình không xác nhận được chuyển khoản; sửa chỉ mất 1 giờ" },
      { id: "tradeoff-audit-takes-a-day", vi: "Đánh đổi: rà soát mất khoảng một ngày; có thể tìm thêm lỗi và phải cắt tính năng nhỏ" },
      { id: "next-step-talk-designer-qa", vi: "Bước tiếp theo: ngày mai bàn với designer và QA xem bỏ gì" },
    ],
    retryPromptVi:
      "Làm lại, lần này là ứng dụng Android dùng TalkBack và lỗi là thứ tự focus bị sai trên form đăng ký. Hạn phát hành còn 5 ngày, người nghe là PM, và bạn đề xuất sửa xong trong sprint này nhưng không rà soát toàn bộ.",
  },

  // ───────────── review ─────────────
  {
    id: "l5-review-1-split-large-pull-request",
    level: 5,
    topic: "review",
    order: 1,
    titleVi: "Đề xuất tách pull request 1.400 dòng thành ba PR nhỏ",
    contextVi:
      "Bạn vừa mở một pull request 1.400 dòng cho tính năng lịch sử đơn hàng (Next.js): có thay đổi schema, API mới và giao diện. Reviewer, chị Thảo, nhắn rằng chị khó review hết trong một lần và hỏi bạn muốn làm thế nào. Chị cũng nói tuần này chị chỉ có thời gian review vào chiều thứ Tư. Bạn có thể giữ nguyên một PR hoặc tách thành ba PR (schema, API, giao diện).",
    taskVi:
      "Trả lời chị Thảo bằng tiếng Anh: nêu hai cách, đề xuất một cách, lý do, điều bất tiện khi chọn cách đó và bước tiếp theo của bạn.",
    phrases: [
      { en: "split the PR into three smaller ones", vi: "tách PR thành ba PR nhỏ hơn" },
      { en: "easier to review", vi: "dễ review hơn" },
      { en: "the downside is that …", vi: "điểm bất lợi là …" },
      { en: "I'll open them in order", vi: "tôi sẽ mở chúng theo thứ tự" },
    ],
    sampleEn:
      "I can keep one big PR, or split it into three: schema, API and UI. I'd suggest splitting, because smaller PRs are easier to review and safer to merge. The downside is that the three PRs depend on each other, so you'll need to review them in order. I'll open the schema PR in the next ten minutes, so you can review it on Wednesday afternoon. I'll also link the three PRs in the Jira ticket, so the context is clear.",
    sampleVi:
      "Tôi có thể giữ một PR lớn, hoặc tách thành ba: schema, API và giao diện. Tôi đề nghị tách, vì PR nhỏ dễ review hơn và an toàn hơn khi merge. Điểm bất lợi là ba PR phụ thuộc lẫn nhau, nên chị cần review theo thứ tự. Tôi sẽ mở PR schema trong mười phút tới, để chị review vào chiều thứ Tư. Tôi cũng sẽ liên kết ba PR trong ticket Jira để bối cảnh rõ ràng.",
    keyPoints: [
      { id: "suggest-split-three-prs", vi: "Đề xuất tách thành ba PR: schema, API, giao diện" },
      { id: "reason-easier-safer", vi: "Lý do: PR nhỏ dễ review và an toàn hơn khi merge" },
      { id: "downside-dependency-order", vi: "Bất lợi: ba PR phụ thuộc nhau, phải review theo thứ tự" },
      { id: "next-step-open-schema-link-jira", vi: "Bước tiếp theo: mở PR schema ngay, liên kết ba PR trong Jira" },
    ],
    retryPromptVi:
      "Làm lại, lần này reviewer là tech lead đang vội và bạn đề xuất giữ một PR nhưng chia thành các commit rõ ràng kèm mô tả từng phần. Nêu rõ rủi ro là PR vẫn lớn.",
  },
  {
    id: "l5-review-2-merge-now-refactor-later",
    level: 5,
    topic: "review",
    order: 2,
    titleVi: "Không đồng ý refactor ngay trong PR: merge trước, tách ticket sau",
    contextVi:
      "Bạn mở PR sửa lỗi tính sai phí vận chuyển cho đơn quốc tế (service Node.js). Reviewer, anh Khoa, yêu cầu bạn refactor luôn module tính phí vì code cũ rất khó đọc. Việc đó cần thêm 2 ngày, trong khi lỗi đang làm công ty thu thiếu phí ở khoảng 30 đơn mỗi ngày. Bạn muốn merge bản sửa nhỏ trước.",
    taskVi:
      "Trả lời anh Khoa bằng tiếng Anh một cách lịch sự: đề xuất hướng đi của bạn, lý do, rủi ro nếu không refactor ngay và bước tiếp theo.",
    phrases: [
      { en: "I agree the module needs a refactor", vi: "Tôi đồng ý module này cần refactor" },
      { en: "merge the fix first", vi: "merge bản sửa trước" },
      { en: "a follow-up ticket", vi: "một ticket theo dõi sau" },
      { en: "undercharging", vi: "thu thiếu phí" },
    ],
    sampleEn:
      "I agree the shipping module needs a refactor. However, I'd like to merge the fix first, because we're undercharging about thirty orders every day. The refactor needs two more days, and mixing it with the fix would make the change harder to review. The risk is that the messy code stays for a while, and another bug may appear there. So I'll create a follow-up ticket for the refactor today, and add tests around the fee calculation so the next change is safer.",
    sampleVi:
      "Tôi đồng ý module phí vận chuyển cần refactor. Tuy nhiên, tôi muốn merge bản sửa trước, vì mỗi ngày chúng ta đang thu thiếu phí khoảng ba mươi đơn. Việc refactor cần thêm hai ngày, và trộn nó với bản sửa sẽ làm thay đổi khó review hơn. Rủi ro là code lộn xộn còn đó một thời gian, và có thể xuất hiện lỗi khác ở đó. Vì vậy hôm nay tôi sẽ tạo ticket theo dõi cho việc refactor, và thêm test quanh phần tính phí để lần thay đổi sau an toàn hơn.",
    keyPoints: [
      { id: "propose-merge-fix-first", vi: "Đề xuất merge bản sửa trước, refactor sau" },
      { id: "reason-undercharging-30-orders", vi: "Lý do: đang thu thiếu phí ~30 đơn/ngày; refactor cần 2 ngày và làm PR khó review" },
      { id: "risk-messy-code-remains", vi: "Rủi ro: code lộn xộn còn đó và có thể sinh lỗi khác" },
      { id: "next-step-ticket-and-tests", vi: "Bước tiếp theo: tạo ticket refactor hôm nay, thêm test cho phần tính phí" },
    ],
    retryPromptVi:
      "Làm lại, lần này reviewer là một đồng nghiệp senior ở nhóm khác và bạn muốn lịch sự nhưng kiên quyết. Lần này bạn đồng ý refactor MỘT phần nhỏ (đổi tên hàm) ngay trong PR, còn phần lớn để ticket riêng.",
  },
  {
    id: "l5-review-3-request-changes-or-approve-junior-pr",
    level: 5,
    topic: "review",
    order: 3,
    titleVi: "Review PR của bạn mới vào nghề: yêu cầu sửa hay approve kèm góp ý",
    contextVi:
      "Minh, bạn mới vào nhóm được 2 tuần, mở PR thêm endpoint xóa tài khoản người dùng (Node.js). Logic đúng, nhưng chưa có test và chưa kiểm tra quyền (bất kỳ người dùng đăng nhập nào cũng gọi được). Bạn là reviewer. Bạn có thể chọn \"Request changes\" hoặc \"Approve\" kèm bình luận để Minh sửa sau. Minh có vẻ hơi lo lắng và tuần này có hạn nộp.",
    taskVi:
      "Nói bằng tiếng Anh với Minh (trong cuộc gọi ngắn): chọn một cách xử lý, giải thích lý do, nêu rủi ro hoặc điều bạn cân nhắc, và hướng dẫn bước tiếp theo, giọng khích lệ.",
    phrases: [
      { en: "Nice work on the logic.", vi: "Phần logic làm tốt." },
      { en: "request changes", vi: "yêu cầu thay đổi" },
      { en: "a permission check", vi: "kiểm tra quyền" },
      { en: "I'm happy to pair with you", vi: "Tôi sẵn lòng pair với bạn" },
    ],
    sampleEn:
      "Nice work on the logic, the endpoint does what the ticket asks. I'm going to request changes, though, because any logged-in user can currently delete any account. That's a security risk, so I can't approve it as it is. I know the deadline is close, but the fix is small: add a permission check and two tests. I'm happy to pair with you for thirty minutes tomorrow morning, and then I can approve it right away.",
    sampleVi:
      "Phần logic làm tốt, endpoint làm đúng những gì ticket yêu cầu. Tuy nhiên tôi sẽ chọn yêu cầu thay đổi, vì hiện giờ bất kỳ người dùng đã đăng nhập nào cũng xóa được tài khoản của người khác. Đó là rủi ro bảo mật, nên tôi không thể approve như hiện tại. Tôi biết hạn nộp đã gần, nhưng việc sửa nhỏ thôi: thêm kiểm tra quyền và hai bài test. Tôi sẵn lòng pair với bạn ba mươi phút sáng mai, rồi tôi có thể approve ngay.",
    keyPoints: [
      { id: "decision-request-changes", vi: "Quyết định: chọn Request changes (có khen phần logic)" },
      { id: "reason-security-any-user-delete", vi: "Lý do: bất kỳ user đăng nhập nào cũng xóa được tài khoản khác" },
      { id: "tradeoff-deadline-small-fix", vi: "Cân nhắc: hạn nộp gần nhưng việc sửa nhỏ (kiểm tra quyền, 2 test)" },
      { id: "next-step-pair-tomorrow", vi: "Bước tiếp theo: pair 30 phút sáng mai rồi approve" },
    ],
    retryPromptVi:
      "Làm lại, lần này lỗi chỉ là thiếu test (không có vấn đề bảo mật) và hạn nộp là ngày mai, nên bạn approve kèm góp ý. Nêu rõ rủi ro khi merge mà chưa có test và cam kết ai sẽ thêm test, khi nào.",
  },
  {
    id: "l5-review-4-library-or-custom-date-picker",
    level: 5,
    topic: "review",
    order: 4,
    titleVi: "Dùng thư viện chọn ngày có sẵn hay tự viết component trong PR",
    contextVi:
      "Trong PR của bạn đồng nghiệp, designer Vy xem bản demo và hỏi vì sao form đặt lịch dùng thư viện date picker bên ngoài (nặng thêm 45 KB sau khi nén) thay vì component tự viết. Bạn là người chọn thư viện. Thư viện hỗ trợ sẵn bàn phím và trình đọc màn hình, còn tự viết cần khoảng 5 ngày và cần test trên nhiều trình duyệt.",
    taskVi:
      "Giải thích bằng tiếng Anh cho Vy: hai phương án, bạn chọn gì, lý do, điều phải đánh đổi (kích thước, kiểm soát giao diện) và bước tiếp theo.",
    phrases: [
      { en: "bundle size", vi: "kích thước bundle" },
      { en: "out of the box", vi: "có sẵn ngay khi dùng" },
      { en: "less control over the styling", vi: "ít kiểm soát hơn về giao diện" },
      { en: "lazy-load the component", vi: "tải component theo yêu cầu" },
    ],
    sampleEn:
      "I chose the library, and I'd keep it. It supports the keyboard and screen readers out of the box, while building our own would take about five days and a lot of browser testing. The trade-off is a larger bundle, plus less control over the styling. To reduce the size, I'll lazy-load the component only on the booking page. Then I'll check with you whether the library theme can match your design, and if not, we can reconsider.",
    sampleVi:
      "Tôi đã chọn thư viện, và tôi đề nghị giữ nó. Nó có sẵn hỗ trợ bàn phím và trình đọc màn hình, trong khi tự xây sẽ mất khoảng năm ngày và nhiều việc test trình duyệt. Đánh đổi là bundle lớn hơn, cộng với kiểm soát giao diện ít hơn. Để giảm kích thước, tôi sẽ tải component theo yêu cầu, chỉ ở trang đặt lịch. Sau đó tôi sẽ cùng bạn kiểm tra xem theme của thư viện có khớp thiết kế không, nếu không thì chúng ta sẽ cân nhắc lại.",
    keyPoints: [
      { id: "keep-library", vi: "Đề xuất giữ thư viện bên ngoài" },
      { id: "reason-accessibility-saves-days", vi: "Lý do: có sẵn hỗ trợ bàn phím/trình đọc màn hình, tự viết mất ~5 ngày" },
      { id: "tradeoff-bundle-styling", vi: "Đánh đổi: bundle lớn hơn, ít kiểm soát giao diện" },
      { id: "next-step-lazy-load-check-theme", vi: "Bước tiếp theo: tải theo yêu cầu, kiểm tra theme với designer, cân nhắc lại nếu không khớp" },
    ],
    retryPromptVi:
      "Làm lại, lần này người hỏi là tech lead lo ngại về bảo trì lâu dài (thư viện có thể ngừng cập nhật). Bạn vẫn đề xuất dùng thư viện nhưng thêm một lớp bọc (wrapper) để dễ thay thế sau này.",
  },
  {
    id: "l5-review-5-breaking-change-in-shared-response",
    level: 5,
    topic: "review",
    order: 5,
    titleVi: "Góp ý với đồng nghiệp senior về PR đổi cấu trúc response của API dùng chung",
    contextVi:
      "Anh Phong (senior backend) mở PR đổi trường `price` trong response của API sản phẩm từ số sang object `{ amount, currency }` để hỗ trợ nhiều tiền tệ. Bạn là dev mobile và biết bản app iOS/Android đang chạy trên điện thoại người dùng sẽ crash vì giải mã sai, và người dùng cập nhật app rất chậm (khoảng 40% vẫn ở bản cũ sau 1 tháng). Bạn được yêu cầu review.",
    taskVi:
      "Viết/nói bình luận bằng tiếng Anh cho anh Phong: lịch sự nêu vấn đề, đề xuất một hướng thay thế, lý do, đánh đổi và bước tiếp theo.",
    phrases: [
      { en: "a breaking change", vi: "một thay đổi gây lỗi tương thích" },
      { en: "backward compatible", vi: "tương thích ngược" },
      { en: "keep the old field for now", vi: "tạm giữ trường cũ" },
      { en: "older app versions", vi: "các phiên bản app cũ" },
    ],
    sampleEn:
      "Thanks for the PR, the multi-currency support is a good idea. My concern is that this is a breaking change for older app versions, and about forty percent of users are still on them. I'd suggest keeping the old price field for now and adding the new object as a separate field. The trade-off is that the response is a bit larger and the code is duplicated for a while. We can announce the old field as deprecated and remove it once most users have updated. Can we talk about a removal date this week?",
    sampleVi:
      "Cảm ơn anh về PR, hỗ trợ đa tiền tệ là ý hay. Mối lo của tôi là đây là thay đổi gây lỗi tương thích với các phiên bản app cũ, và khoảng bốn mươi phần trăm người dùng vẫn đang dùng chúng. Tôi đề nghị tạm giữ trường price cũ và thêm object mới thành một trường riêng. Đánh đổi là response lớn hơn một chút và code bị lặp trong một thời gian. Chúng ta có thể thông báo trường cũ là deprecated và xóa khi đa số người dùng đã cập nhật. Tuần này mình bàn ngày xóa được không?",
    keyPoints: [
      { id: "raise-breaking-change-concern", vi: "Nêu vấn đề: thay đổi gây lỗi với app cũ (~40% người dùng)" },
      { id: "suggest-keep-old-add-new", vi: "Đề xuất giữ trường price cũ và thêm trường object mới" },
      { id: "tradeoff-bigger-response-duplication", vi: "Đánh đổi: response lớn hơn, code lặp một thời gian" },
      { id: "next-step-deprecate-removal-date", vi: "Bước tiếp theo: đánh dấu deprecated, bàn ngày xóa trong tuần" },
    ],
    retryPromptVi:
      "Làm lại, lần này bạn là dev web (React) và vấn đề là response đổi tên trường `userName` thành `username`, làm trang hồ sơ trống. Người nhận là một đồng nghiệp ngang cấp, và bạn đề xuất cách hỗ trợ cả hai tên trong 2 tuần.",
  },
  {
    id: "l5-review-6-versioned-push-payload-review",
    level: 5,
    topic: "review",
    order: 6,
    titleVi: "Review PR đổi payload thông báo đẩy: đề xuất đánh số phiên bản payload",
    contextVi:
      "Bạn là dev iOS. Đồng nghiệp backend, chị Ngân, mở PR đổi cấu trúc payload của push notification: bỏ trường `deepLink`, đưa vào `data.route`. Chị muốn merge hôm nay. Bạn biết app iOS bản 3.8 và Android bản 3.6 (chiếm 35% người dùng) vẫn đọc `deepLink`, và bản mới sẽ lên cửa hàng sau 10 ngày. Bạn có thể đề xuất nhiều cách (đổi ngay, gửi cả hai trường, đánh số phiên bản payload).",
    taskVi:
      "Viết bình luận hoặc nói bằng tiếng Anh với chị Ngân: tự chọn phương án để so sánh, đề xuất một, lý do, rủi ro và bước tiếp theo cụ thể. Chị chưa có thông tin về các bản app cũ.",
    phrases: [
      { en: "payload version", vi: "phiên bản payload" },
      { en: "send both fields", vi: "gửi cả hai trường" },
      { en: "until the new app is live", vi: "cho đến khi app mới lên cửa hàng" },
    ],
    sampleEn:
      "Before we merge, I need to flag that app 3.8 on iOS and 3.6 on Android still read the deepLink field, and they cover about 35% of users. If we remove it today, taps on notifications will stop opening the right screen for them. I'd suggest sending both fields until the new apps are live in about ten days. The downside is a slightly bigger payload and some temporary duplication. I'll add a payload version number now, and I'll create a ticket to remove the old field after the new release.",
    sampleVi:
      "Trước khi merge, tôi cần lưu ý rằng app 3.8 trên iOS và 3.6 trên Android vẫn đọc trường deepLink, và chúng chiếm khoảng 35% người dùng. Nếu xóa nó hôm nay, việc chạm vào thông báo sẽ không mở đúng màn hình với họ. Tôi đề nghị gửi cả hai trường cho đến khi app mới lên cửa hàng, khoảng mười ngày nữa. Điểm bất lợi là payload lớn hơn một chút và tạm thời bị lặp. Tôi sẽ thêm số phiên bản payload ngay bây giờ, và tạo ticket xóa trường cũ sau bản phát hành mới.",
    keyPoints: [
      { id: "flag-old-apps-read-deeplink", vi: "Nêu vấn đề: app iOS 3.8/Android 3.6 (~35%) vẫn đọc deepLink" },
      { id: "suggest-send-both-fields", vi: "Đề xuất gửi cả hai trường cho đến khi app mới lên cửa hàng (~10 ngày)" },
      { id: "downside-bigger-payload", vi: "Bất lợi: payload lớn hơn, lặp tạm thời; nếu xóa ngay, chạm thông báo mở sai màn hình" },
      { id: "next-step-version-and-ticket", vi: "Bước tiếp theo: thêm số phiên bản payload, tạo ticket xóa trường cũ sau" },
    ],
    retryPromptVi:
      "Làm lại, lần này thay đổi là backend đổi định dạng deep link của email (từ /order?id=1 sang /orders/1) và người nghe là PM, không rành kỹ thuật. Giải thích hậu quả bằng ngôn ngữ đơn giản và đề xuất chuyển hướng (redirect) đường dẫn cũ.",
  },

  // ───────────── api ─────────────
  {
    id: "l5-api-1-cursor-or-offset-pagination",
    level: 5,
    topic: "api",
    order: 1,
    titleVi: "Chọn phân trang cursor hay offset cho API danh sách tin nhắn",
    contextVi:
      "Bạn thiết kế API danh sách tin nhắn cho app chat. Bảng messages có 80 triệu dòng và tin nhắn mới liên tục được thêm. Offset pagination dễ làm cho client, nhưng truy vấn chậm dần ở trang sâu (trang 5.000 mất hơn 2 giây) và có thể lặp tin khi có tin mới. Cursor pagination nhanh và ổn định, nhưng không nhảy thẳng đến trang bất kỳ. Nhóm mobile (anh Đức) cần biết bạn chọn gì.",
    taskVi:
      "Trình bày bằng tiếng Anh với anh Đức: hai phương án, bạn đề xuất gì, lý do, điều anh ấy phải đánh đổi ở phía client và bước tiếp theo.",
    phrases: [
      { en: "cursor-based pagination", vi: "phân trang theo cursor" },
      { en: "gets slower on deep pages", vi: "chậm dần ở các trang sâu" },
      { en: "jump to a specific page", vi: "nhảy tới một trang cụ thể" },
      { en: "share an example response", vi: "chia sẻ một response ví dụ" },
    ],
    sampleEn:
      "We can use offset or cursor pagination. I recommend cursor-based pagination, because offset gets slower on deep pages, and page 5,000 already takes over two seconds. Cursors also avoid duplicate messages when new ones arrive. The trade-off for your team is that the app can't jump to a specific page, so it will load older messages as the user scrolls up. That fits a chat screen well. I'll share an example response with the next cursor today, and we can test it on staging tomorrow.",
    sampleVi:
      "Chúng ta có thể dùng phân trang offset hoặc cursor. Tôi đề xuất phân trang theo cursor, vì offset chậm dần ở các trang sâu, và trang 5.000 đã mất hơn hai giây. Cursor cũng tránh được tin nhắn bị lặp khi có tin mới đến. Đánh đổi với nhóm anh là app không thể nhảy tới một trang cụ thể, nên nó sẽ tải các tin cũ hơn khi người dùng cuộn lên. Điều đó phù hợp với màn hình chat. Hôm nay tôi sẽ chia sẻ một response ví dụ có cursor kế tiếp, và ngày mai chúng ta test trên staging.",
    keyPoints: [
      { id: "recommend-cursor", vi: "Đề xuất phân trang cursor" },
      { id: "reason-slow-deep-pages-duplicates", vi: "Lý do: offset chậm ở trang sâu (trang 5.000 > 2 giây), cursor tránh tin bị lặp" },
      { id: "tradeoff-no-jump-to-page", vi: "Đánh đổi: không nhảy tới trang cụ thể, tải tin cũ khi cuộn" },
      { id: "next-step-example-response-staging", vi: "Bước tiếp theo: chia sẻ response ví dụ hôm nay, test trên staging ngày mai" },
    ],
    retryPromptVi:
      "Làm lại, lần này là API danh sách đơn hàng cho trang quản trị web (bảng có 200.000 dòng, người dùng cần nhảy tới trang bất kỳ). Bạn đề xuất giữ offset và nêu giới hạn tối đa số trang để giảm rủi ro chậm.",
  },
  {
    id: "l5-api-2-retry-backoff-or-queue-on-429",
    level: 5,
    topic: "api",
    order: 2,
    titleVi: "Xử lý lỗi 429 từ API đối tác: retry có backoff hay đưa vào hàng đợi",
    contextVi:
      "Service của bạn gọi API đối tác gửi SMS và nhận lỗi 429 (rate limit 50 request/giây) vào giờ cao điểm, khoảng 8% yêu cầu thất bại. Có hai hướng: (A) retry với exponential backoff trong code hiện tại, đơn giản nhưng có thể làm request kéo dài; (B) đưa tin nhắn vào hàng đợi và xử lý với tốc độ giới hạn, đáng tin hơn nhưng cần 3 ngày triển khai. Tech lead hỏi ý kiến bạn trên Slack huddle.",
    taskVi:
      "Nói bằng tiếng Anh với tech lead: so sánh hai phương án, đề xuất một, lý do, rủi ro và bước tiếp theo.",
    phrases: [
      { en: "exponential backoff", vi: "backoff theo cấp số nhân" },
      { en: "rate limit", vi: "giới hạn tốc độ" },
      { en: "a message queue", vi: "hàng đợi tin nhắn" },
      { en: "as a stopgap", vi: "như một giải pháp tạm" },
    ],
    sampleEn:
      "I see two options: retry with exponential backoff, or put messages in a queue. I'd recommend the queue, because we are hitting the rate limit every peak hour, and retries only add more traffic to the partner API. The downside is that it takes about three days to build, and messages may arrive a few seconds late. As a stopgap, I can add a simple backoff this afternoon, so we reduce the failures now. Then I'll start the queue work tomorrow and share a design in a short doc.",
    sampleVi:
      "Tôi thấy hai lựa chọn: retry với exponential backoff, hoặc đưa tin nhắn vào hàng đợi. Tôi đề nghị hàng đợi, vì chúng ta chạm giới hạn tốc độ mỗi giờ cao điểm, và retry chỉ thêm lưu lượng cho API đối tác. Điểm bất lợi là cần khoảng ba ngày để xây, và tin nhắn có thể đến trễ vài giây. Như một giải pháp tạm, chiều nay tôi có thể thêm backoff đơn giản để giảm lỗi ngay bây giờ. Sau đó ngày mai tôi sẽ bắt đầu làm hàng đợi và chia sẻ thiết kế trong một tài liệu ngắn.",
    keyPoints: [
      { id: "recommend-queue", vi: "Đề xuất dùng hàng đợi" },
      { id: "reason-peak-rate-limit-retries-worse", vi: "Lý do: chạm rate limit mỗi giờ cao điểm, retry làm tăng lưu lượng" },
      { id: "downside-three-days-delay", vi: "Đánh đổi: mất ~3 ngày xây, tin nhắn có thể trễ vài giây" },
      { id: "next-step-stopgap-backoff-design-doc", vi: "Bước tiếp theo: thêm backoff tạm chiều nay, bắt đầu hàng đợi ngày mai, chia sẻ tài liệu thiết kế" },
    ],
    retryPromptVi:
      "Làm lại, lần này lỗi 429 đến từ API bản đồ trả phí, mỗi request tốn tiền, và người nghe là PM quan tâm chi phí. Đề xuất thêm cache kết quả 10 phút trước khi làm gì khác, và nêu rủi ro dữ liệu cũ.",
  },
  {
    id: "l5-api-3-webhook-or-polling-payment-status",
    level: 5,
    topic: "api",
    order: 3,
    titleVi: "Nhận trạng thái thanh toán bằng webhook hay polling",
    contextVi:
      "Bạn tích hợp cổng thanh toán cho trang checkout. Cổng này hỗ trợ cả webhook lẫn API tra cứu trạng thái. Polling (hỏi mỗi 5 giây) dễ làm và không cần mở endpoint công khai, nhưng tạo nhiều request. Webhook cập nhật gần như tức thì, nhưng cần bảo mật chữ ký, xử lý trùng lặp (idempotency) và retry khi server sập. PM chị Hạnh muốn biết bạn chọn hướng nào vì nó ảnh hưởng đến lịch.",
    taskVi:
      "Trình bày bằng tiếng Anh với chị Hạnh: hai hướng, bạn đề xuất hướng nào, lý do, rủi ro, và cách giảm rủi ro hoặc bước tiếp theo. Giải thích đơn giản.",
    phrases: [
      { en: "receive a notification when the status changes", vi: "nhận thông báo khi trạng thái thay đổi" },
      { en: "verify the signature", vi: "xác minh chữ ký" },
      { en: "handle duplicate events", vi: "xử lý sự kiện trùng lặp" },
      { en: "as a fallback", vi: "để dự phòng" },
    ],
    sampleEn:
      "We can either ask the gateway for the status every five seconds, or let the gateway notify us with a webhook. I'd go with the webhook, because customers see their payment result almost instantly, and we avoid a lot of extra requests. The risk is that webhooks can arrive twice or not at all. To reduce it, I'll verify the signature, ignore duplicate events, and keep a slow status check as a fallback. It adds about two days to the plan, and I'll update the Jira ticket today.",
    sampleVi:
      "Chúng ta có thể hỏi cổng thanh toán về trạng thái mỗi năm giây, hoặc để cổng thông báo cho chúng ta bằng webhook. Tôi chọn webhook, vì khách hàng thấy kết quả thanh toán gần như tức thì, và chúng ta tránh được nhiều request thừa. Rủi ro là webhook có thể đến hai lần hoặc không đến. Để giảm rủi ro, tôi sẽ xác minh chữ ký, bỏ qua sự kiện trùng lặp, và giữ một lần kiểm tra trạng thái chậm để dự phòng. Việc này thêm khoảng hai ngày vào kế hoạch, và hôm nay tôi sẽ cập nhật ticket Jira.",
    keyPoints: [
      { id: "choose-webhook", vi: "Đề xuất dùng webhook" },
      { id: "reason-instant-fewer-requests", vi: "Lý do: kết quả gần như tức thì, ít request thừa" },
      { id: "risk-duplicate-missing-events", vi: "Rủi ro: webhook có thể trùng hoặc không đến; giảm bằng xác minh chữ ký, bỏ qua trùng lặp, kiểm tra dự phòng" },
      { id: "next-step-two-days-jira", vi: "Bước tiếp theo: thêm ~2 ngày vào kế hoạch, cập nhật Jira hôm nay" },
    ],
    retryPromptVi:
      "Làm lại, lần này là app mobile kiểm tra kết quả thanh toán ví điện tử và đối tác KHÔNG hỗ trợ webhook, nên bạn đề xuất polling với khoảng cách tăng dần (2, 5, 10 giây) và dừng sau 60 giây.",
  },
  {
    id: "l5-api-4-deprecate-field-timeline",
    level: 5,
    topic: "api",
    order: 4,
    titleVi: "Lên kế hoạch ngừng hỗ trợ trường phone_number cũ của API khách hàng",
    contextVi:
      "API khách hàng có trường `phone_number` (chuỗi tự do) mà bạn muốn thay bằng `phone` (chuẩn E.164, có mã quốc gia). Hiện có 3 nhóm khách hàng nội bộ đang dùng trường cũ: nhóm CRM, nhóm báo cáo và nhóm app. Bạn có thể xóa trường cũ vào cuối sprint, hoặc giữ nó 8 tuần với cảnh báo deprecated. Trưởng nhóm CRM, anh Quân, lo việc xóa sớm làm hỏng báo cáo cuối tháng.",
    taskVi:
      "Nói bằng tiếng Anh với anh Quân: đề xuất một kế hoạch, lý do, rủi ro hoặc chi phí, và bước tiếp theo để các nhóm chuẩn bị.",
    phrases: [
      { en: "a deprecation period", vi: "thời gian ngừng hỗ trợ dần" },
      { en: "mark the field as deprecated", vi: "đánh dấu trường là deprecated" },
      { en: "migrate to the new field", vi: "chuyển sang trường mới" },
      { en: "a hard deadline", vi: "hạn chót cứng" },
    ],
    sampleEn:
      "I'd like to keep the old phone_number field for eight weeks and mark it as deprecated. Removing it at the end of the sprint is faster, but it could break your month-end reports and the other two teams' apps. The cost is that we maintain two fields for two months. To keep the plan moving, I'll send all three teams a migration guide today and set a hard removal date. I'll also add a warning header, so every call to the old field is visible in our logs.",
    sampleVi:
      "Tôi muốn giữ trường phone_number cũ trong tám tuần và đánh dấu nó là deprecated. Xóa vào cuối sprint thì nhanh hơn, nhưng có thể làm hỏng báo cáo cuối tháng của anh và app của hai nhóm khác. Chi phí là chúng ta duy trì hai trường trong hai tháng. Để kế hoạch tiến triển, hôm nay tôi sẽ gửi cho cả ba nhóm hướng dẫn chuyển đổi và đặt một ngày xóa chắc chắn. Tôi cũng sẽ thêm header cảnh báo, để mọi lần gọi trường cũ đều thấy được trong log.",
    keyPoints: [
      { id: "propose-eight-week-deprecation", vi: "Đề xuất giữ trường cũ 8 tuần và đánh dấu deprecated" },
      { id: "reason-protect-reports-apps", vi: "Lý do: xóa sớm có thể làm hỏng báo cáo cuối tháng và app của hai nhóm khác" },
      { id: "cost-two-fields", vi: "Chi phí: duy trì hai trường trong hai tháng" },
      { id: "next-step-guide-date-warning", vi: "Bước tiếp theo: gửi hướng dẫn chuyển đổi, đặt ngày xóa, thêm header cảnh báo để theo dõi trong log" },
    ],
    retryPromptVi:
      "Làm lại, lần này chỉ có MỘT nhóm dùng trường cũ (nhóm app Android) và nhóm đó hứa chuyển xong trong 2 tuần. Bạn đề xuất thời gian ngắn hơn (3 tuần) và người nghe là chị trưởng nhóm Android.",
  },
  {
    id: "l5-api-5-cache-ttl-freshness-tradeoff",
    level: 5,
    topic: "api",
    order: 5,
    titleVi: "Chọn thời gian sống của cache Redis cho API tồn kho: nhanh hay luôn mới",
    contextVi:
      "API tồn kho của cửa hàng online đang quá tải: 1.200 request/giây vào giờ khuyến mãi, và database CPU lên 90%. Bạn muốn thêm cache Redis. Nếu cache 60 giây, database nhẹ đi nhiều nhưng số tồn kho hiển thị có thể cũ tới 1 phút, gây bán vượt số lượng. Nếu cache 5 giây, ít rủi ro bán vượt nhưng giảm tải ít hơn. Trang thanh toán vẫn kiểm tra tồn kho thật khi đặt hàng. PM đang chờ quyết định trước khuyến mãi tối nay.",
    taskVi:
      "Tự trình bày bằng tiếng Anh cho PM: các lựa chọn, đề xuất của bạn, lý do, rủi ro và cách giảm, bước tiếp theo trước khuyến mãi tối nay.",
    phrases: [
      { en: "cache for 15 seconds", vi: "cache 15 giây" },
      { en: "stale data", vi: "dữ liệu cũ" },
      { en: "oversell", vi: "bán vượt số lượng" },
      { en: "the checkout still verifies stock", vi: "bước thanh toán vẫn kiểm tra tồn kho" },
    ],
    sampleEn:
      "I recommend a cache of fifteen seconds. A sixty-second cache would protect the database better, but the stock numbers could be a minute old, which raises the chance of overselling. A five-second cache is safer, but it may not reduce the load enough tonight. The remaining risk is some stale numbers on product pages. That's acceptable, because the checkout still verifies the real stock. Before the promotion, I'll load test the setting on staging and watch the database CPU during the first hour.",
    sampleVi:
      "Tôi đề nghị cache mười lăm giây. Cache sáu mươi giây sẽ bảo vệ database tốt hơn, nhưng số tồn kho có thể cũ một phút, làm tăng khả năng bán vượt. Cache năm giây an toàn hơn, nhưng có thể không giảm tải đủ tối nay. Rủi ro còn lại là một số con số cũ trên trang sản phẩm. Điều đó chấp nhận được, vì bước thanh toán vẫn kiểm tra tồn kho thật. Trước khuyến mãi, tôi sẽ load test cấu hình này trên staging và theo dõi CPU database trong giờ đầu tiên.",
    keyPoints: [
      { id: "recommend-15-second-cache", vi: "Đề xuất cache 15 giây (so với 60 giây và 5 giây)" },
      { id: "reason-balance-load-oversell", vi: "Lý do: 60 giây tăng nguy cơ bán vượt, 5 giây có thể không giảm tải đủ" },
      { id: "risk-stale-numbers-acceptable", vi: "Rủi ro: số liệu cũ trên trang sản phẩm, chấp nhận được vì thanh toán kiểm tra tồn kho thật" },
      { id: "next-step-load-test-monitor", vi: "Bước tiếp theo: load test trên staging, theo dõi CPU database giờ đầu" },
    ],
    retryPromptVi:
      "Làm lại, lần này là API điểm thưởng của khách hàng (dữ liệu quan trọng hơn: người dùng thấy điểm sai sẽ khiếu nại). Người nghe là tech lead và bạn đề xuất cache ngắn 3 giây kèm xóa cache ngay khi điểm thay đổi.",
  },
  {
    id: "l5-api-6-proactive-refresh-or-retry-on-401",
    level: 5,
    topic: "api",
    order: 6,
    titleVi: "App iOS nên làm mới access token trước hạn hay chỉ làm khi gặp lỗi 401",
    contextVi:
      "Bạn là dev iOS của một app giao đồ ăn. Access token hết hạn sau 15 phút. Hiện app chỉ làm mới token khi gặp 401, nên khoảng 2% yêu cầu đặt món bị lỗi hoặc phải gửi lại khi mạng yếu. Phương án khác là làm mới trước hạn 2 phút bằng một bộ hẹn giờ, nhưng cần xử lý khi app chạy nền và khi nhiều request cùng làm mới. Chị trưởng nhóm backend, chị Oanh, hỏi bạn chọn cách nào vì ảnh hưởng đến lượng gọi API refresh.",
    taskVi:
      "Tự tổ chức bằng tiếng Anh: nêu phương án, đề xuất của bạn, lý do, rủi ro hoặc tác động lên backend, và bước tiếp theo.",
    phrases: [
      { en: "refresh the token before it expires", vi: "làm mới token trước khi hết hạn" },
      { en: "a single refresh request", vi: "chỉ một request làm mới" },
      { en: "extra load on your service", vi: "tải thêm lên service của chị" },
    ],
    sampleEn:
      "I'd like to refresh the token two minutes before it expires, and keep the 401 handler as a safety net. Right now about two percent of order requests fail when the network is weak, so this should reduce those failures. The cost is extra load on your refresh endpoint, because some tokens will be refreshed that users would never have used. To control it, I'll make sure only one refresh request runs at a time. Could you tell me the highest traffic your endpoint can handle? I'll test it on TestFlight first.",
    sampleVi:
      "Tôi muốn làm mới token trước khi hết hạn hai phút, và giữ phần xử lý 401 như lưới an toàn. Hiện khoảng hai phần trăm yêu cầu đặt món thất bại khi mạng yếu, nên cách này sẽ giảm những lỗi đó. Cái giá là tải thêm lên endpoint refresh của chị, vì một số token sẽ được làm mới dù người dùng không dùng đến. Để kiểm soát, tôi sẽ đảm bảo chỉ có một request làm mới chạy tại một thời điểm. Chị cho tôi biết lưu lượng cao nhất endpoint xử lý được không? Tôi sẽ test trên TestFlight trước.",
    keyPoints: [
      { id: "propose-proactive-refresh", vi: "Đề xuất làm mới token trước hạn 2 phút, giữ xử lý 401 làm dự phòng" },
      { id: "reason-two-percent-failures", vi: "Lý do: ~2% yêu cầu đặt món lỗi khi mạng yếu" },
      { id: "cost-extra-refresh-load", vi: "Rủi ro: tải thêm lên endpoint refresh; giảm bằng chỉ một request làm mới cùng lúc" },
      { id: "next-step-ask-capacity-testflight", vi: "Bước tiếp theo: hỏi lưu lượng tối đa của endpoint, test trên TestFlight trước" },
    ],
    retryPromptVi:
      "Làm lại, lần này bạn là dev web (React SPA) lưu token trong bộ nhớ và người nghe là đồng nghiệp bảo mật. Bạn cân nhắc làm mới theo khoảng hẹn so với làm mới khi tab quay lại hoạt động, và nêu rủi ro lộ token.",
  },

  // ───────────── release ─────────────
  {
    id: "l5-release-1-rollback-or-hotfix-crash-spike",
    level: 5,
    topic: "release",
    order: 1,
    titleVi: "Crash tăng vọt sau phát hành: rollback bản cũ hay vá nóng",
    contextVi:
      "Bản 4.2 của app Android phát hành sáng nay với rollout 100%. Sau 3 giờ, tỷ lệ crash tăng từ 0,4% lên 3,1%, tập trung ở Android 12 khi mở màn hình bản đồ. Bạn đã tìm ra nguyên nhân khả dĩ (một null pointer) và biết cách sửa trong khoảng 2 giờ, nhưng cần build, test và đợi Play Console duyệt (thường 1 đến vài giờ). Rollback về bản 4.1 ổn định nhanh hơn nhưng mất tính năng mới và một sửa lỗi thanh toán. Release manager chị Linh hỏi bạn nên làm gì.",
    taskVi:
      "Báo cáo bằng tiếng Anh cho chị Linh: hai phương án, đề xuất MỘT, lý do, rủi ro hoặc điều phải đánh đổi, và bước tiếp theo kèm thời điểm cập nhật.",
    phrases: [
      { en: "halt the rollout", vi: "tạm dừng đợt rollout" },
      { en: "roll back to the previous stable build", vi: "quay lại bản build ổn định trước" },
      { en: "crash rate", vi: "tỷ lệ crash" },
      { en: "I'll update you at …", vi: "Tôi sẽ cập nhật cho chị lúc …" },
    ],
    sampleEn:
      "I recommend we halt the rollout now and push a hotfix instead of rolling back. The crash rate went from 0.4% to 3.1% on Android 12, and I'm fairly sure it's a null pointer on the map screen. A rollback is faster, but we would lose the payment fix that shipped in 4.2. The risk is that review takes a few hours, so affected users keep crashing in the meantime. To limit this, I'll halt the rollout at the current percentage and update you at three o'clock with the build status.",
    sampleVi:
      "Tôi đề nghị tạm dừng rollout ngay và đẩy một bản vá nóng thay vì rollback. Tỷ lệ crash tăng từ 0,4% lên 3,1% trên Android 12, và tôi khá chắc đó là null pointer ở màn hình bản đồ. Rollback nhanh hơn, nhưng chúng ta sẽ mất bản sửa thanh toán đã có trong 4.2. Rủi ro là việc duyệt mất vài giờ, nên người dùng bị ảnh hưởng vẫn tiếp tục crash trong lúc đó. Để hạn chế, tôi sẽ tạm dừng rollout ở tỷ lệ hiện tại và cập nhật cho chị lúc ba giờ về tình trạng build.",
    keyPoints: [
      { id: "recommend-halt-and-hotfix", vi: "Đề xuất tạm dừng rollout và vá nóng thay vì rollback" },
      { id: "reason-crash-spike-payment-fix", vi: "Lý do: crash tăng 0,4% lên 3,1% trên Android 12; rollback sẽ mất bản sửa thanh toán" },
      { id: "risk-review-delay", vi: "Rủi ro: duyệt mất vài giờ, người dùng bị ảnh hưởng vẫn crash; giảm bằng dừng rollout" },
      { id: "next-step-update-at-three", vi: "Bước tiếp theo: dừng rollout, cập nhật lúc 3 giờ về build" },
    ],
    retryPromptVi:
      "Làm lại, lần này là web (Next.js) trên production, crash tương ứng là lỗi 500 ở trang giỏ hàng cho 15% người dùng, và rollback chỉ mất 5 phút. Bạn đề xuất rollback ngay, sửa sau, người nghe là CTO.",
  },
  {
    id: "l5-release-2-reissue-stable-testflight-build",
    level: 5,
    topic: "release",
    order: 2,
    titleVi: "Phát hành lại bản TestFlight ổn định hay chờ bản sửa lỗi đăng nhập",
    contextVi:
      "Bản TestFlight build 218 của app iOS có lỗi đăng nhập bằng Face ID (tỉ lệ thất bại ~20% trên iPhone 12 trở xuống). Build 215 trước đó ổn định. Khách hàng nội bộ (nhóm bán hàng) sẽ demo cho đối tác vào chiều mai. Bản sửa cần 1 ngày để làm xong và đợi xử lý build TestFlight khoảng 30–60 phút. Phát hành lại build 215 thì nhanh, nhưng sẽ thiếu bộ lọc khách hàng mà nhóm bán hàng đã yêu cầu. PM anh Bảo hỏi bạn nên chọn gì.",
    taskVi:
      "Trình bày bằng tiếng Anh cho anh Bảo: hai phương án, bạn đề xuất một, lý do, rủi ro hoặc đánh đổi, bước tiếp theo.",
    phrases: [
      { en: "re-release the stable build", vi: "phát hành lại bản build ổn định" },
      { en: "wait for the fix", vi: "chờ bản sửa" },
      { en: "customer filter", vi: "bộ lọc khách hàng" },
      { en: "processing time", vi: "thời gian xử lý" },
    ],
    sampleEn:
      "We have two options: re-release build 215 now, or wait for the fix to build 218. I'd recommend re-releasing build 215 for tomorrow's demo, because the Face ID failure affects about twenty percent of older iPhones, and a failed login during a partner demo would look bad. The trade-off is that the sales team loses the customer filter they asked for. I'll push build 215 within the hour. After that, I'll finish the fix tomorrow, and send you the new build once TestFlight finishes processing it.",
    sampleVi:
      "Chúng ta có hai lựa chọn: phát hành lại build 215 ngay, hoặc chờ bản sửa cho build 218. Tôi đề nghị phát hành lại build 215 cho buổi demo ngày mai, vì lỗi Face ID ảnh hưởng khoảng hai mươi phần trăm iPhone đời cũ, và đăng nhập thất bại trong buổi demo với đối tác sẽ rất xấu. Đánh đổi là nhóm bán hàng mất bộ lọc khách hàng mà họ đã yêu cầu. Tôi sẽ đẩy build 215 trong vòng một giờ. Sau đó, ngày mai tôi sẽ hoàn thành bản sửa và gửi anh build mới khi TestFlight xử lý xong.",
    keyPoints: [
      { id: "recommend-reissue-215", vi: "Đề xuất phát hành lại build 215 cho buổi demo" },
      { id: "reason-face-id-20-percent", vi: "Lý do: lỗi Face ID ~20% iPhone cũ, đăng nhập lỗi khi demo đối tác sẽ rất xấu" },
      { id: "tradeoff-lose-customer-filter", vi: "Đánh đổi: nhóm bán hàng mất bộ lọc khách hàng" },
      { id: "next-step-push-215-fix-tomorrow", vi: "Bước tiếp theo: đẩy build 215 trong 1 giờ, hoàn thành bản sửa ngày mai, gửi build mới" },
    ],
    retryPromptVi:
      "Làm lại, lần này demo là sau 3 ngày (đủ thời gian), nên bạn đề xuất CHỜ bản sửa và giữ build 218. Nêu rủi ro nếu bản sửa không kịp, và kế hoạch dự phòng là phát hành lại build 215 vào sáng ngày demo.",
  },
  {
    id: "l5-release-3-gradual-rollout-with-feature-flag",
    level: 5,
    topic: "release",
    order: 3,
    titleVi: "Bật tính năng mới bằng feature flag theo từng bước thay vì bật cho toàn bộ",
    contextVi:
      "Nhóm sắp phát hành bộ lọc tìm kiếm mới (Elasticsearch) cho trang web, thay đổi cách xếp hạng kết quả. Tech lead hỏi bạn muốn bật cho 100% người dùng vào thứ Hai, hay bật dần bằng feature flag (5% rồi 25% rồi 100%) trong 5 ngày. Bật dần cần theo dõi thêm chỉ số (tỷ lệ nhấp vào kết quả, lỗi, thời gian phản hồi) và hai lần deploy cấu hình. Nếu có vấn đề, tắt flag chỉ mất vài giây.",
    taskVi:
      "Nói bằng tiếng Anh với tech lead: so sánh, đề xuất, lý do, điều phải đánh đổi và bước tiếp theo, kèm tiêu chí để dừng.",
    phrases: [
      { en: "roll out gradually", vi: "triển khai dần" },
      { en: "turn off the flag", vi: "tắt flag" },
      { en: "click-through rate", vi: "tỷ lệ nhấp" },
      { en: "a stop condition", vi: "điều kiện dừng" },
    ],
    sampleEn:
      "I'd recommend a gradual rollout behind a feature flag: five percent on Monday, then twenty-five, then everyone by Friday. This is safer, because the new ranking changes what every user sees, and we can turn off the flag within seconds if something goes wrong. The trade-off is that the full release takes five days instead of one, and we need to watch more metrics. I'll define a stop condition: if the error rate doubles or the click-through rate drops by more than ten percent, we turn the flag off. I'll set up the dashboard today.",
    sampleVi:
      "Tôi đề nghị triển khai dần sau một feature flag: năm phần trăm vào thứ Hai, rồi hai mươi lăm, rồi tất cả vào thứ Sáu. Cách này an toàn hơn, vì cách xếp hạng mới thay đổi những gì mọi người dùng nhìn thấy, và chúng ta có thể tắt flag trong vài giây nếu có sự cố. Đánh đổi là đợt phát hành đầy đủ mất năm ngày thay vì một, và chúng ta cần theo dõi nhiều chỉ số hơn. Tôi sẽ đặt điều kiện dừng: nếu tỷ lệ lỗi tăng gấp đôi hoặc tỷ lệ nhấp giảm quá mười phần trăm thì tắt flag. Hôm nay tôi sẽ dựng dashboard.",
    keyPoints: [
      { id: "recommend-gradual-flag-rollout", vi: "Đề xuất triển khai dần bằng feature flag (5% rồi 25% rồi 100%)" },
      { id: "reason-ranking-affects-everyone", vi: "Lý do: xếp hạng mới ảnh hưởng mọi người dùng, tắt flag trong vài giây" },
      { id: "tradeoff-five-days-more-metrics", vi: "Đánh đổi: mất 5 ngày thay vì 1, phải theo dõi nhiều chỉ số hơn" },
      { id: "next-step-stop-condition-dashboard", vi: "Bước tiếp theo: đặt điều kiện dừng (lỗi gấp đôi, tỷ lệ nhấp giảm >10%), dựng dashboard hôm nay" },
    ],
    retryPromptVi:
      "Làm lại, lần này là app Android dùng Play Console staged rollout (không tắt được ngay như flag) với thay đổi liên quan đến thanh toán. Bạn đề xuất bắt đầu ở 1% và nêu rõ việc \"tắt\" khó hơn, nên cần kế hoạch halt rollout.",
  },
  {
    id: "l5-release-4-two-step-database-migration-release",
    level: 5,
    topic: "release",
    order: 4,
    titleVi: "Phát hành đổi tên cột database: một lần deploy hay chia hai bước tương thích",
    contextVi:
      "Backend (Java) cần đổi tên cột `cust_name` thành `customer_name` trong bảng orders có 25 triệu dòng. Cách đơn giản: một lần deploy đổi cả cột lẫn code, chấp nhận khoảng 2–3 phút lỗi trong lúc deploy khi các instance cũ và mới chạy lẫn lộn. Cách an toàn: hai đến ba bước (thêm cột mới và ghi cả hai cột, chuyển code đọc cột mới, rồi xóa cột cũ) nhưng mất khoảng một tuần. DevOps anh Hiếu hỏi bạn chọn cách nào cho đợt phát hành thứ Năm.",
    taskVi:
      "Tự trình bày bằng tiếng Anh với anh Hiếu: các phương án, đề xuất, lý do, rủi ro, và kế hoạch cụ thể các bước tiếp theo.",
    phrases: [
      { en: "zero-downtime", vi: "không gián đoạn dịch vụ" },
      { en: "write to both columns", vi: "ghi vào cả hai cột" },
      { en: "in two phases", vi: "theo hai giai đoạn" },
      { en: "drop the old column", vi: "xóa cột cũ" },
    ],
    sampleEn:
      "I'd recommend doing it in phases, to keep the release zero-downtime. First, we add the new column and write to both columns. Next, we switch the code to read from the new one, and later we drop the old column. A single deploy would be simpler, but old and new instances would run side by side for a few minutes, and orders could fail during that time. The trade-off is that the full change takes about a week and needs more reviews. I'll write the migration plan today and share it before Thursday's release.",
    sampleVi:
      "Tôi đề nghị làm theo giai đoạn, để đợt phát hành không gián đoạn dịch vụ. Đầu tiên, ta thêm cột mới và ghi vào cả hai cột. Tiếp theo, ta chuyển code sang đọc từ cột mới, và sau đó xóa cột cũ. Một lần deploy sẽ đơn giản hơn, nhưng các instance cũ và mới sẽ chạy song song vài phút, và đơn hàng có thể lỗi trong thời gian đó. Đánh đổi là toàn bộ thay đổi mất khoảng một tuần và cần review nhiều hơn. Hôm nay tôi sẽ viết kế hoạch migration và chia sẻ trước đợt phát hành thứ Năm.",
    keyPoints: [
      { id: "recommend-phased-migration", vi: "Đề xuất làm theo giai đoạn: thêm cột, ghi cả hai, chuyển đọc, xóa cột cũ" },
      { id: "reason-zero-downtime", vi: "Lý do: một lần deploy khiến instance cũ/mới chạy lẫn lộn vài phút, đơn hàng có thể lỗi" },
      { id: "tradeoff-week-more-reviews", vi: "Đánh đổi: mất khoảng một tuần và cần review nhiều hơn" },
      { id: "next-step-write-plan-before-thursday", vi: "Bước tiếp theo: viết kế hoạch migration hôm nay, chia sẻ trước thứ Năm" },
    ],
    retryPromptVi:
      "Làm lại, lần này bảng chỉ có 5.000 dòng (cấu hình nội bộ), traffic thấp, nên bạn đề xuất cách đơn giản (một lần deploy trong khung bảo trì ban đêm). Nêu rõ rủi ro nhỏ còn lại và cách rollback.",
  },
  {
    id: "l5-release-5-friday-release-or-wait-monday",
    level: 5,
    topic: "release",
    order: 5,
    titleVi: "Phát hành chiều thứ Sáu theo yêu cầu khách hàng nội bộ hay đợi sang thứ Hai",
    contextVi:
      "Bạn là tech lead. Bộ phận vận hành xin phát hành chiều thứ Sáu 4 giờ chiều bản sửa báo cáo doanh thu, vì họ cần nó cho cuộc họp thứ Hai sáng. Thay đổi nhỏ (khoảng 60 dòng), đã qua QA, nhưng đụng vào query chạy trên database production. Cuối tuần nhóm chỉ có 1 người trực on-call. Bạn có thể phát hành thứ Sáu, hoặc phát hành sáng thứ Hai lúc 8 giờ (họp lúc 10 giờ, khá sát).",
    taskVi:
      "Trả lời bằng tiếng Anh với đại diện bộ phận vận hành: đề xuất MỘT phương án (có thể là phương án thứ ba của riêng bạn), lý do, rủi ro và cách giảm, bước tiếp theo.",
    phrases: [
      { en: "I understand the urgency", vi: "Tôi hiểu việc này gấp" },
      { en: "the on-call engineer", vi: "kỹ sư trực on-call" },
      { en: "a safer window", vi: "khung giờ an toàn hơn" },
      { en: "confirm with you by …", vi: "xác nhận với bạn trước …" },
    ],
    sampleEn:
      "I understand the urgency, since you need the report for Monday's meeting. I'd like to release on Friday at two o'clock instead of four, so we have more time to watch the system. The change is small and passed QA, but it touches a production query, and only one person is on call over the weekend. To reduce the risk, I'll test the query on a copy of production data first, and keep a rollback script ready. If anything looks wrong by five, we revert and release on Monday at eight. I'll confirm with you by noon.",
    sampleVi:
      "Tôi hiểu việc này gấp, vì bạn cần báo cáo cho cuộc họp thứ Hai. Tôi muốn phát hành vào thứ Sáu lúc hai giờ thay vì bốn giờ, để chúng ta có thêm thời gian theo dõi hệ thống. Thay đổi nhỏ và đã qua QA, nhưng nó đụng vào một query ở production, và cuối tuần chỉ có một người trực on-call. Để giảm rủi ro, tôi sẽ test query trên bản sao dữ liệu production trước, và chuẩn bị sẵn script rollback. Nếu có gì bất thường trước năm giờ, chúng tôi hoàn tác và phát hành vào thứ Hai lúc tám giờ. Tôi sẽ xác nhận với bạn trước trưa.",
    keyPoints: [
      { id: "propose-friday-earlier-slot", vi: "Đề xuất phát hành thứ Sáu sớm hơn (2 giờ chiều) để có thời gian theo dõi" },
      { id: "reason-small-change-passed-qa", vi: "Lý do: thay đổi nhỏ, đã qua QA, và bộ phận vận hành cần cho cuộc họp thứ Hai" },
      { id: "risk-prod-query-one-oncall", vi: "Rủi ro: đụng query production, cuối tuần chỉ một người on-call; giảm bằng test trên bản sao và script rollback" },
      { id: "next-step-revert-monday-confirm-noon", vi: "Bước tiếp theo: nếu bất thường trước 5 giờ thì hoàn tác, phát hành thứ Hai 8 giờ; xác nhận trước trưa" },
    ],
    retryPromptVi:
      "Làm lại, lần này thay đổi lớn hơn (đổi luồng đăng nhập, 800 dòng) và người xin là CEO. Bạn lịch sự đề xuất đợi sang thứ Hai, nêu rõ rủi ro khi phát hành cuối tuần, và đề xuất một giải pháp tạm cho nhu cầu của họ.",
  },
  {
    id: "l5-release-6-skip-nightly-export-job",
    level: 5,
    topic: "release",
    order: 6,
    titleVi: "Job xuất dữ liệu ban đêm hỏng sau cập nhật thư viện: chạy tay hay bỏ qua một đêm",
    contextVi:
      "Bạn là data engineer. Bản cập nhật thư viện Pandas tối qua làm job Python xuất dữ liệu doanh thu hằng đêm thất bại lúc 2 giờ sáng: file CSV bị sai định dạng ngày. Báo cáo này được bộ phận tài chính (chị Trâm) dùng lúc 9 giờ sáng. Bạn có thể (A) chạy tay một bản sửa tạm sáng nay, (B) quay lại phiên bản thư viện cũ rồi chạy lại, hoặc (C) bỏ qua đêm nay và sửa kỹ. Hiện là 7 giờ 30 sáng.",
    taskVi:
      "Giải thích bằng tiếng Anh cho chị Trâm (không rành kỹ thuật): chọn một phương án, lý do, rủi ro, và khi nào chị nhận được báo cáo. Tự dùng lại cấu trúc đề xuất, lý do, đánh đổi, bước tiếp theo.",
    phrases: [
      { en: "pin the library version", vi: "cố định phiên bản thư viện" },
      { en: "rerun the job manually", vi: "chạy lại job bằng tay" },
      { en: "date format", vi: "định dạng ngày" },
    ],
    sampleEn:
      "I recommend rolling back to the previous library version and rerunning the job manually this morning. The new update changed the date format in the file, which is why last night's export failed. A quick patch could also work, but I'm less sure it's correct, and finance can't use wrong numbers. The trade-off is that we stay on an older library for a while. You'll get the report by 8:30, and I'll check the dates myself. After that, I'll pin the version and test the upgrade separately next week.",
    sampleVi:
      "Tôi đề nghị quay lại phiên bản thư viện cũ và chạy lại job bằng tay sáng nay. Bản cập nhật mới đã đổi định dạng ngày trong file, đó là lý do job xuất dữ liệu đêm qua thất bại. Một bản vá nhanh cũng có thể được, nhưng tôi ít chắc nó đúng hơn, mà bên tài chính không thể dùng số liệu sai. Đánh đổi là chúng ta ở lại phiên bản thư viện cũ một thời gian. Chị sẽ nhận báo cáo trước 8 giờ 30, và tôi sẽ tự kiểm tra các ngày. Sau đó tôi sẽ cố định phiên bản và test việc nâng cấp riêng vào tuần sau.",
    keyPoints: [
      { id: "recommend-rollback-library-rerun", vi: "Đề xuất quay về phiên bản thư viện cũ và chạy lại job bằng tay" },
      { id: "reason-date-format-changed", vi: "Lý do: bản cập nhật đổi định dạng ngày; bản vá nhanh kém chắc chắn, tài chính không thể dùng số sai" },
      { id: "tradeoff-older-library", vi: "Đánh đổi: tạm ở lại thư viện cũ" },
      { id: "next-step-report-830-pin-version", vi: "Bước tiếp theo: gửi báo cáo trước 8:30, tự kiểm tra ngày, cố định phiên bản và test nâng cấp riêng tuần sau" },
    ],
    retryPromptVi:
      "Làm lại, lần này job lỗi vì hết hạn API key của dịch vụ lưu trữ đám mây lúc 1 giờ sáng, báo cáo cần lúc 10 giờ, và bạn chọn phương án chạy tay sau khi xoay key mới. Người nghe là PM, và bạn cần nêu cách tránh lặp lại (cảnh báo trước khi key hết hạn).",
  },
];
