/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║  THƯ VIỆN — Hương · BizOnland · M-AIDA · nhạc game · Gravity Lab      ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 *
 * Mỗi bộ sưu tập có hai danh sách: Bài hát và Video. Mục Video chủ yếu nhận
 * video là trọn một bài hát (MV, danh sách phát MV). Trích đoạn chỉ đưa vào
 * khi tác giả chọn, và phải ghi rõ «Video demo · Trích đoạn» ở dòng phụ;
 * không đưa trailer hay phim giới thiệu vào đây.
 *
 *  - Album «La lampe, le fleuve et les couleurs» (7 bài, có lời chạy theo
 *    nhạc) lấy từ src/songs/*.ts — nhạc nằm trong app (public/audio).
 *  - Các bài còn lại chưa có lời đồng bộ. Nhạc và video phát trực tuyến từ
 *    trang gốc của từng dự án, nên cần có mạng:
 *      · trang songbook:  jemappellehuong.com
 *      · trang BizOn:     bizonland.com  (danh mục: js/music-data.js của
 *                         kho thuyhuongctu/BizOn)
 *
 * THÊM BÀI: thêm một dòng vào danh sách của bộ sưu tập bên dưới. Bài có lời
 * đồng bộ thì làm theo src/songs/README.md rồi đưa vào ALBUM.
 */

import { compile, SONGS, type RawSong, type Song, type SongVersion } from "@/lib/catalog";
import { song as vanDonSong } from "@/songs/games/van-don-tieng-vong-non-song";
import { song as bacHaiSong } from "@/songs/games/bac-hai-dao-theo-canh-buom-que-huong";
import { song as chanTroiSong } from "@/songs/games/nguoi-trao-ta-chan-troi";
import { song as nuocNamSong } from "@/songs/games/trong-toi-co-mot-nuoc-nam";
import { song as cungDiSong } from "@/songs/kinhte-chung-ta-cung-di";
import { song as tomorrowSong } from "@/songs/kinhte-we-create-tomorrow";
import { song as nhanhXuanSong } from "@/songs/huong-nhanh-xuan-ben-cua-so";
import { song as harborLightSong } from "@/songs/huong-harbor-light";
import { song as huongStationSong } from "@/songs/huong-station-la-maison-de-madame-huong";
import { song as binhMinhSong } from "@/songs/huong-truoc-anh-binh-minh";
import { song as symphonySong } from "@/songs/bizon-the-symphony-of-decisions";
import { song as gravityViSong } from "@/songs/gravity-tu-mot-qua-tao-roi";
import { song as gravityEnSong } from "@/songs/gravity-from-an-apple-to-the-stars";

export type CollectionId = "huong" | "bizon" | "maida" | "suviet" | "kinhte" | "gravity";

/** Một album trong bộ sưu tập (ví dụ mỗi game một album) */
export type Album = {
  id: string;
  title: string;
  /** Trang của album (ví dụ trang chơi game) */
  link?: { label: string; url: string };
  /** Mã bài thuộc album, theo thứ tự */
  songIds: string[];
};

export type Video = {
  id: string;
  title: string;
  /** Dòng phụ: loại video, bài liên quan… */
  meta: string;
  /** Độ dài in sẵn, ví dụ "1:30" */
  duration?: string;
  /** Tệp MP4 phát thẳng trong app */
  mp4?: string;
  /** Mã video YouTube */
  youtube?: string;
  /** Mã danh sách phát YouTube */
  playlist?: string;
  /** Ảnh bìa hiện trước khi phát */
  poster?: string;
};

export type Collection = {
  id: CollectionId;
  /** Tên ngắn trên nút chọn bộ sưu tập */
  short: string;
  name: string;
  desc: string;
  /** Màu của bộ sưu tập — nền nút đang chọn */
  color: string;
  /** Ảnh lớn ở cột trái trên máy tính (tuỳ chọn) */
  art?: string;
  /** Trang web của dự án gốc — bỏ trống khi dự án chưa có trang riêng (chỉ hiện DOI) */
  link?: { label: string; url: string };
  /** Mã DOI (concept DOI trên Zenodo) của dự án gốc — lấy từ CITATION.cff của repo đó */
  doi: string;
  /** Chia bài thành các album (tuỳ chọn): danh sách bài hiện theo từng album */
  albums?: Album[];
  songs: Song[];
  videos: Video[];
};

