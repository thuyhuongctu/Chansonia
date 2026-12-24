import type { RawSong } from "@/lib/catalog";

/**
 * «La Maison de Madame Hương (From the Mekong to the Stars)» — bài chủ đề «Hương Station» của jemappellehuong.com:
 * từ phù sa sông Mê Kông bay lên các vì sao, rồi vẫn nhớ đường về nhà. Hát tiếng Anh, tiếng Việt, mở đầu thì thầm
 * tiếng Anh, khổ rap nói tiếng Anh, kết thì thầm tiếng Pháp. Lời do tác giả gửi ngày 22/12/2026.
 *
 * Bài nằm ngoài album «La lampe, le fleuve et les couleurs» nên KHÔNG khai trong RAW của catalog.ts; library.ts
 * tự biên dịch rồi xếp sau «Harbor Light».
 *
 * MỐC THỜI GIAN: theo bản thu 6:28 tác giả gửi tối 22/12/2026 (thay bản 5:25 gửi trước đó). Máy dò (faster-whisper
 * «small» nghe bản thu theo tiếng Anh, tiếng Việt và tiếng Pháp từng khúc 8–20 giây, rồi đối chiếu từng câu với lời đã
 * biết), chưa có người nghe đối chiếu. Mỗi phần khai cả `endMs` để khoảng nhạc dạo (0:41–0:52) và đoạn nhạc giữa
 * (2:07–2:40) không bị chia cho câu hát. Lời chạy lệch ở đâu thì sửa `startMs` / `endMs` của đúng phần đó.
 *
 * Tệp nhạc phát từ jemappellehuong.com như các bài ngoài album khác.
 */
