import type { RawSong } from "@/lib/catalog";

/**
 * «Harbor Light» — người phụ nữ chèo đò một mình trong đêm, tự thắp ngọn đèn nhỏ và tin rằng rồi sẽ có một bến
 * neo cùng mình. Hát tiếng Việt và tiếng Anh, vài câu thì thầm tiếng Pháp. Lời do tác giả gửi ngày 13/12/2026,
 * giống bản in trên trang Âm nhạc của jemappellehuong.com (music.html#harbor-light).
 *
 * Bài nằm ngoài album «La lampe, le fleuve et les couleurs» nên KHÔNG khai trong RAW của catalog.ts; library.ts
 * tự biên dịch rồi xếp sau «Nhành xuân bên cửa sổ».
 *
 * MỐC THỜI GIAN: máy dò (faster-whisper «small» nghe bản thu theo tiếng Việt, tiếng Anh và tiếng Pháp, rồi đối
 * chiếu từng câu với lời đã biết), chưa có người nghe đối chiếu. Mỗi phần gói hai câu (khổ rap bốn câu) và khai
 * cả `endMs`, để khoảng nhạc dạo và đoạn độc tấu dàn dây (2:55–3:23) không bị chia cho câu hát. Lời chạy lệch ở
 * đâu thì sửa `startMs` / `endMs` của đúng phần đó.
 *
 * Tệp nhạc phát từ jemappellehuong.com như các bài ngoài album khác.
 */