const SONGBOOK = "https://jemappellehuong.com/assets";
const BIZON = "https://bizonland.com/assets";

/** Đổi "5:13" thành mili-giây; không có thì 0 (app tự đọc độ dài khi phát) */
function ms(label?: string): number {
  if (!label) return 0;
  const [m, s] = label.split(":").map(Number);
  return (m * 60 + s) * 1000;
}

/** Một bài chưa có lời đồng bộ, phát trực tuyến */
function extra(
  id: string,
  trackNo: number,
  title: string,
  meta: string,
  audioSrc: string,
  duration?: string,
  more: Partial<RawSong> = {},
): Song {
  return compile({
    id,
    trackNo,
    title,
    subtitle: meta,
    meta,
    language: "",
    accent: "#8c8073",
    audioSrc,
    durationMs: ms(duration),
    sections: [],
    ...more,
  });
}

/** Phiên bản phát trực tuyến: [tên, địa chỉ, độ dài] */
type Alt = [label: string, src: string, duration?: string];

const alt = ([label, audioSrc, duration]: Alt): SongVersion => ({
  label,
  audioSrc,
  durationMs: ms(duration),
});

/**
 * Gắn hai phiên bản cho một bài của album: bản trong app (có lời đồng bộ) và
 * một bản khác trên trang songbook.
 */
function albumVersions(song: Song, mainLabel: string, other: Alt): Song {
  return {
    ...song,
    versions: [
      { label: mainLabel, audioSrc: song.audioSrc, durationMs: song.durationMs, synced: true },
      alt(other),
    ],
  };
}

/** Bài phát trực tuyến có hai phiên bản; bản đầu là bản mặc định */
function twoVersions(versions: [Alt, Alt]): Partial<RawSong> {
  return { versions: versions.map(alt), audioSrc: versions[0][1] };
}

const sb = (file: string) => `${SONGBOOK}/audio/${file}`;
const ALT: Record<string, [string, Alt]> = {
  "je-voudrais-te-parler": ["Bản gốc", ["Bản phối OR", sb("track01-or.mp3"), "5:07"]],
  "la-lampe-brule-encore": ["Bản gốc", ["Bản v2", sb("track02-v2.mp3"), "5:40"]],
  "the-lamp-still-burns": ["Bản gốc", ["Bản v2", sb("track03-v2.mp3"), "1:59"]],
  "26-nam-sau": ["Bản 2026", ["Bản thu 2024", sb("track04-hai-muoi-sau-nam-sau.mp3"), "5:24"]],
  "a-fathers-song": ["English", ["Tiếng Việt", sb("track05-father-song-vi.mp3"), "5:52"]],
  "je-mappelle-huong": ["Bản dài", ["Bản ngắn", sb("track05.mp3"), "5:03"]],
  "le-ciel-que-tu-nas-jamais-quitte": [
    "Bản chính",
    ["Le ciel que tu gardes", sb("le-ciel-que-tu-gardes.mp3"), "5:54"],
  ],
};

/* ── Je m'appelle Hương ──────────────────────────────────────────────── */

