# Thêm và sửa bài học

Toàn bộ nội dung học nằm trong mã nguồn, không cần cơ sở dữ liệu. Tài liệu này mô tả cách thêm hoặc sửa bài mà không làm hỏng ứng dụng, tiến độ người học hay bộ kiểm tra.

## Nội dung nằm ở đâu

| Việc | File |
|---|---|
| Nội dung từng cấp (30 bài mỗi file) | `src/data/lessons/level-1.ts` … `level-5.ts` (export `LEVEL_N_EXERCISES`) |
| Kiểu dữ liệu `Exercise` | `src/data/types.ts` |
| Tên 5 cấp (`LEVELS`) và tên hiển thị 5 nhóm (`TOPICS`) | `src/data/exercises.ts` |
| Bộ kiểm tra nội dung | `scripts/validate-content.mts` |

## Cấu trúc cố định: 5 cấp × 5 nhóm × 6 bài

Mỗi file cấp có đúng 30 bài, xếp **đúng thứ tự mảng** theo 5 nhóm, mỗi nhóm 6 bài (`order` từ 1 đến 6):

| Vị trí trong mảng | `topic` | Nhóm chủ đề |
|---|---|---|
| 1–6 | `standup` | Daily stand-up và quản lý tiến độ |
| 7–12 | `qa` | Báo lỗi, tái hiện lỗi và phối hợp với QA |
| 13–18 | `review` | Pull request, code review và phản hồi đồng nghiệp |
| 19–24 | `api` | Tích hợp API và trao đổi giải pháp kỹ thuật |
| 25–30 | `release` | Build, phát hành và xử lý sự cố sau phát hành |

Trong mỗi nhóm, sắp xếp từ nhiệm vụ ngắn, nhiều gợi ý (bài 1) đến bài vận dụng độc lập (bài 5). **Bài 6 là bài tổng hợp có tình huống mới** (sản phẩm, nền tảng hoặc vai trò khác năm bài trước).

## Quy tắc quan trọng

- **Không đổi `id` của bài đã phát hành.** Tiến độ người học lưu trong `localStorage` theo `id` và URL là `/lesson/<id>`. Đổi `id` làm mất dấu "đã hoàn thành" của bài đó.
- **Dạng `id`:** `l{cấp}-{nhóm}-{order}-{slug}`, slug là kebab-case ASCII, ví dụ `l3-release-2-release-notes-v3-2`.
- **Sửa nội dung bài có sẵn** (câu mẫu, bối cảnh, gợi ý) thì cứ sửa trực tiếp, giữ nguyên `id`.
- **Thêm bài làm vượt 6 bài/nhóm hoặc 30 bài/cấp** là thay đổi cấu trúc: phải sửa cả validator và các con số "150", "/30", "/6" trong giao diện (`overview.tsx`, `lesson-list.tsx`, `practice-view.tsx`) và README. Muốn đổi cấu trúc, hãy làm có chủ đích và cập nhật tất cả nơi trên.
- Thay một bài bằng bài khác (giữ nguyên vị trí) là cách an toàn nhất để "thêm" nội dung mới.

## Mẫu một bài

```ts
{
  id: "l4-qa-3-example-slug",
  level: 4,
  topic: "qa",
  order: 3,
  titleVi: "Tiêu đề tiếng Việt, mô tả nhiệm vụ giao tiếp",
  contextVi: "Bối cảnh cụ thể: ai, ở đâu, chuyện gì, có số liệu nếu cần.",
  taskVi: "Yêu cầu người học trả lời bằng tiếng Anh, nói rõ phải làm gì.",
  phrases: [
    { en: "I'm still looking into it.", vi: "Tôi vẫn đang tìm hiểu." },
    { en: "I'll update you at …", vi: "Tôi sẽ cập nhật cho bạn lúc …" },
  ],
  sampleEn: "The pipeline is failing and I'm still looking into it. I'll update you at 2 p.m.",
  sampleVi: "Pipeline đang lỗi và tôi vẫn đang tìm hiểu. Tôi sẽ cập nhật cho bạn lúc 2 giờ chiều.",
  keyPoints: [
    { id: "status", vi: "Báo tình trạng: pipeline đang lỗi" },
    { id: "update-time", vi: "Hẹn cập nhật lúc 2 giờ chiều" },
  ],
  retryPromptVi: "Luyện lại, lần này build iOS lỗi ký chứng chỉ và người hỏi là PM cần demo lúc 10 giờ sáng mai.",
},
```

## Yêu cầu cho từng trường

