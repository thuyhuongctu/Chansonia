import type { RawSong } from "@/lib/catalog";

/**
 * «Trước ánh bình minh (Before the First Light)» — bài hát đón năm mới: nhớ những gương mặt thân quen và ngọn đèn
 * trôi trên sông, đếm ngược từ mười về một, rồi đón ánh sáng đầu tiên của năm mới.
 * Hát tiếng Việt, tiếng Anh, tiếng Pháp; mở đầu thì thầm tiếng Anh và tiếng Pháp. Lời do tác giả gửi ngày 29/12/2026.
 *
 * Bài nằm ngoài album «La lampe, le fleuve et les couleurs» nên KHÔNG khai trong RAW của catalog.ts; library.ts
 * tự biên dịch rồi xếp sau «La Maison de Madame Hương».
 *
 * MỐC THỜI GIAN: theo bản thu 6:38 tác giả gửi ngày 29/12/2026. Máy dò (nhận dạng giọng hát tự động, nghe bản thu theo
 * tiếng Việt và tiếng Anh từng khúc 20 giây, nghe lại riêng đầu khổ 2, đoạn tiếng Pháp và đoạn đếm ngược; mười số
 * đếm ngược đối chiếu thêm với đỉnh âm lượng, cách nhau khoảng 1,47 giây), rồi đối chiếu từng câu với lời đã biết;
 * chưa có người nghe đối chiếu. Mỗi phần khai cả `endMs` để nhạc dạo giữa (2:20–2:55) và đoạn dàn nhạc,
 * hợp xướng không lời sau đếm ngược (4:39–4:57; trong bản thu đoạn này không lặng) không bị chia cho câu hát. Câu nào đứng một mình một phần là để câu ấy sáng đúng lúc
 * (trong một phần, thời lượng chia theo độ dài câu). Lời chạy lệch ở đâu thì sửa `startMs` / `endMs` của đúng phần đó.
 *
 * Tệp nhạc phát từ jemappellehuong.com như các bài ngoài album khác.
 */