const HUONG: Collection = {
  link: { label: "jemappellehuong.com", url: "https://jemappellehuong.com/" },
  doi: "10.5281/zenodo.22003853",
  id: "huong",
  short: "La Maison de Madame Hương",
  name: "La Maison de Madame Hương",
  desc: "Album «La lampe, le fleuve et les couleurs» và các đĩa đơn",
  color: "var(--accent)",
  art: "art/music-cover-ba-cong-con.webp",
  songs: [
    ...SONGS.map((song) => {
      const a = ALT[song.id];
      return a ? albumVersions(song, a[0], a[1]) : song;
    }),
    extra(
      "nha-van-sang-den",
      8,
      "Nhà vẫn sáng đèn",
      "Tiếng Việt · viết thêm sau album",
      `${SONGBOOK}/audio/nha-van-sang-den.mp3`,
      "7:19",
      { coverSrc: "art/ba-cong-con-tren-vai.webp", accent: "#3f6f68" },
    ),
    extra(
      "returning-to-shore",
      9,
      "Returning to Shore · Trở về bờ",
      "Đĩa đơn · Việt · Anh",
      sb("tro-ve-bo-4.mp3"),
      "4:16",
      {
        accent: "#3f6f68",
        coverSrc: "art/tro-ve-bo-dat-set.webp",
        ...twoVersions([
          ["Tiếng Việt", sb("tro-ve-bo-4.mp3"), "4:16"],
          ["English", sb("tro-ve-bo-5.mp3"), "3:58"],
        ]),
      },
    ),

    // Đĩa đơn có lời chạy theo nhạc (mốc lấy từ MV) — xem tệp bài hát.
    compile(nhanhXuanSong),

    // Đĩa đơn 13/12/2026, lời chạy theo nhạc (mốc do máy dò) — xem tệp bài hát.
    compile(harborLightSong),

    // Bài chủ đề «Hương Station» 22/12/2026, lời chạy theo nhạc (mốc do máy dò) — xem tệp bài hát.
    compile(huongStationSong),

    // Bài hát đón năm mới 29/12/2026, lời ba thứ tiếng chạy theo nhạc (mốc do máy dò) — xem tệp bài hát.
    compile(binhMinhSong),
  ],
  videos: [
    {
      id: "nha-van-sang-den-mv",
      title: "Nhà vẫn sáng đèn",
      meta: "MV · YouTube",
      duration: "7:19",
      youtube: "Hr70nStSOMs",
      poster: "art/ba-cong-con-tren-vai.webp",
    },
    {
      id: "tro-ve-bo-dat-set",
      title: "Trở về bờ",
      meta: "MV đất sét 3D · Tiếng Việt",
      duration: "4:16",
      youtube: "YQceFyelLMg",
      poster: "video/tro-ve-bo-dat-set.webp",
    },
    {
      id: "returning-to-shore-dat-set",
      title: "Returning to Shore",
      meta: "MV đất sét 3D · English",
      duration: "3:58",
      youtube: "hkUvU0YbwDA",
      poster: "video/returning-to-shore-dat-set.webp",
    },
    {
      id: "nhanh-xuan-ben-cua-so-mv",
      title: "Nhành xuân bên cửa sổ",
      meta: "MV · Tiếng Việt · Tiếng Pháp",
      duration: "5:20",
      youtube: "bmbKmAPY7zU",
      poster: "video/nhanh-xuan-ben-cua-so.webp",
    },
    {
      // MV lời bài hát (bản dựng lại 14/12/2026): Hương qua sáu chặng của hành trình vũ trụ ở jemappellehuong.com, nhiều dáng (chèo xuồng, ôm sen sáng, đi trên sông đá, đàn nguyệt).
      id: "harbor-light-mv",
      title: "Harbor Light",
      meta: "Lyric video · Tiếng Việt · English",
      duration: "4:53",
      youtube: "YhyTFVFCXOs",
      poster: "video/harbor-light.webp",
    },
    {
      // MV lời bài hát đăng ngày 24/12/2026: từ ngôi nhà ven sông sen, Hương chèo xuồng rồi bay lên trạm vũ trụ, trở về dòng sông ở câu cuối.
      id: "la-maison-de-madame-huong-mv",
      title: "La Maison de Madame Hương",
      meta: "Lyric video · English · Tiếng Việt · Français",
      duration: "6:28",
      youtube: "yBs_iV63jxA",
      poster: "art/la-maison-de-madame-huong-cover.webp",
    },
  ],
};

/* ── BizOn ───────────────────────────────────────────────────────────── */

const bza = (file: string) => `${BIZON}/audio/${file}.mp3`;

const bz = (
  id: string,
  n: number,
  title: string,
  meta: string,
  file: string,
  duration?: string,
  versions?: [Alt, Alt],
) =>
  extra(
    `bizon-${id}`,
    n,
    title,
    meta,
    bza(file),
    duration,
    versions ? twoVersions(versions) : {},
  );