export const song: RawSong = {
  id: "harbor-light",
  trackNo: 11,
  title: "Harbor Light",
  subtitle: "Đĩa đơn · R&B ballad",
  language: "Tiếng Việt · Tiếng Anh · Tiếng Pháp",
  meta: "Đĩa đơn · Tiếng Việt · Tiếng Anh · R&B ballad",
  note: "Một mình chèo đò trong đêm · Tự thắp ngọn đèn nhỏ, chờ ngày bến đỗ",
  accent: "#2f5f7a",
  coverSrc: "art/harbor-light-cover.webp",
  style:
    "R&B ballad · 68 nhịp mỗi phút · giọng nữ nhiều hơi, thật gần · piano dạ, dây thính phòng, cello · khổ rap nửa nói nửa hát",
  signature: "«She chose a river of stone / Carrying her own small light.»",
  audioSrc: "https://jemappellehuong.com/assets/audio/harbor-light.mp3",
  durationMs: 292920,
  sections: [
    {
      id: "intro-a",
      label: "Mở đầu",
      startMs: 14640,
      endMs: 21500,
      lines: [
        { text: "Night is wide, the water slow,", role: "whisper" },
        { text: "One small boat, one lantern's glow,", role: "whisper" },
      ],
    },
    {
      id: "intro-b",
      label: "Mở đầu · tiếp",
      startMs: 21560,
      endMs: 28200,
      lines: [
        { text: "She hums to a sleeping shore,", role: "whisper" },
        { text: "Still she rows a little more.", role: "whisper" },
      ],
    },
    {
      id: "intro-fr",
      label: "Mở đầu · Tiếng Pháp",
      startMs: 30680,
      endMs: 33500,
      lines: [{ text: "Elle navigue seule...", role: "whisper" }],
    },
    {
      id: "verse1-a",
      label: "Khổ 1",
      startMs: 43600,
      endMs: 49800,
      lines: ["Đò khuya trôi giữa đêm dài lặng gió,", "Ngọn đèn nàng thắp chỉ đủ một người."],
    },
    {
      id: "verse1-b",
      label: "Khổ 1 · tiếp",
      startMs: 50980,
      endMs: 57000,
      lines: ["Bên kia bờ, đôi chim chung một tổ,", "Nàng khẽ nhìn theo, rồi khẽ mỉm cười."],
    },
    {
      id: "verse2-a",
      label: "Khổ 2",
      startMs: 57820,
      endMs: 63800,
      lines: ["Nàng cũng từng mơ một mái hiên êm,", "Một chiếc dù chung những chiều mưa đổ,"],
    },
    {
      id: "verse2-b",
      label: "Khổ 2 · tiếp",
      startMs: 63820,
      endMs: 71300,
      lines: ["Một bến quen khi mái chèo đã mỏi,", "Một ngọn lửa hồng ủ ấm đêm đêm."],
    },
    {
      id: "verse2-c",
      label: "Khổ 2 · tiếp",
      startMs: 72160,
      endMs: 78400,
      lines: ["Vẫn có những mái hiên chờ năm tháng,", "Ngỏ cửa lòng, hơi ấm vẫn êm đềm,"],
    },
    {
      id: "verse2-d",
      label: "Khổ 2 · tiếp",
      startMs: 78460,
      endMs: 85600,
      lines: ["Nhưng nàng chọn một hành trình một mình,", "Ôm ngọn đèn nhỏ, giữ lấy niềm tin."],
    },
    {
      id: "verse2-en",
      label: "Khổ 2 · Tiếng Anh",
      startMs: 86580,
      endMs: 92100,
      lines: [
        { text: "Shelters waited, years on years,", role: "whisper" },
        { text: "Yet she chose to go alone.", role: "whisper" },
      ],
    },
    {
      id: "pre1",
      label: "Tiền điệp khúc",
      startMs: 92400,
      endMs: 99600,
      lines: ["Con đường ấy nhiều đá và chông chênh,", "Gai xước tay, nàng bước đi thật khẽ."],
    },
    {
      id: "chorus1-a",
      label: "Điệp khúc",
      startMs: 99800,
      endMs: 105000,
      lines: ["She chose a river of stone,", "Carrying her own small light,"],
    },
    {
      id: "chorus1-b",
      label: "Điệp khúc · tiếp",
      startMs: 107460,
      endMs: 113200,
      lines: ["Dreaming of a harbor, home,", "Still she drifts on through the night."],
    },
    {
      id: "rap-a",
      label: "Khổ 3 · Rap",
      startMs: 114640,
      endMs: 121940,
      lines: [
        "Rain on the roof she built for others,",
        "Cold on her shoulders, no one covers.",
        "Thorns on the bank, she counts them slow,",
        "Still she steers where the dark waters go.",
      ],
    },
    {
      id: "rap-b",
      label: "Khổ 3 · Rap · tiếp",
      startMs: 121940,
      endMs: 129140,
      lines: [
        "Not lost, just learning her own tide,",
        "Hands on the oar, no one to guide.",
        "Years of shelters, doors held wide,",
        "She said thank you, kept the lantern inside.",
      ],
    },
    {
      id: "rap-c",
      label: "Khổ 3 · Rap · tiếp",
      startMs: 129140,
      endMs: 132700,
      lines: ["Sea is far, but the river's alive,", "Every small stroke is a way to arrive."],
    },
    {
      id: "pre2",
      label: "Tiền điệp khúc",
      startMs: 132700,
      endMs: 138900,
      lines: ["Con đường ấy nhiều đá và chông chênh,", "Gai xước tay, nàng bước đi thật khẽ."],
    },
    {
      id: "chorus2-a",
      label: "Điệp khúc",
      startMs: 139380,
      endMs: 144600,
      lines: ["She chose a river of stone,", "Carrying her own small light,"],
    },
    {
      id: "chorus2-b",
      label: "Điệp khúc · tiếp",
      startMs: 146780,
      endMs: 153000,
      lines: ["Dreaming of a harbor, home,", "Still she drifts on through the night."],
    },
    {
      id: "chorus2-fr",
      label: "Điệp khúc · Tiếng Pháp",
      startMs: 153300,
      endMs: 158600,
      lines: [{ text: "Elle flotte seule, elle espère encore...", role: "whisper" }],
    },
    {
      id: "bridge-a",
      label: "Chuyển khúc",
      startMs: 162020,
      endMs: 168740,
      lines: ["Nếu đêm nay mưa rơi, nàng không sợ,", "Mưa rồi cũng hóa phù sa bên bờ."],
    },
    {
      id: "bridge-b",
      label: "Chuyển khúc · tiếp",
      startMs: 168740,
      endMs: 174800,
      lines: ["Đất lắng xuống, mầm xanh chờ trỗi dậy,", "Nàng tự che mưa, lòng nhẹ như mây."],
    },
    {
      id: "final-a",
      label: "Điệp khúc cuối",
      startMs: 203900,
      endMs: 209000,
      lines: ["She chose a river of stone,", "Carrying her own small light,"],
    },
    {
      id: "final-b",
      label: "Điệp khúc cuối · tiếp",
      startMs: 211200,
      endMs: 217600,
      lines: ["Dreaming of a harbor, home,", "Still she drifts on through the night."],
    },
    {
      id: "outro-a",
      label: "Kết",
      startMs: 233340,
      endMs: 239700,
      lines: ["Đêm rồi cũng sẽ nhạt dần phía xa,", "Mưa ngớt hạt, mặt sông êm như lụa."],
    },
    {
      id: "outro-b",
      label: "Kết · tiếp",
      startMs: 240060,
      endMs: 247300,
      lines: ["Ngọn đèn nhỏ vẫn sáng, nàng không vội,", "Nếu hôm nay chưa ai chờ bên bến,"],
    },
    {
      id: "outro-c",
      label: "Kết · tiếp",
      startMs: 248540,
      endMs: 256100,
      lines: ["Nàng vẫn là mái hiên của chính mình,", "Rồi một ngày bến cũng neo cùng nàng."],
    },
    {
      id: "outro-en-a",
      label: "Kết · Tiếng Anh",
      startMs: 256600,
      endMs: 263100,
      lines: [
        { text: "Let the river take her home,", role: "whisper" },
        { text: "Let the rain become the ground,", role: "whisper" },
      ],
    },
    {
      id: "outro-en-b",
      label: "Kết · Tiếng Anh · tiếp",
      startMs: 263720,
      endMs: 269700,
      lines: [
        { text: "Though she drifts and walks alone,", role: "whisper" },
        { text: "A harbor light will be found.", role: "whisper" },
      ],
    },
    {
      id: "outro-fr-a",
      label: "Kết · Tiếng Pháp",
      startMs: 273600,
      endMs: 276800,
      lines: [{ text: "Elle n'est plus si seule... la mer l'attend...", role: "whisper" }],
    },
    {
      id: "outro-fr-b",
      label: "Kết · Tiếng Pháp · tiếp",
      startMs: 278400,
      endMs: 285200,
      lines: [{ text: "Doucement... doucement...", role: "whisper" }],
    },
  ],
};