export const song: RawSong = {
  id: "truoc-anh-binh-minh",
  trackNo: 13,
  title: "Trước ánh bình minh",
  subtitle: "Đĩa đơn · Before the First Light · Bài hát đón năm mới",
  language: "Tiếng Việt · Tiếng Anh · Tiếng Pháp",
  meta: "Đĩa đơn · Tiếng Việt · Tiếng Anh · Tiếng Pháp · Cinematic",
  note: "Before the First Light · Đón năm mới",
  accent: "#7a3b52",
  // Ảnh bìa vẽ bằng mã ngày 29/12/2026 (bình minh trên sông, ngọn đèn trôi), chưa có ảnh bìa của tác giả.
  coverSrc: "art/truoc-anh-binh-minh-cover.webp",
  style:
    "Lời và nhạc: Đỗ Thùy Hương & Phan Anh Tú · Cinematic · piano, violin, cello, dàn dây, hợp xướng · giọng nữ, thì thầm tiếng Anh và tiếng Pháp · đếm ngược mười số",
  signature: "«Xin giữ lại những điều đẹp nhất, / Những yêu thương chưa nói thành lời.»",
  audioSrc: "https://jemappellehuong.com/assets/audio/truoc-anh-binh-minh.mp3",
  durationMs: 398688,
  sections: [
    {
      id: "intro-a",
      label: "Mở đầu",
      startMs: 18700,
      endMs: 28200,
      lines: [
        { text: "Somewhere beyond the silence...", role: "whisper" },
        { text: "A thousand memories remain...", role: "whisper" },
      ],
    },
    {
      id: "intro-b",
      label: "Mở đầu · tiếp",
      startMs: 30400,
      endMs: 39800,
      lines: [
        { text: "And somewhere in the darkness,", role: "whisper" },
        { text: "A light is waiting to shine again.", role: "whisper" },
      ],
    },
    {
      id: "intro-fr-a",
      label: "Thì thầm tiếng Pháp",
      startMs: 41800,
      endMs: 46200,
      lines: [
        { text: "Le temps s'en va...", role: "whisper" },
      ],
    },
    {
      id: "intro-fr-b",
      label: "Thì thầm tiếng Pháp · tiếp",
      startMs: 47700,
      endMs: 51200,
      lines: [
        { text: "Mais la lumière demeure...", role: "whisper" },
      ],
    },
    {
      id: "verse-1a",
      label: "Khổ 1",
      startMs: 56300,
      endMs: 77400,
      lines: [
        "Tôi nhớ những gương mặt thân quen,",
        "Những con đường ta đã đi qua.",
        "Có tiếng cười còn vang trong ký ức,",
        "Có những giấc mơ vẫn chưa thành.",
      ],
    },
    {
      id: "verse-1b",
      label: "Khổ 1 · tiếp",
      startMs: 79600,
      endMs: 101300,
      lines: [
        "Bên dòng sông, ngọn đèn trôi rất khẽ,",
        "Mang theo bao điều chưa kịp nói ra.",
        "Dẫu năm tháng cuốn đi nhiều dấu vết,",
        "Vẫn còn yêu thương ở lại trong ta.",
      ],
    },
    {
      id: "pre-chorus",
      label: "Tiền điệp khúc",
      startMs: 103200,
      endMs: 115000,
      lines: [
        "Ước gì thời gian chậm lại,",
        "Cho ta thêm một phút bên nhau.",
        "Một hơi thở, một lời chưa nói,",
        "Trước khi đêm hóa thành bình minh.",
      ],
    },
    {
      id: "chorus-1a",
      label: "Điệp khúc 1",
      startMs: 115300,
      endMs: 121400,
      lines: [
        { text: "Trước khi ánh bình minh chạm tới,", role: "title" },
        "Trước khi năm cũ khuất xa rồi,",
      ],
    },
    {
      id: "chorus-1a2",
      label: "Điệp khúc 1 · tiếp",
      startMs: 121500,
      endMs: 127000,
      lines: [
        "Xin giữ lại những điều đẹp nhất,",
        "Những yêu thương chưa nói thành lời.",
      ],
    },
    {
      id: "chorus-1b",
      label: "Điệp khúc 1 · tiếp",
      startMs: 127300,
      endMs: 139900,
      lines: [
        "Vì sau mỗi lần khép lại,",
        "Vẫn có một ánh sáng đợi chờ.",
        "Dẫu ngày mai là miền xa lạ,",
        "Ta vẫn còn lý do để mơ.",
      ],
    },
    {
      id: "verse-2a",
      label: "Khổ 2",
      startMs: 175100,
      endMs: 186400,
      lines: [
        "Từ nơi phù sa ôm dòng sông nhỏ,",
        "Ta đi qua bao bến bờ xa.",
        "Mang theo tiếng quê nhà trong ký ức,",
        "Tìm những chân trời chưa gọi tên.",
      ],
    },
    {
      id: "verse-2b",
      label: "Khổ 2 · tiếp",
      startMs: 186700,
      endMs: 198300,
      lines: [
        "Tháng năm đổi thay bao miền đất mới,",
        "Đường đời đưa ta đến muôn phương.",
        "We carry the light wherever we go,",
        "Một niềm tin vẫn mãi trong lòng.",
      ],
    },
    {
      id: "bridge-a",
      label: "Chuyển khúc",
      startMs: 198600,
      endMs: 208600,
      lines: [
        "Gửi người đã đến...",
        "Gửi người đã xa...",
        "Gửi những yêu thương chưa kịp nói...",
      ],
    },
    {
      id: "bridge-b",
      label: "Chuyển khúc · tiếp",
      startMs: 209900,
      endMs: 221300,
      lines: [
        "Mong mỗi mái nhà bình yên trong đêm,",
        "Mong mỗi trái tim tìm được lối về.",
        "Dẫu mai này đi về muôn hướng,",
        "Xin giữ trong lòng một chút dịu êm.",
      ],
    },
    {
      id: "french",
      label: "Lời hát tiếng Pháp",
      startMs: 223300,
      endMs: 235000,
      lines: [
        "Que la paix soit dans vos maisons,",
        "Que l'amour guide vos horizons.",
        "Même si les chemins sont loin,",
        "La lumière reste entre nos mains.",
      ],
    },
    {
      id: "last-a",
      label: "Khoảnh khắc cuối",
      startMs: 240700,
      endMs: 244800,
      lines: [
        "And now...",
      ],
    },
    {
      id: "last-b",
      label: "Khoảnh khắc cuối · tiếp",
      startMs: 245000,
      endMs: 249700,
      lines: [
        "The world is holding its breath...",
      ],
    },
    {
      id: "last-c",
      label: "Khoảnh khắc cuối · tiếp",
      startMs: 249800,
      endMs: 255400,
      lines: [
        "Không còn những ngày hôm qua...",
        "Không còn điều gì phải vội...",
      ],
    },
    {
      id: "last-d",
      label: "Khoảnh khắc cuối · tiếp",
      startMs: 255600,
      endMs: 260600,
      lines: [
        "Just one heartbeat...",
        "Between two worlds...",
      ],
    },
    {
      id: "countdown",
      label: "Đếm ngược",
      startMs: 264200,
      endMs: 278900,
      lines: [
        "Mười...",
        "Chín...",
        "Tám...",
        "Bảy...",
        "Sáu...",
        "Năm...",
        "Bốn...",
        "Ba...",
        "Hai...",
        "Một...",
      ],
    },
    {
      id: "restart-fr",
      label: "Thì thầm tiếng Pháp",
      startMs: 297300,
      endMs: 301300,
      lines: [
        { text: "Et maintenant...", role: "whisper" },
        { text: "Tout recommence...", role: "whisper" },
      ],
    },
    {
      id: "first-light",
      label: "Ánh sáng đầu tiên",
      startMs: 301700,
      endMs: 303400,
      lines: [
        "Look...",
      ],
    },
    {
      id: "first-light-2",
      label: "Ánh sáng đầu tiên · tiếp",
      startMs: 303600,
      endMs: 305400,
      lines: [
        "The light is coming...",
      ],
    },
    {
      id: "final-chorus-a",
      label: "Điệp khúc cuối",
      startMs: 305500,
      endMs: 311800,
      lines: [
        { text: "Rồi ánh bình minh sẽ chạm tới,", role: "title" },
        "Đánh thức những ước mơ ngủ quên.",
      ],
    },
    {
      id: "final-chorus-a2",
      label: "Điệp khúc cuối · tiếp",
      startMs: 312100,
      endMs: 317300,
      lines: [
        "Thế gian vẫn đẹp như ngày đầu,",
        "Vẫn còn bao điều ta chưa biết.",
      ],
    },
    {
      id: "final-chorus-b",
      label: "Điệp khúc cuối · tiếp",
      startMs: 317400,
      endMs: 329800,
      lines: [
        "Hãy để ngày mai dẫn lối,",
        "Hãy để trái tim được bắt đầu.",
        "Dẫu cuộc đời đưa ta về đâu,",
        "Ánh sáng vẫn luôn còn phía trước.",
      ],
    },
    {
      id: "english-hook",
      label: "Hook tiếng Anh",
      startMs: 329900,
      endMs: 340700,
      lines: [
        "A new dawn, a new beginning,",
        "A thousand lights are shining tonight.",
        "No matter where the road may lead us,",
        "We'll always find our way to the light.",
      ],
    },
    {
      id: "final-refrain",
      label: "Điệp khúc kết",
      startMs: 340800,
      endMs: 352300,
      lines: [
        "Một bình minh mới...",
        "Một niềm tin mới...",
        "A new beginning...",
        "A brighter light...",
      ],
    },
    {
      id: "climax",
      label: "Cao trào",
      startMs: 352500,
      endMs: 359600,
      lines: [
        "Ta còn nơi đây...",
        "Ta còn bên nhau...",
        "Một hành trình mới...",
        "Một năm nhiệm màu...",
      ],
    },
    {
      id: "sustained",
      label: "Nốt ngân cuối",
      startMs: 368100,
      endMs: 372600,
      lines: [
        "Let there be light...",
      ],
    },
    {
      id: "outro-fr",
      label: "Kết",
      startMs: 373900,
      endMs: 378700,
      lines: [
        { text: "Le temps s'en va...", role: "whisper" },
        { text: "Mais la lumière demeure...", role: "whisper" },
      ],
    },
    {
      id: "outro-en",
      label: "Kết · tiếp",
      startMs: 379000,
      endMs: 387000,
      lines: [
        "The night is gone...",
        "But the light remains...",
      ],
    },
    {
      id: "outro-vi",
      label: "Kết · tiếp",
      startMs: 388200,
      endMs: 391400,
      lines: [
        "Hẹn gặp lại...",
      ],
    },
    {
      id: "outro-vi-2",
      label: "Kết · tiếp",
      startMs: 391600,
      endMs: 395200,
      lines: [
        "Khi bình minh thức giấc...",
      ],
    },
  ],
};