const BIZON_COLLECTION: Collection = {
  link: { label: "bizonland.com", url: "https://bizonland.com/" },
  doi: "10.5281/zenodo.23325489",
  id: "bizon",
  short: "BizOnland",
  name: "BizOnland",
  desc: "Bài hát của các game mô phỏng kinh doanh",
  color: "var(--accent-2)",
  art: "art/bizonland-rong-ban-do.webp",
  songs: [
    bz("lesprit-du-mekong", 1, "BizOn – L’Esprit du Mékong", "Bài hát chính · Pháp · Anh · Việt", "bizon-lesprit-du-mekong", "5:13"),
    bz("huong-on-return", 2, "Hương on Return", "Bài hát chính đầu tiên", "huong-on-return", "2:30", [
      ["Bản gốc", bza("huong-on-return"), "2:30"],
      ["Remix", bza("huong-on-return-remix"), "2:29"],
    ]),
    bz("golden-silt", 3, "Journey on the Golden Silt", "Nhạc nền Bến Phù Sa · Anh · Pháp · Việt", "golden-silt-journey-ben-phu-sa", "4:18", [
      ["Bản đầy đủ", bza("golden-silt-journey-ben-phu-sa"), "4:18"],
      ["Bản gốc", bza("journey-golden-silt"), "3:00"],
    ]),
    bz("sans-frontieres", 4, "Je m'appelle Hương sans frontières", "Hộ Chiếu Thương Hiệu · Việt · Anh", "huong-and-the-world", "2:05", [
      ["Tiếng Việt", bza("huong-and-the-world"), "2:05"],
      ["English", bza("huong-and-the-world-en"), "2:13"],
    ]),
    bz("ben-phu-sa", 5, "Bến Phù Sa", "Song ca tiếng Việt", "bai-hat-ben-phu-sa", "5:49"),
    bz("doi-phu-sa", 6, "Đội Phù Sa", "Anthem đội chơi", "doi-phu-sa", "3:07", [
      ["Bản gốc", bza("doi-phu-sa"), "3:07"],
      ["Remix", bza("doi-phu-sa-remix"), "3:01"],
    ]),
    bz("brand-passport", 7, "Brand Passport", "Nhạc chủ đề Hộ Chiếu Thương Hiệu", "brand-passport", "2:52", [
      ["Brand Passport", bza("brand-passport"), "2:52"],
      ["English · Stamps Beyond Borders", bza("stamps-beyond-borders"), "3:03"],
    ]),
    bz("ho-chieu-to-khuc", 8, "Việt Nam ra thế giới", "Tổ khúc Hộ Chiếu Thương Hiệu · Phần III", "ho-chieu-p3-viet-nam-ra-the-gioi", "5:09", [
      ["Tiếng Việt", bza("ho-chieu-p3-viet-nam-ra-the-gioi"), "5:09"],
      ["English", bza("ho-chieu-p3-en-remix2"), "5:33"],
    ]),
    bz("bat-nghiep", 9, "Bật Nghiệp", "Nhạc chủ đề game", "bat-nghiep-co-loi", "3:23", [
      ["Tiếng Việt", bza("bat-nghiep-co-loi"), "3:23"],
      ["Anh · Việt · Mekong Sunfire", bza("bat-nghiep-mekong-sunfire-1"), "4:26"],
    ]),
    bz("viet-nam-trong-tim", 10, "Việt Nam Trong Tim", "Tiếng Việt", "viet-nam-trong-tim", "2:36"),
    bz("vua-du-de-bay-cao", 11, "Vừa Đủ Để Bay Cao", "Bản thu có lời", "vua-du-de-bay-cao", "3:22"),
    bz("and-the-world-say-hello", 12, "And The World Say Hello!", "Bản thu có lời", "and-the-world-say-hello", "2:23"),
    bz("mekong-compass", 13, "Mekong Compass", "Bản thu có lời", "mekong-compass", "2:48"),
    bz("theme", 14, "BizOn Theme", "Không lời", "bizon-theme", "3:01"),
    bz("huong-ngot-phu-sa", 15, "Hương Ngọt Phù Sa", "Nhạc nền Hộ Chiếu Sầu Riêng", "huong-ngot-phu-sa", "6:54"),
    bz("huong-ngot-que-minh", 16, "Hương Ngọt Quê Mình", "Nhạc nền Hộ Chiếu Sầu Riêng", "huong-ngot-que-minh", "7:22"),
    bz("durian-passport", 17, "Durian Passport", "Anthem · tiếng Anh", "durian-passport", "5:48"),
    {
      ...bz("fijord-moonlight", 18, "Ngọn hải đăng soi đường", "Tri ân 20.11 · Song ca · Việt · Anh", "bizonland-the-northern-shield", "4:23", [
        ["Tiếng Việt · The Northern Shield", bza("bizonland-the-northern-shield"), "4:23"],
        ["English · Southern Horizons", bza("southern-horizons"), "4:19"],
      ]),
      // Ảnh bìa MV đất sét 3D «Southern Horizons · The Guiding Light»
      coverSrc: "art/ngon-hai-dang-southern-horizons.webp",
    },
    // Lời chạy theo nhạc; DOI của «BizOn Bật Nghiệp» theo mô tả của tác giả
    compile({ ...symphonySong, doi: "10.5281/zenodo.21592241" }),
  ],
  videos: [
    {
      id: "bizon-mv-lesprit",
      title: "BizOn – L’Esprit du Mékong",
      // 22/12/2026: bản cũ (ANzsAz6Nmyo) không còn trên YouTube; thay bằng lyric video tác giả đăng lại.
      meta: "Lyric video · YouTube",
      youtube: "ykoC-XIfEGo",
      poster: `https://i.ytimg.com/vi/ykoC-XIfEGo/hqdefault.jpg`,
    },
    {
      id: "bizon-mv-mekong-sunfire",
      title: "Mekong Sunfire",
      meta: "MV · YouTube",
      duration: "3:45",
      youtube: "TjZU6_upFao",
      poster: `https://i.ytimg.com/vi/TjZU6_upFao/hqdefault.jpg`,
    },
    {
      id: "bizon-mv-thap-den",
      title: "Thắp đèn bên sông",
      meta: "MV · YouTube",
      duration: "5:06",
      youtube: "9zsvwnhBMgQ",
      poster: `https://i.ytimg.com/vi/9zsvwnhBMgQ/hqdefault.jpg`,
    },
    {
      id: "bizon-ben-phu-sa-3d",
      title: "Bến Phù Sa (hoạt hình 3D)",
      meta: "MV hoạt hình 3D · YouTube",
      duration: "6:11",
      youtube: "LoIQxNs9ROo",
      poster: `https://i.ytimg.com/vi/LoIQxNs9ROo/hqdefault.jpg`,
    },
    {
      id: "bizon-mv-huong-ngot-phu-sa",
      title: "Hương Ngọt Phù Sa",
      meta: "MV · YouTube",
      duration: "7:04",
      youtube: "6FgAuEhTZqw",
      poster: `https://i.ytimg.com/vi/6FgAuEhTZqw/hqdefault.jpg`,
    },
    {
      id: "bizon-mv-durian-passport",
      title: "Durian Passport",
      meta: "Lyric video 3D · YouTube",
      duration: "5:49",
      youtube: "4Y07yX8BARU",
      poster: `https://i.ytimg.com/vi/4Y07yX8BARU/hqdefault.jpg`,
    },
    {
      id: "bizon-mv-vietnam-to-the-world",
      title: "Brand Passport – Vietnam to the World",
      meta: "MV thế giới thu nhỏ 3D · YouTube",
      duration: "5:34",
      youtube: "Huf5fw858iQ",
      poster: `https://i.ytimg.com/vi/Huf5fw858iQ/hqdefault.jpg`,
    },
    {
      id: "bizon-mv-northern-shield",
      title: "Ngọn hải đăng soi đường (The Northern Shield)",
      meta: "MV · Tri ân 20.11 · YouTube",
      duration: "4:26",
      youtube: "8yottDb7Bg0",
      poster: `https://i.ytimg.com/vi/8yottDb7Bg0/hqdefault.jpg`,
    },
    {
      id: "bizon-mv-southern-horizons",
      title: "Ngọn hải đăng soi đường (Southern Horizons)",
      meta: "MV đất sét 3D · Anh · Pháp · Tri ân 20.11 · YouTube",
      duration: "4:20",
      youtube: "7terx4NQUU4",
      poster: "video/southern-horizons.webp",
    },
    {
      id: "bizon-mv-the-symphony-of-decisions",
      title: "The Symphony of Decisions · BizOn Land Anthem",
      meta: "MV 3D · Bến BizOn 3D · Anh · Việt · YouTube",
      duration: "4:04",
      youtube: "DHpSuNHmZEM",
      poster: "video/the-symphony-of-decisions.webp",
    },
  ],
};

