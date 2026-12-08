# Tiếng Anh cho Dev

Web app giúp lập trình viên Việt Nam luyện nói tiếng Anh trong các tình huống công việc: daily stand-up, sửa bug, hỏi QA, review pull request, tích hợp API, trao đổi deadline, xử lý build lỗi và đề xuất phương án release.

- 150 bài chia 5 cấp; mỗi cấp có 5 nhóm chủ đề, mỗi nhóm đúng 6 bài (bài 6 là bài tổng hợp có tình huống mới). Nội dung nằm sẵn trong mã nguồn (`src/data/lessons/level-1.ts` … `level-5.ts`).
- 5 nhóm chủ đề: daily stand-up và quản lý tiến độ; báo lỗi, tái hiện lỗi và phối hợp với QA; pull request, code review và phản hồi đồng nghiệp; tích hợp API và trao đổi giải pháp kỹ thuật; build, phát hành và xử lý sự cố sau phát hành. Tình huống trải trên web, backend và mobile (TestFlight, Play Console, quyền microphone, lỗi đăng nhập Android, thay đổi API…).
- Độ khó theo cấp: 1 đọc một câu ngắn · 2 thay thông tin vào mẫu câu · 3 nói 2–4 câu theo gợi ý · 4 xử lý tình huống · 5 trình bày quyết định và đánh đổi.
- Phiên âm IPA giọng Mỹ dưới mỗi cụm từ gợi ý, câu mẫu và ví dụ trong góp ý. Phiên âm sinh tự động từ từ điển CMU (ghép từng từ, chưa tính nối âm), tính phía server nên không làm nặng trình duyệt.
- Giọng đọc mẫu tiếng Anh Mỹ (nút Nghe cạnh mỗi cụm từ và câu mẫu, có chế độ đọc chậm, chọn được giọng). Dùng giọng có sẵn của trình duyệt (Web Speech API): miễn phí, không cần khóa API. Chất lượng phụ thuộc thiết bị; app tự ưu tiên giọng en-US tự nhiên và loại giọng hài trên macOS/iOS.
- Luyện nghe cho cả 150 bài, tự chấm ngay trên máy: "Nghe và gõ lại" (chép chính tả từng câu, so khớp từng từ) và "Nghe hiểu ý" (chọn các ý người nói đã nhắc, lẫn ý nhiễu lấy từ bài khác). Điểm tốt nhất được lưu trong trình duyệt.
- Ghi âm tối đa 60 giây, nghe lại, chép lời (tùy chọn), nhận góp ý từ AI (tùy chọn).
- Tiến độ lưu trong `localStorage` của trình duyệt. Không cần đăng nhập hay cơ sở dữ liệu.
- **Dùng được ngay khi chưa có API key** (xem bên dưới).

## Chạy thử

Yêu cầu: Node.js 20.9 trở lên.

```bash
npm install
cp .env.example .env.local   # tùy chọn; bỏ qua nếu chỉ muốn học không cần AI
npm run dev                  # http://localhost:3000
```

Bản production:

```bash
npm run build
npm start
```

Kiểm tra chất lượng: `npm run lint`, `npx tsc --noEmit`, `npm run build`.

Kiểm tra nội dung 150 bài (số bài, thứ tự nhóm, ID, độ dài câu mẫu theo cấp, trùng lặp, trường bắt buộc):

```bash
node --experimental-strip-types scripts/validate-content.mts all
```

Ghi âm bằng micro cần trang chạy trên `localhost` hoặc HTTPS.

## Khi chưa có API key

Không cần cấu hình gì. Trang hiển thị rõ trạng thái “Chưa bật góp ý bằng AI” và **không tạo phản hồi AI giả**. Bạn vẫn có thể:

- xem đủ 150 bài, mở lại bất kỳ bài nào;
- xem cụm từ gợi ý, câu mẫu, bản dịch và các ý cần truyền đạt;
- ghi âm, nghe lại, ghi lại (âm thanh chỉ ở trên máy bạn);
- nhập câu trả lời bằng tay, tự đối chiếu với câu mẫu;
- đánh dấu hoàn thành; tiến độ được giữ khi tải lại trang.

Hai nút “Chép lời bản ghi” và “Nhận góp ý” bị khóa kèm giải thích cho tới khi bạn cấu hình khóa tương ứng.

## Cấu hình AI

Đặt trong `.env.local` (không commit). Khóa chỉ được đọc phía server.

| Biến | Dùng cho | Mặc định |
|---|---|---|
| `ANTHROPIC_API_KEY` | Góp ý nội dung (Claude) | — (tắt góp ý) |
| `ANTHROPIC_MODEL` | Model góp ý | `claude-opus-5-5` |
| `OPENAI_API_KEY` | Chép lời giọng nói | — (tắt chép lời) |
| `OPENAI_TRANSCRIPTION_MODEL` | Model chép lời | `gpt-transcribe` |