- `titleVi`, `contextVi`, `taskVi`, `sampleVi`, `retryPromptVi`, `phrases[].vi`, `keyPoints[].vi`: tiếng Việt **đầy đủ dấu**, xưng "bạn".
- `sampleEn` và `phrases[].en`: tiếng Anh, **không chứa ký tự tiếng Việt**. Câu mẫu chỉ là một cách diễn đạt tham khảo; AI chấp nhận cách nói khác nếu truyền đạt đủ ý.
- `phrases`: 2–5 cụm hữu ích. `keyPoints`: 1–6 ý, `id` kebab-case và duy nhất trong bài. Các ý này là thứ AI dùng để kiểm tra câu trả lời theo nội dung, nên phải khớp với những gì đề yêu cầu và câu mẫu truyền đạt.
- `retryPromptVi`: một yêu cầu luyện lại **có biến thể cụ thể** (đổi thiết bị, nguyên nhân lỗi, deadline, người nhận, kênh liên lạc…) kèm dữ kiện mới để làm ngay.
- `contextVi` ở cấp 3–5 phải đủ dữ kiện để người học nói được, vì họ không có thông tin nào khác ngoài đề bài.

## Độ dài và hình thức theo cấp

| Cấp | Hình thức | `sampleEn` (số câu / số từ) | Ghi chú |
|---|---|---|---|
| 1 | Đọc một câu ngắn | 1–2 câu / 3–16 từ | `keyPoints` mô tả ý của câu |
| 2 | Thay thông tin vào mẫu câu | 1–3 câu / 8–40 từ | `phrases[0].en` phải là khung câu chứa `…`; `taskVi` phải nêu khung có `…` |
| 3 | Nói 2–4 câu theo gợi ý | 2–4 câu / 20–75 từ | Đề liệt kê các ý cần nói |
| 4 | Xử lý tình huống | 3–6 câu / 35–110 từ | Hỏi thêm thông tin, báo tình trạng khi chưa biết nguyên nhân, hẹn thời điểm cập nhật |
| 5 | Quyết định và đánh đổi | 4–8 câu / 55–150 từ | `keyPoints` gồm: đề xuất, lý do, đánh đổi hoặc rủi ro, bước tiếp theo |

## Giọng đọc và bài luyện nghe

Giọng đọc mẫu và hai bài luyện nghe ("Nghe và gõ lại", "Nghe hiểu ý") được **sinh tự động** cho mọi bài, không cần thêm dữ liệu:
- "Nghe và gõ lại" tách `sampleEn` thành từng câu để chép chính tả. Câu mẫu quá dài hoặc có nhiều chữ viết tắt sẽ khó chép hơn.
- "Nghe hiểu ý" dùng `keyPoints` làm các ý **đúng**, cộng thêm ý của bài khác (cùng cấp, khác nhóm chủ đề) làm ý nhiễu. Vì vậy hãy viết `keyPoints` cụ thể và chỉ gồm những gì câu mẫu thật sự nói; ý quá chung chung ("Cảm ơn", "Hỏi thêm thông tin") dễ trùng nghĩa với ý nhiễu và làm đáp án mơ hồ.

## Phiên âm IPA

Dòng phiên âm Mỹ dưới mỗi câu tiếng Anh được **sinh tự động** từ `sampleEn` và `phrases[].en`, không cần viết tay (`src/lib/ipa.ts`, từ điển CMU). Số, phần trăm, phiên bản, chữ viết tắt (QA, SDK), tên biến (`userId`) được xử lý sẵn. Nếu bài mới có từ chuyên ngành mà từ điển không có, validator báo `chưa phiên âm được: <từ>`; thêm từ đó vào `OVERRIDES` (kèm phiên âm IPA) hoặc, nếu là tên người Việt, vào `KEEP_AS_IS` trong `src/lib/ipa.ts`.

## Kiểm tra trước khi commit

```bash
node --experimental-strip-types scripts/validate-content.mts all   # kiểm tra nội dung
npm run lint
npx tsc --noEmit
npm run build
```

Có thể kiểm tra riêng một cấp: `node --experimental-strip-types scripts/validate-content.mts src/data/lessons/level-3.ts`. Validator kiểm tra: đúng 30 bài mỗi cấp, mọi từ tiếng Anh phiên âm được, đúng thứ tự nhóm và `order`, dạng `id`, `id`/`titleVi`/`sampleEn` không trùng, độ dài câu mẫu theo cấp, tiếng Việt có dấu, câu mẫu không lẫn tiếng Việt, số cụm từ và ý. Node in thêm cảnh báo "Reparsing as ES module"; đó là cảnh báo vô hại.

Validator không đánh giá chất lượng ngôn ngữ. Hãy đọc lại câu mẫu cho tự nhiên, kiểm tra `keyPoints` khớp câu mẫu, và nên nhờ người có tiếng Anh tốt duyệt nội dung mới.