/* ── M-AIDA ──────────────────────────────────────────────────────────── */

const MAIDA: Collection = {
  doi: "10.5281/zenodo.21850575",
  id: "maida",
  short: "M-AIDA",
  name: "M-AIDA",
  desc: "Nhạc nền của M-AIDA 8.0",
  color: "#946a1f",
  songs: [
    extra(
      "maida-heartbeat",
      1,
      "The Heartbeat of M-AIDA",
      "Anh · Pháp · Việt",
      `${SONGBOOK}/audio/maida-heartbeat-of-maida.mp3`,
      "5:06",
    ),
    extra(
      "maida-preuves",
      2,
      "M-AIDA · Que les preuves décident",
      "Anh · Pháp · Việt",
      `${SONGBOOK}/audio/maida-que-les-preuves-decident.mp3`,
      "4:22",
    ),
  ],
  videos: [],
};

/* ── Tra cứu ─────────────────────────────────────────────────────────── */

/* ── Game sử Việt ───────────────────────────────────────────────────── */
/* Nhạc của các game trên «Cổng Trò Chơi Sử Việt» (Vietnamese History Game
   Portal, repo Vietnamese-History-Games, tên cũ ThuyHuong_Digital-2026-Games), mỗi game một album. Tệp nhạc
   và ảnh phát thẳng từ GitHub Pages của repo game. */