Vì sao hai nhà cung cấp: API của Anthropic chưa có chức năng chuyển giọng nói thành văn bản, nên chép lời dùng API `POST /v1/audio/transcriptions` của OpenAI. Hai tính năng độc lập: có thể bật chỉ góp ý (nhập tay) hoặc chỉ chép lời.

Theo tài liệu OpenAI tại thời điểm viết: các model cũ (`whisper-1`, `gpt-4o-transcribe`, `gpt-4o-mini-transcribe`) được báo ngừng ngày 26/02/2027, model khuyến nghị là `gpt-transcribe`; định dạng nhận `flac, mp3, mp4, mpeg, mpga, m4a, ogg, wav, webm`; tối đa 25 MB.

## API

- `POST /api/transcriptions` — `multipart/form-data`, trường `audio`. Trả `{ transcript }`. Kiểm tra loại tệp (MIME do trình duyệt tạo ra được giữ nguyên, ví dụ `audio/webm;codecs=opus` hoặc `audio/mp4` trên Safari) và dung lượng (tối đa 20 MB, kiểm tra phía server). Âm thanh chỉ nằm trong bộ nhớ, chuyển tiếp ngay và không lưu.
- `POST /api/feedback` — JSON `{ exerciseId, answer }` (3–1200 ký tự). Server tự đọc đề và các ý cần truyền đạt từ bộ bài theo `exerciseId`. Trả `{ summaryVi, improvedAnswerEn, tips, coveredPoints, retryPromptVi }`; `tips` tối đa 2 mục, mỗi mục có ví dụ tiếng Anh và giải thích tiếng Việt. Chỉ góp ý nội dung, từ vựng, ngữ pháp, độ tự nhiên; không có điểm phát âm.
- `GET /api/status` — cho giao diện biết tính năng nào đã được cấu hình (không lộ khóa).

Quyền riêng tư: không ghi audio, câu trả lời hay khóa API vào log; chỉ log loại lỗi và mã trạng thái.

### Giới hạn tần suất

Mỗi IP: 20 lượt góp ý và 15 lượt chép lời mỗi 10 phút (`src/lib/rate-limit.ts`). **Bộ đếm nằm trong bộ nhớ của tiến trình Node, không dùng chung giữa nhiều server instance và mất khi server khởi động lại.** Chỉ phù hợp cho dev/MVP một instance. Khi triển khai nhiều instance, hãy thay bằng kho dùng chung như Redis. Phía giao diện cũng chặn gửi trùng khi một yêu cầu đang chạy.

## Cấu trúc

```
src/data/        types, exercises.ts (gộp bài, nhóm, cấp) và lessons/level-1..5.ts (mỗi cấp 30 bài)
scripts/         validate-content.mts (kiểm tra bộ nội dung)
src/app/         trang (/, /level/[level], /lesson/[id]) và Route Handlers (/api/*)
src/components/  Overview, LessonList, PracticeView, LevelNav
src/lib/         progress (localStorage), use-recorder (MediaRecorder), rate-limit, cấu hình API
```

Thêm hoặc sửa bài: xem hướng dẫn chi tiết trong [docs/ADDING-LESSONS.md](docs/ADDING-LESSONS.md). Tóm tắt: chỉnh file cấp tương ứng trong `src/data/lessons/`, rồi chạy bộ kiểm tra nội dung ở trên. Giữ nguyên `id` của các bài đã phát hành vì tiến độ lưu theo `id`.

## Tình trạng kiểm thử

Nội dung 150 bài đã qua bộ kiểm tra tự động (đúng 5 cấp × 5 nhóm × 6 bài, ID/tiêu đề/câu mẫu không trùng, độ dài câu mẫu đúng theo cấp). Nội dung do mô hình AI soạn và mới được rà soát mẫu bằng mắt, chưa có người bản ngữ duyệt từng bài; nên đọc lại trước khi dùng cho người học thật.

Đã kiểm tra tự động bằng trình duyệt thật (Chromium, mobile 390px và desktop 1280px): mở bài → ghi âm bằng micro giả → xem gợi ý/câu mẫu → nhập tay → đánh dấu hoàn thành → tải lại thấy tiến độ cũ; tình huống từ chối quyền micro và trình duyệt không có MediaRecorder; chặn bấm đúp; giữ câu trả lời khi lỗi AI/lỗi mạng; kiểm tra đầu vào, giới hạn dung lượng, loại tệp, rate limit và ánh xạ lỗi nhà cung cấp của hai API.

**Chưa kiểm tra với API thật**: không có khóa hợp lệ trong môi trường phát triển nên chưa gọi thành công Anthropic/OpenAI. Phần giao diện hiển thị kết quả góp ý và chép lời được kiểm tra bằng phản hồi giả lập ở trình duyệt; phía server chỉ xác minh được đường lỗi (khóa sai → 401 được ánh xạ thành thông báo rõ ràng). Cần chạy thử một lần với khóa thật để xác nhận: định dạng structured output của Claude, model `gpt-transcribe` nhận tệp `webm/opus` và `mp4` của Safari, và chất lượng góp ý.

## Giấy phép

[MIT](LICENSE)
