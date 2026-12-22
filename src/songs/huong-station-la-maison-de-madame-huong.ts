import type { RawSong } from "@/lib/catalog";

/**
 * «La Maison de Madame Hương (From the Mekong to the Stars)» — bài chủ đề «Hương Station» của jemappellehuong.com:
 * từ phù sa sông Mê Kông bay lên các vì sao, rồi vẫn nhớ đường về nhà. Hát tiếng Anh, tiếng Việt, mở đầu thì thầm
 * tiếng Anh, khổ rap nói tiếng Anh, kết thì thầm tiếng Pháp. Lời do tác giả gửi ngày 22/12/2026.
 *
 * Bài nằm ngoài album «La lampe, le fleuve et les couleurs» nên KHÔNG khai trong RAW của catalog.ts; library.ts
 * tự biên dịch rồi xếp sau «Harbor Light».
 *
 * MỐC THỜI GIAN: máy dò (faster-whisper «small» nghe bản thu theo tiếng Anh, tiếng Việt và tiếng Pháp từng khúc
 * 8–20 giây, rồi đối chiếu từng câu với lời đã biết), chưa có người nghe đối chiếu. Mỗi phần khai cả `endMs` để
 * khoảng nhạc dạo (0:43–1:03) và đoạn độc tấu (1:51–2:07) không bị chia cho câu hát. Hai câu đầu Khổ 2 (khoảng
 * 2:07–2:18) máy nghe không rõ nên mốc là ước lượng. Lời chạy lệch ở đâu thì sửa `startMs` / `endMs` của đúng phần đó.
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
  style:
    "Cinematic · piano, cello, dàn dây, hợp xướng · giọng nữ, thì thầm tiếng Anh và tiếng Pháp · khổ rap nói tiếng Anh",
  signature: "«Welcome to Hương Station, / Where every dream finds its way.»",
  audioSrc: "https://jemappellehuong.com/assets/audio/huong-station-la-maison-de-madame-huong.mp3",
  durationMs: 324720,
  sections: [
    {
      id: "intro-a",
      label: "Mở đầu",
      startMs: 1500,
      endMs: 9500,
      lines: [
        { text: "Somewhere beyond the river,", role: "whisper" },
        { text: "Beyond the edge of time,", role: "whisper" },
      ],
    },
    {
      id: "intro-b",
      label: "Mở đầu · tiếp",
      startMs: 9500,
      endMs: 18600,
      lines: [
        { text: "Where dreams become dimensions,", role: "whisper" },
        { text: "And distant stars align.", role: "whisper" },
      ],
    },
    {
      id: "intro-c",
      label: "Mở đầu · tiếp",
      startMs: 23500,
      endMs: 31400,
      lines: [
        { text: "There is a place between the earth and sky,", role: "whisper" },
        { text: "Where imagination learns to fly.", role: "whisper" },
      ],
    },
    {
      id: "intro-d",
      label: "Mở đầu · tiếp",
      startMs: 31400,
      endMs: 42600,
      lines: [
        { text: "A place to begin.", role: "whisper" },
        { text: "A place to become.", role: "whisper" },
        { text: "A place to return.", role: "whisper" },
      ],
    },
    {
      id: "verse1-a",
      label: "Khổ 1",
      startMs: 63000,
      endMs: 72700,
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
      startMs: 72700,
      endMs: 81300,
      lines: ["Từ nơi thân thương hôm nào,", "Ta đi qua bao chân trời.", "Dẫu mai đi xa muôn hướng,", "Tim vẫn nhớ dòng sông quê."],
    },
    {
      id: "pre1",
      label: "Tiền điệp khúc",
      startMs: 81600,
      endMs: 90900,
      lines: ["Từ quê hương bước ra,", "Đến những chân trời xa.", "Dẫu đi qua muôn nơi,", "Vẫn nhớ nơi ta về."],
    },
    {
      id: "chorus1-a",
      label: "Điệp khúc",
      startMs: 91000,
      endMs: 100300,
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
      startMs: 100300,
      endMs: 111100,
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
      startMs: 127500,
      endMs: 138500,
      lines: ["Bao trang sách mở ra,", "Bao ý tưởng vươn xa.", "Tri thức nối muôn nơi,", "Cho ngày mai sáng ngời."],
    },
    {
      id: "verse2-b",
      label: "Khổ 2 · tiếp",
      startMs: 138500,
      endMs: 148100,
      lines: ["Từ điều ta khám phá,", "Đến những đổi thay quanh ta.", "Công nghệ cùng sáng tạo,", "Mở lối cho ngày mai."],
    },
    {
      id: "rap-a",
      label: "Rap",
      startMs: 148100,
      endMs: 157900,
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
      startMs: 157900,
      endMs: 167500,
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
      startMs: 167500,
      endMs: 177100,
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
      startMs: 177100,
      endMs: 186100,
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
      startMs: 186100,
      endMs: 197500,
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
      startMs: 200800,
      endMs: 210200,
      lines: ["Giữa muôn ánh sao xa,", "Có ánh sáng trong ta.", "Nơi bao giấc mơ hội tụ,", "Nơi chân trời mở ra."],
    },
    {
      id: "bridge-b",
      label: "Cầu nối · tiếp",
      startMs: 210200,
      endMs: 221000,
      lines: ["Dẫu đi qua ngân hà,", "Dẫu năm tháng trôi xa.", "Nghe dòng sông gọi về,", "Thương mái nhà chở che."],
    },
    {
      id: "build-a",
      label: "Cao trào",
      startMs: 221000,
      endMs: 224600,
      lines: ["From the river...", "To the stars..."],
    },
    {
      id: "build-b",
      label: "Cao trào · tiếp",
      startMs: 225500,
      endMs: 233100,
      lines: ["Every journey,", "Every dream,", "Becomes a part of something infinite."],
    },
    {
      id: "final-a",
      label: "Điệp khúc cuối",
      startMs: 234400,
      endMs: 243900,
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
      startMs: 243900,
      endMs: 253800,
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
      startMs: 253800,
      endMs: 260600,
      lines: [{ text: "Welcome to Hương Station...", role: "title" }, { text: "La Maison de Madame Hương.", role: "title" }],
    },
    {
      id: "outro-fr-a",
      label: "Kết · Tiếng Pháp",
      startMs: 274100,
      endMs: 279600,
      lines: [
        { text: "Je m'appelle Hương.", role: "whisper" },
        { text: "La maison de Madame Hương...", role: "whisper" },
      ],
    },
    {
      id: "outro-fr-b",
      label: "Kết · Tiếng Pháp · tiếp",
      startMs: 281900,
      endMs: 288100,
      lines: [
        { text: "Ce n'est pas seulement un lieu.", role: "whisper" },
        { text: "C'est un monde à découvrir.", role: "whisper" },
      ],
    },
    {
      id: "outro-fr-c",
      label: "Kết · Tiếng Pháp · tiếp",
      startMs: 290400,
      endMs: 296100,
      lines: [
        { text: "Un voyage à imaginer,", role: "whisper" },
        { text: "Et une lumière à transmettre.", role: "whisper" },
      ],
    },
    {
      id: "outro-fr-d",
      label: "Kết · Tiếng Pháp · tiếp",
      startMs: 297600,
      endMs: 306100,
      lines: [
        { text: "Du Mékong aux étoiles...", role: "whisper" },
        { text: "Bienvenue chez moi.", role: "whisper" },
      ],
    },
    {
      id: "last",
      label: "Câu cuối",
      startMs: 312800,
      endMs: 314900,
      lines: [{ text: "Je m'appelle Hương.", role: "whisper" }],
    },
  ],
};