const GAMES_SITE = "https://games.jemappellehuong.com";

const vanDon = compile(vanDonSong);
const bacHai = compile(bacHaiSong);
const chanTroi = compile(chanTroiSong);
const nuocNam = compile(nuocNamSong);

const SUVIET: Collection = {
  id: "suviet",
  short: "Vietnamese History Game Portal",
  name: "Vietnamese History Game Portal",
  desc: "Nhạc của các game trên Cổng Trò Chơi Sử Việt, mỗi game một album",
  color: "#2f6f8f",
  art: "art/suviet-ha-long.webp",
  link: { label: "Cổng Trò Chơi Sử Việt", url: `${GAMES_SITE}/` },
  doi: "10.5281/zenodo.21850564",
  albums: [
    {
      id: "van-don",
      title: "Van Don – Vietnam’s First Trading Port",
      link: { label: "Chơi game Vân Đồn 3D", url: `${GAMES_SITE}/van-don-3d/` },
      songIds: [vanDon.id],
    },
    {
      id: "bac-hai-dao",
      title: "Bac Hai Dao – Pirates of the Gulf of Tonkin",
      link: { label: "Chơi game Bắc Hải Đảo", url: `${GAMES_SITE}/bac-hai-dao/` },
      songIds: [bacHai.id],
    },
    {
      id: "chung",
      title: "Van Don & Bac Hai Dao – A Shared Song",
      link: { label: "Cổng Trò Chơi Sử Việt", url: `${GAMES_SITE}/` },
      songIds: [chanTroi.id],
    },
    {
      id: "cong-game",
      title: "Vietnamese History Game Portal – Portal Song",
      link: { label: "Cổng Trò Chơi Sử Việt", url: `${GAMES_SITE}/` },
      songIds: [nuocNam.id],
    },
  ],
  songs: [vanDon, bacHai, chanTroi, nuocNam],
  videos: [
    {
      id: "van-don-lyric-video",
      title: "Vân Đồn – Tiếng vọng non sông",
      meta: "Lyric video · Van Don – Vietnam’s First Trading Port · YouTube",
      youtube: "RaACW3fvrQM",
      poster: "https://i.ytimg.com/vi/RaACW3fvrQM/hqdefault.jpg",
    },
    {
      id: "bac-hai-dao-mv",
      title: "Theo cánh buồm quê hương (Following the Sails of Home)",
      meta: "MV · Bac Hai Dao – Pirates of the Gulf of Tonkin · YouTube",
      youtube: "36X6H42gkHY",
      poster: "https://i.ytimg.com/vi/36X6H42gkHY/hqdefault.jpg",
    },
    {
      id: "trong-toi-co-mot-nuoc-nam-mv",
      title: "Trong tôi có một nước Nam (A Homeland Within Me)",
      meta: "MV 3D · YouTube",
      youtube: "if4-UFUJGiQ",
      poster: "https://i.ytimg.com/vi/if4-UFUJGiQ/hqdefault.jpg",
    },
    {
      id: "trong-toi-co-mot-nuoc-nam-demo",
      title: "Trong tôi có một nước Nam (Bản demo)",
      meta: "Video demo · Trích đoạn · YouTube",
      duration: "1:53",
      youtube: "ozqctDsUfl0",
      poster: "https://i.ytimg.com/vi/ozqctDsUfl0/hqdefault.jpg",
    },
    {
      id: "nguoi-trao-ta-chan-troi-mv",
      title: "Người trao ta chân trời (Those Who Gave Us the Horizon)",
      meta: "MV 3D · YouTube",
      youtube: "4ltivmM8B34",
      poster: "https://i.ytimg.com/vi/4ltivmM8B34/hqdefault.jpg",
    },
    {
      id: "nguoi-trao-ta-chan-troi-co-trang",
      title: "Người trao ta chân trời (Bản cổ trang)",
      meta: "MV cổ trang · Vân Đồn · Bắc Hải Đảo · YouTube",
      youtube: "SyNhvR19qNQ",
      poster: "https://i.ytimg.com/vi/SyNhvR19qNQ/hqdefault.jpg",
    },
  ],
};