export const song: RawSong = {
  id: "huong-station",
  trackNo: 12,
  title: "La Maison de Madame Hương",
  subtitle: "Đĩa đơn · Bài hát chủ đề",
  language: "Tiếng Anh · Tiếng Việt · Tiếng Pháp",
  meta: "Đĩa đơn · Tiếng Anh · Tiếng Việt · Tiếng Pháp · Cinematic",
  note: "Hương Station · Từ sông Mê Kông tới những vì sao",
  accent: "#2b3a67",
  // Ảnh bìa = ảnh bìa MV lời bài hát trên YouTube (yBs_iV63jxA), tác giả gửi 24/12/2026.
  coverSrc: "art/la-maison-de-madame-huong-cover.webp",
  style:
    "Cinematic · piano, cello, dàn dây, hợp xướng · giọng nữ, thì thầm tiếng Anh và tiếng Pháp · khổ rap nói tiếng Anh",
  signature: "«Welcome to Hương Station, / Where every dream finds its way.»",
  audioSrc: "https://jemappellehuong.com/assets/audio/huong-station-la-maison-de-madame-huong-v3.mp3",
  durationMs: 387648,
  sections: [
    {
      id: "intro-a",
      label: "Mở đầu",
      startMs: 6000,
      endMs: 12500,
      lines: [
        { text: "Somewhere beyond the river,", role: "whisper" },
        { text: "Beyond the edge of time,", role: "whisper" },
      ],
    },
    {
      id: "intro-b",
      label: "Mở đầu · tiếp",
      startMs: 12500,
      endMs: 19500,
      lines: [
        { text: "Where dreams become dimensions,", role: "whisper" },
        { text: "And distant stars align.", role: "whisper" },
      ],
    },
    {
      id: "intro-c",
      label: "Mở đầu · tiếp",
      startMs: 21800,
      endMs: 29200,
      lines: [
        { text: "There is a place between the earth and sky,", role: "whisper" },
        { text: "Where imagination learns to fly.", role: "whisper" },
      ],
    },
    {
      id: "intro-d",
      label: "Mở đầu · tiếp",
      startMs: 31700,
      endMs: 41200,
      lines: [
        { text: "A place to begin.", role: "whisper" },
        { text: "A place to become.", role: "whisper" },
        { text: "A place to return.", role: "whisper" },
      ],
    },
    {
      id: "verse1-a",
      label: "Khổ 1",
      startMs: 52000,
      endMs: 75400,
      lines: [
        "Bên dòng sông quê yên bình,",
        "Phù sa bồi đắp bao mùa.",
        "Ước mơ theo dòng nước trôi,",
        "Bay qua những miền trời xa.",
      ],
    },
    {
      id: "verse1-b",
      label: "Khổ 1 · tiếp",
      startMs: 76000,
      endMs: 87600,
      lines: ["Từ nơi thân thương hôm nào,", "Ta đi qua bao chân trời.", "Dẫu mai đi xa muôn hướng,", "Tim vẫn nhớ dòng sông quê."],
    },
    {
      id: "pre1",
      label: "Tiền điệp khúc",
      startMs: 87600,
      endMs: 98200,
      lines: ["Từ quê hương bước ra,", "Đến những chân trời xa.", "Dẫu đi qua muôn nơi,", "Vẫn nhớ nơi ta về."],
    },
    {
      id: "chorus1-a",
      label: "Điệp khúc",
      startMs: 101000,
      endMs: 112200,
      lines: [
        { text: "Welcome to Hương Station,", role: "title" },
        "Where every dream finds its way.",
        "A universe of possibilities,",
        "Where tomorrow begins today.",
      ],
    },
    {
      id: "chorus1-b",
      label: "Điệp khúc · tiếp",
      startMs: 112200,
      endMs: 127000,
      lines: [
        "Từ phù sa bay lên trời xa,",
        "Mang theo bao ước mơ hiền hòa.",
        "Nơi những chân trời gặp gỡ,",
        { text: "A home beyond the stars.", role: "title" },
      ],
    },
    {
      id: "verse2-a",
      label: "Khổ 2",
      startMs: 160000,
      endMs: 170700,
      lines: ["Bao trang sách mở ra,", "Bao ý tưởng vươn xa.", "Tri thức nối muôn nơi,", "Cho ngày mai sáng ngời."],
    },
    {
      id: "verse2-b",
      label: "Khổ 2 · tiếp",
      startMs: 170700,
      endMs: 182300,
      lines: ["Từ điều ta khám phá,", "Đến những đổi thay quanh ta.", "Công nghệ cùng sáng tạo,", "Mở lối cho ngày mai."],
    },
    {
      id: "rap-a",
      label: "Rap",
      startMs: 183600,
      endMs: 194700,
      lines: [
        "Every question opens a door,",
        "Every insight leads to something more.",
        "Machines can read, but minds decide,",
        "Let human wisdom be the guide.",
      ],
    },
    {
      id: "rap-b",
      label: "Rap · tiếp",
      startMs: 194700,
      endMs: 206100,
      lines: [
        "Across the borders, worlds connect,",
        "New ideas shape what comes next.",
        "From the classroom to the stars,",
        "One vision reaches beyond the farthest sky.",
      ],
    },
    {
      id: "pre2",
      label: "Tiền điệp khúc 2",
      startMs: 206100,
      endMs: 219400,
      lines: [
        "Where art and technology intertwine,",
        "Where knowledge sparks the creative mind.",
        "Beyond the boundaries of what we know,",
        "A thousand new worlds begin to grow.",
      ],
    },
    {
      id: "chorus2-a",
      label: "Điệp khúc 2",
      startMs: 222500,
      endMs: 233400,
      lines: [
        { text: "Welcome to Hương Station,", role: "title" },
        "Where every dream finds its way.",
        "A universe of possibilities,",
        "Where tomorrow begins today.",
      ],
    },
    {
      id: "chorus2-b",
      label: "Điệp khúc 2 · tiếp",
      startMs: 233400,
      endMs: 249300,
      lines: [
        "Từ phù sa bay lên trời xa,",
        "Mỗi ước mơ là một ánh sáng.",
        "Nơi những chân trời rộng mở,",
        { text: "A home beyond the stars.", role: "title" },
      ],
    },
    {
      id: "bridge-a",
      label: "Cầu nối",
      startMs: 252500,
      endMs: 263000,
      lines: ["Giữa muôn ánh sao xa,", "Có ánh sáng trong ta.", "Nơi bao giấc mơ hội tụ,", "Nơi chân trời mở ra."],
    },
    {
      id: "bridge-b",
      label: "Cầu nối · tiếp",
      startMs: 263900,
      endMs: 276000,
      lines: ["Dẫu đi qua ngân hà,", "Dẫu năm tháng trôi xa.", "Nghe dòng sông gọi về,", "Thương mái nhà chở che."],
    },
    {
      id: "build-a",
      label: "Cao trào",
      startMs: 276000,
      endMs: 280900,
      lines: ["From the river...", "To the stars..."],
    },
    {
      id: "build-b",
      label: "Cao trào · tiếp",
      startMs: 280900,
      endMs: 287400,
      lines: ["Every journey,", "Every dream,", "Becomes a part of something infinite."],
    },
    {
      id: "final-a",
      label: "Điệp khúc cuối",
      startMs: 297300,
      endMs: 308400,
      lines: [
        { text: "Welcome to Hương Station,", role: "title" },
        "Where the rivers meet the sky.",
        "From the roots of our beginning,",
        "To the stars that never die.",
      ],
    },
    {
      id: "final-b",
      label: "Điệp khúc cuối · tiếp",
      startMs: 308400,
      endMs: 325500,
      lines: [
        "Từ phù sa đến ngân hà,",
        "Mang theo ký ức quê nhà.",
        "Dẫu muôn phương là chân trời mới,",
        "Vẫn có một nơi để trở về.",
      ],
    },
    {
      id: "final-c",
      label: "Điệp khúc cuối · tiếp",
      startMs: 325500,
      endMs: 333400,
      lines: [{ text: "Welcome to Hương Station...", role: "title" }, { text: "La Maison de Madame Hương.", role: "title" }],
    },
    {
      id: "outro-fr-a",
      label: "Kết · Tiếng Pháp",
      startMs: 335900,
      endMs: 342800,
      lines: [
        { text: "Je m'appelle Hương.", role: "whisper" },
        { text: "La maison de Madame Hương...", role: "whisper" },
      ],
    },
    {
      id: "outro-fr-b",
      label: "Kết · Tiếng Pháp · tiếp",
      startMs: 344400,
      endMs: 349500,
      lines: [
        { text: "Ce n'est pas seulement un lieu.", role: "whisper" },
        { text: "C'est un monde à découvrir.", role: "whisper" },
      ],
    },
    {
      id: "outro-fr-c",
      label: "Kết · Tiếng Pháp · tiếp",
      startMs: 350700,
      endMs: 356700,
      lines: [
        { text: "Un voyage à imaginer,", role: "whisper" },
        { text: "Et une lumière à transmettre.", role: "whisper" },
      ],
    },
    {
      id: "outro-fr-d",
      label: "Kết · Tiếng Pháp · tiếp",
      startMs: 358700,
      endMs: 368400,
      lines: [
        { text: "Du Mékong aux étoiles...", role: "whisper" },
        { text: "Bienvenue chez moi.", role: "whisper" },
      ],
    },
    {
      id: "last",
      label: "Câu cuối",
      startMs: 373000,
      endMs: 381100,
      lines: [{ text: "Je m'appelle Hương.", role: "whisper" }],
    },
  ],
};
