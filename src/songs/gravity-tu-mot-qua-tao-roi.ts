import type { RawSong } from "@/lib/catalog";

/**
 * «Từ một quả táo rơi» — bài hát chủ đề của Gravity Lab, bản tiếng Việt. Lời chép từ kho
 * thuyhuongctu/Gravity-Lab (src/lib/song.ts). Tác giả phần mềm gốc: Phan Anh Tú, Đỗ Thùy Hương
 * (DOI 10.5281/zenodo.23307832). Nhạc phát thẳng từ trang của Gravity Lab nên cần có mạng.
 *
 * MỐC THỜI GIAN: máy dò (faster-whisper «small» nghe bản thu, rồi căn từng từ với lời đã biết), chưa có người
 * nghe đối chiếu. Mỗi phần gói bốn câu và khai cả `endMs`, để khoảng nhạc dạo không bị chia cho câu hát.
 * Lời chạy lệch ở đâu thì sửa `startMs` / `endMs` của đúng phần đó.
 */
export const song: RawSong = {
  id: "gravity-tu-mot-qua-tao-roi",
  trackNo: 1,
  title: "Từ một quả táo rơi",
  subtitle: "From an Apple to the Stars · bản tiếng Việt",
  language: "Tiếng Việt",
  meta: "Bài hát chủ đề Gravity Lab · Tiếng Việt",
  note: "Từ quả táo của Newton tới mô hình trọng lực trong thương mại",
  accent: "#23606b",
  coverSrc: "art/gravity-lab-apple-compass.webp",
  signature: "«Từ quả táo rơi đến dòng vốn / Qua bao biên giới, bao đại dương.»",
  audioSrc: "https://gravity.bizonland.com/music/tu-mot-qua-tao-roi.mp3",
  durationMs: 312840,
  sections: [
    {
      id: "intro",
      label: "Mở đầu",
      startMs: 2560,
      endMs: 21580,
      lines: [
        "Một quả táo rơi… trong vườn đêm",
        "Vầng trăng lặng lẽ sáng bên thềm",
        "Từ điều bé nhỏ vừa chạm đất",
        "Một câu hỏi bay giữa trời xa",
      ],
    },
    {
      id: "verse1a",
      label: "Khổ 1",
      startMs: 45100,
      endMs: 59000,
      lines: [
        "Năm ấy, dịch về, trường khép cửa",
        "Newton về lại chốn quê nhà",
        "Nhìn quả táo rơi bên vườn cũ",
        "Nhìn vầng trăng sáng giữa bao la",
      ],
    },
    {
      id: "verse1b",
      label: "Khổ 1 · tiếp",
      startMs: 61220,
      endMs: 71760,
      lines: [
        "Điều gì đưa táo về mặt đất?",
        "Điều gì giữ trăng giữa tầng không?",
        "Có chăng một lực không nhìn thấy",
        "Nối trời xa với những chờ mong?",
      ],
    },
    {
      id: "pre1",
      label: "Tiền điệp khúc",
      startMs: 73040,
      endMs: 82900,
      lines: [
        "Hai khối lượng cùng nhân lên",
        "Chia bình phương khoảng cách đôi bên",
        "Một dòng công thức trên trang giấy",
        "Mở lối nhìn vào trời không tên",
      ],
    },
    {
      id: "chorus1a",
      label: "Điệp khúc",
      startMs: 84120,
      endMs: 92400,
      lines: [
        "Gravity Lab… mở trời xa",
        "Một câu hỏi nhỏ dẫn lối ta",
        "Giữa ngàn tinh tú, mình lặng nghe",
        "Những điều chưa biết đang gọi về",
      ],
    },
    {
      id: "chorus1b",
      label: "Điệp khúc · tiếp",
      startMs: 92400,
      endMs: 105100,
      lines: [
        "Từ quả táo rơi đến dòng vốn",
        "Qua bao biên giới, bao đại dương",
        "Tìm trong dữ liệu bao kết nối",
        "Từ điều rất nhỏ… đến muôn phương",
      ],
    },
    {
      id: "verse2a",
      label: "Khổ 2",
      startMs: 127760,
      endMs: 136000,
      lines: [
        "Năm một chín sáu hai, ngày ấy",
        "Tinbergen nhìn những tuyến giao thương",
        "Lấy tầm kinh tế thay khối lượng",
        "Theo những thị trường qua đại dương",
      ],
    },
    {
      id: "verse2b",
      label: "Khổ 2 · tiếp",
      startMs: 136000,
      endMs: 144080,
      lines: [
        "Hai nền kinh tế, hai miền đất",
        "Những dòng trao đổi nối gần xa",
        "Số mũ chẳng mặc nhiên là hai",
        "Để cho dữ liệu kể lời ra",
      ],
    },
    {
      id: "pre2",
      label: "Tiền điệp khúc",
      startMs: 144080,
      endMs: 160480,
      lines: [
        "Dòng giao thương bằng không, giữ lại",
        "Đừng để con số ấy trôi xa",
        "Không lấy log từ giá trị ấy",
        "P-P-M-L… vẫn đưa vào",
      ],
    },
    {
      id: "chorus2a",
      label: "Điệp khúc",
      startMs: 161080,
      endMs: 168880,
      lines: [
        "Gravity Lab… mở trời xa",
        "Một câu hỏi nhỏ dẫn lối ta",
        "Giữa ngàn tinh tú, mình lặng nghe",
        "Những điều chưa biết đang gọi về",
      ],
    },
    {
      id: "chorus2b",
      label: "Điệp khúc · tiếp",
      startMs: 168880,
      endMs: 181840,
      lines: [
        "Từ quả táo rơi đến dòng vốn",
        "Qua bao biên giới, bao đại dương",
        "Tìm trong dữ liệu bao kết nối",
        "Từ điều rất nhỏ… đến muôn phương",
      ],
    },
    {
      id: "bridgea",
      label: "Cầu nối",
      startMs: 184000,
      endMs: 192280,
      lines: [
        "Bên dòng sông Hậu mùa phù sa",
        "Ta nhìn dòng vốn đến từ xa",
        "Khoảng cách đâu chỉ là cây số",
        "Còn bao điều ngăn lối người qua",
      ],
    },
    {
      id: "bridgeb",
      label: "Cầu nối · tiếp",
      startMs: 192280,
      endMs: 202340,
      lines: [
        "Thể chế, niềm tin và văn hóa",
        "Những nhịp cầu chưa hiện thành tên",
        "Dẫu khác điều lòng ta mong đợi",
        "Vẫn nghe bằng chứng, chẳng lãng quên",
      ],
    },
    {
      id: "verse3a",
      label: "Khổ 3",
      startMs: 203800,
      endMs: 212140,
      lines: [
        "Giảng đường Cần Thơ còn sáng đèn",
        "Ngoài ô cửa, đêm xuống thật êm",
        "Thầy trò dựng những mô hình nhỏ",
        "Để những chân trời mở rộng thêm",
      ],
    },
    {
      id: "verse3b",
      label: "Khổ 3 · tiếp",
      startMs: 212140,
      endMs: 222440,
      lines: [
        "Một hành tinh sáng trên màn hình",
        "Gợi bao câu hỏi giữa lặng thinh",
        "Thử rồi quan sát, cùng so sánh",
        "Từng bước hiểu thêm thế giới mình",
      ],
    },
    {
      id: "finala",
      label: "Điệp khúc cuối",
      startMs: 224240,
      endMs: 232900,
      lines: [
        "Gravity Lab… mở trời xa",
        "Từ khu vườn cũ đến cùng ta",
        "Qua bao thế kỷ, câu hỏi ấy",
        "Vẫn còn ngân giữa những ngân hà",
      ],
    },
    {
      id: "finalb",
      label: "Điệp khúc cuối · tiếp",
      startMs: 232900,
      endMs: 245120,
      lines: [
        "Từ quả táo rơi đến dòng vốn",
        "Từ miền xa thẳm đến quê hương",
        "Ta mang câu hỏi vào thế giới",
        "Mở thêm một lối… đến muôn phương",
      ],
    },
    {
      id: "outroa",
      label: "Kết",
      startMs: 246920,
      endMs: 259660,
      lines: [
        "Một quả táo rơi… đêm lặng yên",
        "Một niềm háo hức vừa thắp lên",
        "Từ trời Cần Thơ nhìn xa mãi",
        "Bao điều chưa biết vẫn chưa tên",
      ],
    },
    {
      id: "outrob",
      label: "Kết · tiếp",
      startMs: 259660,
      endMs: 272720,
      lines: [
        "Nhạc dần tan giữa trời sao",
        "Câu hỏi còn theo những khát khao",
        "Gravity Lab… mình bước tiếp",
        "Một quả táo nhỏ… một trời sao",
      ],
    },
    {
      id: "spoken",
      label: "Đoạn nói",
      startMs: 283260,
      endMs: 289820,
      lines: [
        { text: "Gravity Lab…", role: "whisper" },
        { text: "Câu hỏi tiếp theo…", role: "whisper" },
        { text: "Bắt đầu từ bạn", role: "whisper" },
      ],
    },
  ],
};