/* ── Trường Kinh tế, Đại học Cần Thơ ─────────────────────────────────── */

/**
 * Bài hát của Trường Kinh tế, Đại học Cần Thơ, hai thứ tiếng — từ phần mềm
 * «We Create Tomorrow» (Phan Anh Tú, Đỗ Thùy Hương; thuyhuongctu/we-create-tomorrow).
 */
const KINHTE: Collection = {
  id: "kinhte",
  short: "We Create Tomorrow",
  name: "We Create Tomorrow",
  desc: "Bài hát Trường Kinh tế, Đại học Cần Thơ, tiếng Việt và tiếng Anh",
  color: "#1f5f8b",
  art: "art/kinhte-art.webp",
  link: { label: "We Create Tomorrow", url: "https://wct.jemappellehuong.com/" },
  doi: "10.5281/zenodo.22080061",
  songs: [
    compile({ ...cungDiSong, coverSrc: "art/kinhte-cover.webp" }),
    compile({ ...tomorrowSong, coverSrc: "art/kinhte-cover.webp" }),
  ],
  videos: [],
};

/* ── Gravity Lab ─────────────────────────────────────────────────────── */

/**
 * Bài hát chủ đề của Gravity Lab, hai thứ tiếng — từ kho thuyhuongctu/Gravity-Lab
 * (Phan Anh Tú, Đỗ Thùy Hương). Lời chạy theo nhạc; nhạc phát từ trang của Gravity Lab.
 */
const GRAVITY: Collection = {
  id: "gravity",
  short: "Gravity Lab",
  name: "Gravity Lab",
  desc: "Bài hát chủ đề của Gravity Lab, tiếng Việt và tiếng Anh",
  color: "#23606b",
  art: "art/gravity-lab-apple-compass.webp",
  link: { label: "Gravity Lab", url: "https://gravity.bizonland.com/" },
  doi: "10.5281/zenodo.23307832",
  songs: [compile(gravityViSong), compile(gravityEnSong)],
  videos: [],
};

export const COLLECTIONS: Collection[] = [HUONG, BIZON_COLLECTION, MAIDA, SUVIET, KINHTE, GRAVITY];

export const COLLECTION_BY_ID = Object.fromEntries(
  COLLECTIONS.map((c) => [c.id, c]),
) as Record<CollectionId, Collection>;

export const ALL_SONGS: Song[] = COLLECTIONS.flatMap((c) => c.songs);

export const SONG_INDEX: Record<string, Song> = Object.fromEntries(
  ALL_SONGS.map((s) => [s.id, s]),
);

const COLLECTION_OF_SONG: Record<string, CollectionId> = Object.fromEntries(
  COLLECTIONS.flatMap((c) => c.songs.map((s) => [s.id, c.id] as const)),
);

/** Bộ sưu tập chứa bài này */
export function collectionOf(songId: string): Collection {
  return COLLECTION_BY_ID[COLLECTION_OF_SONG[songId] ?? "huong"];
}

export const TOTAL_SONGS = ALL_SONGS.length;
export const TOTAL_VIDEOS = COLLECTIONS.reduce((n, c) => n + c.videos.length, 0);
