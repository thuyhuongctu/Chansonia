import type { RawSong } from "@/lib/catalog";

/**
 * «From an Apple to the Stars» — bài hát chủ đề của Gravity Lab, bản tiếng Anh. Lời chép từ kho
 * thuyhuongctu/Gravity-Lab (src/lib/song.ts). Tác giả phần mềm gốc: Phan Anh Tú, Đỗ Thùy Hương
 * (DOI 10.5281/zenodo.23307832). Nhạc phát thẳng từ trang của Gravity Lab nên cần có mạng.
 *
 * MỐC THỜI GIAN: máy dò (faster-whisper «small» nghe bản thu, rồi căn từng từ với lời đã biết), chưa có người
 * nghe đối chiếu. Mỗi phần gói bốn câu và khai cả `endMs`, để khoảng nhạc dạo không bị chia cho câu hát.
 * Lời chạy lệch ở đâu thì sửa `startMs` / `endMs` của đúng phần đó.
 */
export const song: RawSong = {
  id: "gravity-from-an-apple-to-the-stars",
  trackNo: 2,
  title: "From an Apple to the Stars",
  subtitle: "Từ một quả táo rơi · bản tiếng Anh",
  language: "English",
  meta: "Bài hát chủ đề Gravity Lab · English",
  note: "Từ quả táo của Newton tới mô hình trọng lực trong thương mại",
  accent: "#23606b",
  coverSrc: "art/gravity-lab-apple-compass.webp",
  signature: "«Gravity Lab, let your questions fly / From the world below to the stars up high.»",
  audioSrc: "https://gravity.bizonland.com/music/from-an-apple-to-the-stars.mp3",
  durationMs: 352944,
  sections: [
    {
      id: "intro",
      label: "Mở đầu",
      startMs: 11460,
      endMs: 35180,
      lines: [
        "An apple falls beneath the stars",
        "A question travels near and far",
        "From orchard skies to worlds we draw",
        "Come feel the wonder, find the law",
      ],
    },
    {
      id: "verse1a",
      label: "Khổ 1",
      startMs: 38460,
      endMs: 49880,
      lines: [
        "Sixteen sixty-five, the school doors closed",
        "Back home, a young mind watched and wondered",
        "An apple fell; the Moon still glowed—",
        "What tied the sky to earth below?",
      ],
    },
    {
      id: "verse1b",
      label: "Khổ 1 · tiếp",
      startMs: 49880,
      endMs: 64200,
      lines: [
        "One simple question, reaching high:",
        "Could one force link the earth and sky?",
        "From falling fruit to worlds afar",
        "A thread of wonder, star to star",
      ],
    },
    {
      id: "pre1",
      label: "Tiền điệp khúc",
      startMs: 64700,
      endMs: 76720,
      lines: [
        "Mass pulls mass across the night",
        "Less space between, a stronger tide",
        "A world of questions in our hands—",
        "Let’s build a model, understand",
      ],
    },
    {
      id: "chorus1a",
      label: "Điệp khúc",
      startMs: 76720,
      endMs: 94360,
      lines: [
        "Gravity Lab, let your questions fly",
        "From the world below to the stars up high",
        "Move a little closer, watch the patterns grow",
        "Change a little number, see where it can go",
      ],
    },
    {
      id: "chorus1b",
      label: "Điệp khúc · tiếp",
      startMs: 94360,
      endMs: 110200,
      lines: [
        "From an apple falling to trade across the sea",
        "Find a new connection, see what it could mean",
        "Gravity Lab, a world to explore—",
        "One small question opens one more door",
      ],
    },
    {
      id: "verse2a",
      label: "Khổ 2",
      startMs: 113480,
      endMs: 125380,
      lines: [
        "Nineteen sixty-two, a map, a pen",
        "Tinbergen traced the links again",
        "Not stars this time, but markets wide",
        "With size and distance side by side",
      ],
    },
    {
      id: "verse2b",
      label: "Khổ 2 · tiếp",
      startMs: 125380,
      endMs: 136740,
      lines: [
        "Bigger markets, stronger flows",
        "Across the borders, trade routes grow",
        "No fixed “square” to tell us how—",
        "We let the data guide us now",
      ],
    },
    {
      id: "pre2",
      label: "Tiền điệp khúc",
      startMs: 136740,
      endMs: 149380,
      lines: [
        "When trade is zero, let it stay",
        "Don’t let the logs sweep it away",
        "P-P-M-L keeps zeros in",
        "Another place for us to begin",
      ],
    },
    {
      id: "chorus2a",
      label: "Điệp khúc",
      startMs: 149960,
      endMs: 167180,
      lines: [
        "Gravity Lab, let your questions fly",
        "From the world below to the stars up high",
        "Move a little closer, watch the patterns grow",
        "Change a little number, see where it can go",
      ],
    },
    {
      id: "chorus2b",
      label: "Điệp khúc · tiếp",
      startMs: 167180,
      endMs: 183300,
      lines: [
        "From an apple falling to trade across the sea",
        "Find a new connection, see what it could mean",
        "Gravity Lab, a world to explore—",
        "One small question opens one more door",
      ],
    },
    {
      id: "bridgea",
      label: "Cầu nối",
      startMs: 186720,
      endMs: 199120,
      lines: [
        "By the Hau River, dreams take flight",
        "Can Tho classrooms glow with light",
        "Distance lives beyond the miles—",
        "In rules and trust, in words and ties",
      ],
    },
    {
      id: "bridgeb",
      label: "Cầu nối · tiếp",
      startMs: 199120,
      endMs: 212900,
      lines: [
        "Not every pattern fits our plans",
        "We read the numbers, understand",
        "Not just the answer we hoped to see—",
        "But what the evidence lets us see",
      ],
    },
    {
      id: "verse3a",
      label: "Khổ 3",
      startMs: 213120,
      endMs: 225080,
      lines: [
        "Build a little world and watch it move",
        "Change one thing—what can we prove?",
        "Let a question lead the way",
        "Try, compare, then try again",
      ],
    },
    {
      id: "verse3b",
      label: "Khổ 3 · tiếp",
      startMs: 225080,
      endMs: 236980,
      lines: [
        "Teachers, students, side by side",
        "Bring a new idea to life",
        "Every model, every test",
        "Helps us ask what’s coming next",
      ],
    },
    {
      id: "finala",
      label: "Điệp khúc cuối",
      startMs: 237100,
      endMs: 254900,
      lines: [
        "Gravity Lab, let your questions fly",
        "From the world below to the stars up high",
        "Move a little closer, watch the patterns grow",
        "Change a little number, see where it can go",
      ],
    },
    {
      id: "finalb",
      label: "Điệp khúc cuối · tiếp",
      startMs: 254900,
      endMs: 274680,
      lines: [
        "From an apple falling to the links we’ve never known",
        "Find a new connection, make a world your own",
        "Gravity Lab, a world to explore—",
        "One small question opens one more door",
      ],
    },
    {
      id: "outroa",
      label: "Kết",
      startMs: 274680,
      endMs: 298420,
      lines: [
        "An apple falls… a question starts",
        "A spark of wonder lights our hearts",
        "From Can Tho skies to stars unknown",
        "We learn, we dream, we build our own",
      ],
    },
    {
      id: "outrob",
      label: "Kết · tiếp",
      startMs: 298420,
      endMs: 331140,
      lines: [
        "The music fades, the questions stay",
        "One more discovery lights the way",
        "Gravity Lab… let your questions fly",
        "One little apple… an endless sky",
      ],
    },
    {
      id: "spoken",
      label: "Đoạn nói",
      startMs: 334880,
      endMs: 346080,
      lines: [
        { text: "Gravity Lab…", role: "whisper" },
        { text: "The next question starts with you", role: "whisper" },
      ],
    },
  ],
};
