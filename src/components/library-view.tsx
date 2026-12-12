import { Fragment, useMemo } from "react";
import { ArrowUpRight, Film, Heart, Music2, Play, Search, Shuffle, UserRound, X } from "lucide-react";
import { SongMenuButton } from "@/components/song-menu";
import { MineView } from "@/components/mine-view";
import { CollectionLinks } from "@/components/collection-links";
import { ARTIST } from "@/lib/artist";
import { Tilt } from "@/components/depth";
import { formatTime, songMeta, type Song } from "@/lib/catalog";
import {
  COLLECTIONS,
  COLLECTION_BY_ID,
  SONG_INDEX,
  collectionOf,
  type Collection,
  type Video,
} from "@/lib/library";
import { usePlayer } from "@/lib/player-store";
import { cn, normalizeVi } from "@/lib/utils";
import { translateData, useT } from "@/lib/i18n";
import { isNew, newIds } from "@/lib/new-releases";
import { PlayStoreLink } from "@/components/play-store-link";

/** Phần chữ tìm được của mỗi bài: tên, dòng phụ và cả lời hát (nếu có). */
const SONG_TEXT = new Map<string, string>(
  COLLECTIONS.flatMap((c) =>
    c.songs.map((s) => [
      s.id,
      normalizeVi(
        [
          s.title,
          songMeta(s),
          // Tìm được cả bằng tiếng Anh và tiếng Pháp ("French", "anglais"…)
          translateData("en", songMeta(s)),
          translateData("fr", songMeta(s)),
          s.subtitle,
          s.lines.map((l) => l.words.map((w) => w.text).join(" ")).join("\n"),
        ].join("\n")
      ),
    ])
  )
);

const videoText = (v: Video) =>
  normalizeVi(
    [v.title, v.meta, translateData("en", v.title), translateData("en", v.meta), translateData("fr", v.meta)].join("\n"),
  );

/**
 * Thư viện — ba bộ sưu tập (La Maison de Madame Hương · BizOnland · M-AIDA), mỗi bộ có Bài hát và
 * Video. Trên điện thoại là một cột: nút chọn bộ sưu tập, tên bộ, ô tìm kiếm,
 * công tắc Bài hát/Video rồi danh sách. Trên máy tính thêm cột trái 360px giới
 * thiệu bộ sưu tập.
 */
export function LibraryView() {
  const collectionId = usePlayer((s) => s.collectionId);
  const tab = usePlayer((s) => s.libraryTab);
  const query = usePlayer((s) => s.query);
  const setQuery = usePlayer((s) => s.setQuery);
  const favorites = usePlayer((s) => s.favorites);
  const { t } = useT();

  const col = COLLECTION_BY_ID[collectionId];
  const needle = normalizeVi(query.trim());

  const songs = useMemo(
    () =>
      col.songs
        .map((song, index) => ({ song, index }))
        .filter(
          ({ song }) =>
            !needle || (SONG_TEXT.get(song.id) ?? "").includes(needle)
        ),
    [col, needle]
  );
  const videos = useMemo(
    () => col.videos.filter((v) => !needle || videoText(v).includes(needle)),
    [col, needle]
  );

  // Đang tìm thì cho thấy cả bài khớp ở hai bộ sưu tập còn lại.
  const elsewhere = useMemo(
    () =>
      !needle
        ? []
        : COLLECTIONS.filter((c) => c.id !== col.id).flatMap((c) =>
            c.songs
              .map((song, index) => ({ song, index }))
              .filter(({ song }) => (SONG_TEXT.get(song.id) ?? "").includes(needle)),
          ),
    [col, needle],
  );

  // Yêu thích: gom từ cả ba bộ sưu tập, bài đánh dấu gần nhất lên đầu.
  const liked = useMemo(
    () =>
      favorites
        .map((id) => SONG_INDEX[id])
        .filter(Boolean)
        .filter((song) => !needle || (SONG_TEXT.get(song.id) ?? "").includes(needle))
        .map((song) => ({ song, index: collectionOf(song.id).songs.indexOf(song) })),
    [favorites, needle],
  );

  const empty =
    tab === "mine"
      ? false
      : tab === "songs" ? songs.length === 0 && elsewhere.length === 0 : tab === "videos" ? videos.length === 0 : liked.length === 0;

  return (
    <div className="view-enter mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col lg:grid lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-8 lg:px-6 lg:pb-4">
      <CollectionPanel col={col} />

      <section className="flex min-h-0 flex-1 flex-col" aria-label={col.name}>
        <CollectionTabs />

        <div
          className="min-h-0 flex-1 overflow-y-auto px-4 pt-1 pb-2 lg:px-0"
          data-library-list
        >
          {tab === "songs" || tab === "videos" ? <AlbumHero col={col} /> : null}
          {tab === "favorites" && liked.length ? (
            <div className="flex gap-2 pt-3 lg:hidden" data-favorites-actions>
              <PlayAllButton withLabel />
              <ShuffleToggle withLabel />
            </div>
          ) : null}
          <div className="flex flex-col gap-2 pt-2.5 pb-1">
            <label className="flex h-11 items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 focus-within:border-accent">
              <Search className="size-4 shrink-0 text-subtle" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("Tìm tên bài…")}
                aria-label={t("Tìm trong bộ sưu tập")}
                className="min-w-0 flex-1 bg-transparent font-sans text-sm text-ink outline-none placeholder:text-subtle"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={t("Xoá từ khoá")}
                  className="press -mr-1.5 flex size-8 items-center justify-center rounded-full text-subtle hover:text-ink"
                >
                  <X className="size-4" />
                </button>
              ) : null}
            </label>
          </div>
          {tab === "mine" ? (
            <MineView />
          ) : tab === "songs"
            ? (
                <>
                  {!needle ? <NewShelf /> : null}
                  {col.albums
                    ? col.albums.map((album) => {
                        const rows = songs.filter(({ song }) => album.songIds.includes(song.id));
                        if (!rows.length) return null;
                        return (
                          <Fragment key={album.id}>
                            <AlbumHeader title={album.title} link={album.link} count={rows.length} />
                            {rows.map(({ song }) => (
                              <SongRow key={song.id} song={song} index={album.songIds.indexOf(song.id)} />
                            ))}
                          </Fragment>
                        );
                      })
                    : songs.map(({ song, index }) => (
                        <SongRow key={song.id} song={song} index={index} />
                      ))}
                  {elsewhere.length ? (
                    <section aria-label={t("Ở bộ sưu tập khác")} data-elsewhere>
                      <p className="mt-5 mb-1 font-sans text-[11px] font-bold tracking-[0.18em] text-muted uppercase">
                        {t("Ở bộ sưu tập khác · {n}", { n: elsewhere.length })}
                      </p>
                      {elsewhere.map(({ song, index }) => (
                        <SongRow key={song.id} song={song} index={index} showCollection />
                      ))}
                    </section>
                  ) : null}
                </>
              )
            : tab === "favorites"
              ? liked.map(({ song, index }) => (
                  <SongRow key={song.id} song={song} index={index} showCollection />
                ))
              : videos.map((v) => (
                <VideoRow key={v.id} video={v} collectionId={col.id} />
              ))}

          {empty ? (
            <div className="py-8 text-center">
              <p className="font-display text-base text-muted">
                {query
                  ? t("Không có gì khớp.")
                  : tab === "videos"
                    ? t("Chưa có video.")
                    : tab === "favorites"
                      ? t("Chưa có bài yêu thích. Bấm ♥ ở màn hình nghe để thêm.")
                      : t("Chưa có bài hát.")}
              </p>
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="press mt-3 rounded-full border border-line bg-surface px-4 py-2 font-sans text-xs font-semibold text-ink"
                >
                  {t("Xem lại tất cả")}
                </button>
              ) : null}
            </div>
          ) : null}

          {tab === "songs" || tab === "videos" ? <AboutCollection col={col} /> : null}
          <AboutLink />
          <PlayStoreLink />
          <DoiLink />
        </div>

        <ContentNav />
      </section>
    </div>
  );
}

/** Ảnh bìa dự phòng cho bộ sưu tập chưa có ảnh riêng */
const CARD_ART: Partial<Record<Collection["id"], string>> = {
  maida: "https://jemappellehuong.com/assets/img/maida-film-poster.webp",
};

/**
 * Thẻ chọn bộ sưu tập: ảnh bìa nhỏ, tên đầy đủ (xuống dòng thay vì bị cắt) và
 * số bài, như hàng «album» ở trang chủ các app nhạc quốc tế. Thẻ đang chọn có
 * viền màu riêng của bộ đó.
 */
function CollectionTabs() {
  const collectionId = usePlayer((s) => s.collectionId);
  const setCollection = usePlayer((s) => s.setCollection);
  const { t } = useT();
  return (
    <div
      className="no-scrollbar flex snap-x gap-2 overflow-x-auto px-4 pt-1 pb-1 lg:px-0"
      role="tablist"
      aria-label={t("Bộ sưu tập")}
      data-collection-cards
    >
      {COLLECTIONS.map((c) => {
        const on = c.id === collectionId;
        const art = c.art ?? CARD_ART[c.id];
        return (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={on}
            aria-label={c.short}
            onClick={(e) => {
              setCollection(c.id);
              e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
            }}
            className={cn(
              "press flex w-44 shrink-0 snap-start items-center gap-2.5 rounded-2xl border bg-surface p-1.5 pr-3 text-left",
              on ? "shadow-song" : "border-line hover:border-subtle"
            )}
            style={on ? { borderColor: c.color, boxShadow: `inset 0 0 0 1px ${c.color}` } : undefined}
          >
            <span
              className="size-11 shrink-0 overflow-hidden rounded-xl"
              style={{ background: c.color }}
              aria-hidden
            >
              {art ? <img src={art} alt="" loading="lazy" className="size-full object-cover" /> : null}
            </span>
            <span className="min-w-0 flex-1">
              <span
                className={cn(
                  "line-clamp-2 font-sans text-[13px] leading-tight font-semibold",
                  on ? "text-ink" : "text-muted"
                )}
              >
                {c.short}
              </span>
              <span className="mt-0.5 block font-sans text-[11px] text-subtle">
                {t("{n} bài", { n: c.songs.length })}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Thanh điều hướng dưới: Bài hát · Video · Yêu thích · Của tôi, mỗi mục một
 * biểu tượng và nhãn ngắn, như thanh tab của các app nhạc trên điện thoại.
 * Tên đọc cho trình đọc màn hình vẫn kèm số lượng.
 */
function ContentNav() {
  const collectionId = usePlayer((s) => s.collectionId);
  const tab = usePlayer((s) => s.libraryTab);
  const setTab = usePlayer((s) => s.setLibraryTab);
  const favorites = usePlayer((s) => s.favorites);
  const { t } = useT();
  const col = COLLECTION_BY_ID[collectionId];
  const items = [
    ["songs", Music2, t("Bài hát"), t("Bài hát · {n}", { n: col.songs.length }), col.songs.length],
    ["videos", Film, t("Video"), t("Video · {n}", { n: col.videos.length }), col.videos.length],
    ["favorites", Heart, t("Yêu thích"), t("Yêu thích · {n}", { n: favorites.length }), favorites.length],
    ["mine", UserRound, t("Của tôi"), t("Của tôi"), null],
  ] as const;
  return (
    <nav
      className="border-t border-line bg-paper/95 px-2 backdrop-blur lg:mt-2 lg:rounded-2xl lg:border lg:bg-surface">
      <div className="mx-auto grid max-w-md grid-cols-4" role="tablist" aria-label={t("Loại nội dung")} data-content-nav>
        {items.map(([id, Icon, label, full, n]) => {
          const on = tab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={on}
              aria-label={full}
              onClick={() => setTab(id)}
              className={cn(
                "press relative flex min-h-14 flex-col items-center justify-center gap-0.5 font-sans text-[11px] font-semibold",
                on ? "text-accent" : "text-muted hover:text-ink"
              )}
            >
              <span className="relative">
                <Icon className="size-5" aria-hidden fill={id === "favorites" && on ? "currentColor" : "none"} />
                {n ? (
                  <span
                    className="absolute -top-1.5 left-3.5 min-w-4 rounded-full bg-ink px-1 text-center text-[9px] leading-4 text-paper"
                    aria-hidden
                  >
                    {n}
                  </span>
                ) : null}
              </span>
              {label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/** Nút phát ngẫu nhiên — bật thì bài kế tiếp là một bài bất kỳ khác trong bộ sưu tập */
function ShuffleToggle({ withLabel = false }: { withLabel?: boolean }) {
  const { t } = useT();
  const playOrder = usePlayer((s) => s.playOrder);
  const setPlayOrder = usePlayer((s) => s.setPlayOrder);
  const on = playOrder === "shuffle";
  return (
    <button
      type="button"
      onClick={() => setPlayOrder(on ? "sequential" : "shuffle")}
      aria-pressed={on}
      aria-label={t("Phát ngẫu nhiên")}
      title={t("Phát ngẫu nhiên")}
      className={cn(
        "press flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border font-sans text-sm font-semibold",
        withLabel ? "px-4" : "w-11",
        on
          ? "border-accent bg-accent-soft text-accent"
          : "border-line bg-surface text-muted hover:text-ink"
      )}
    >
      <Shuffle className="size-4" />
      {withLabel ? <span>{t("Ngẫu nhiên")}</span> : null}
    </button>
  );
}

/**
 * Nút «Phát tất cả»: ở mục Bài hát là cả bộ sưu tập (theo thứ tự, hoặc ngẫu
 * nhiên nếu đang bật), ở mục ♥ là toàn bộ bài yêu thích.
 */
function PlayAllButton({ withLabel = false }: { withLabel?: boolean }) {
  const { t } = useT();
  const collectionId = usePlayer((s) => s.collectionId);
  const tab = usePlayer((s) => s.libraryTab);
  const favorites = usePlayer((s) => s.favorites);
  const playCollection = usePlayer((s) => s.playCollection);
  const playList = usePlayer((s) => s.playList);
  const liked = tab === "favorites";
  const disabled = liked ? favorites.length === 0 : COLLECTION_BY_ID[collectionId].songs.length === 0;
  const label = liked ? t("Phát tất cả bài yêu thích") : t("Phát tất cả");
  return (
    <button
      type="button"
      disabled={disabled}
      data-play-all
      onClick={() => void (liked ? playList(favorites) : playCollection(collectionId))}
      aria-label={label}
      title={label}
      className={cn(
        "press flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-accent font-sans text-sm font-semibold text-on-accent shadow-song disabled:opacity-40",
        withLabel ? "px-5" : "w-11",
      )}
    >
      <Play className="size-4 fill-current" />
      {withLabel ? <span>{t("Phát tất cả")}</span> : null}
    </button>
  );
}

/**
 * Đầu trang bộ sưu tập trên điện thoại, kiểu trang album: ảnh bìa lớn, tên,
 * số bài và video, hai nút Phát tất cả và Ngẫu nhiên. Cuộn theo danh sách để
 * nhường chỗ cho các bài khi người nghe kéo xuống.
 */
function AlbumHero({ col }: { col: Collection }) {
  const { t } = useT();
  return (
    <header className="flex flex-col gap-3 pt-3 lg:hidden" data-album-hero>
      <div className="flex items-end gap-4">
        <span
          className="size-32 shrink-0 overflow-hidden rounded-2xl border border-line shadow-song"
          style={{ background: col.color }}
          aria-hidden
        >
          {col.art ? <img src={col.art} alt="" className="size-full object-cover" /> : null}
        </span>
        <div className="min-w-0 pb-1">
          <p
            className="font-sans text-[10px] font-bold tracking-[0.16em] uppercase"
            style={{ color: col.color }}
          >
            {t("{s} bài hát · {v} video", { s: col.songs.length, v: col.videos.length })}
          </p>
          <h2 className="mt-1 font-display text-[22px] leading-tight font-semibold text-ink">{col.name}</h2>
        </div>
      </div>
      <div className="flex gap-2">
        <PlayAllButton withLabel />
        <ShuffleToggle withLabel />
      </div>
    </header>
  );
}

/**
 * «Về bộ sưu tập này» ở cuối danh sách trên điện thoại: mô tả, trang của dự
 * án và mã DOI (trên máy tính các thông tin này nằm ở cột trái).
 */
function AboutCollection({ col }: { col: Collection }) {
  const { t, td } = useT();
  return (
    <section
      aria-label={t("Về bộ sưu tập này")}
      className="mt-6 rounded-2xl border border-line bg-surface px-4 py-3.5 lg:hidden"
      data-about-collection-box
    >
      <h3 className="font-sans text-[11px] font-bold tracking-[0.18em] text-muted uppercase">
        {t("Về bộ sưu tập này")}
      </h3>
      <p className="mt-1.5 font-sans text-sm text-ink">{td(col.desc)}</p>
      <CollectionLinks col={col} className="mt-3" />
    </section>
  );
}

/** Cột trái trên máy tính: ảnh, tên và mô tả bộ sưu tập, nút phát từ đầu */
function CollectionPanel({ col }: { col: Collection }) {
  const { t, td } = useT();
  return (
    <aside className="hidden min-h-0 flex-col overflow-y-auto pt-1 lg:flex">
      <Tilt
        className="relative aspect-[4/3.4] w-full overflow-hidden rounded-2xl border border-line shadow-song"
        style={{
          background: col.art
            ? undefined
            : `radial-gradient(circle at 30% 25%, color-mix(in srgb, ${col.color} 70%, transparent), transparent 65%), linear-gradient(160deg, var(--sunk), var(--surface))`,
        }}
      >
        {col.art ? (
          <img src={col.art} alt="" className="size-full object-cover" />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center font-display text-5xl font-semibold text-ink/70">
            {col.short}
          </span>
        )}
      </Tilt>
      <p
        className="mt-5 font-sans text-[11px] font-bold tracking-[0.18em] uppercase"
        style={{ color: col.color }}
      >
        {t("{s} bài hát · {v} video", { s: col.songs.length, v: col.videos.length })}
      </p>
      <h2 className="mt-1.5 font-display text-[28px] leading-tight font-semibold text-ink">
        {col.name}
      </h2>
      <p className="mt-1.5 font-sans text-sm text-muted">{td(col.desc)}</p>
      <CollectionLinks col={col} className="mt-3" />
      <div className="mt-5 flex gap-2">
        <PlayAllButton withLabel />
        <ShuffleToggle withLabel />
      </div>
    </aside>
  );
}

export function SongRow({
  song,
  index,
  showCollection = false,
}: {
  song: Song;
  index: number;
  showCollection?: boolean;
}) {
  const liked = usePlayer((s) => s.favorites.includes(song.id));
  const { t, td } = useT();
  const songId = usePlayer((s) => s.songId);
  const playing = usePlayer((s) => s.playing);
  const openSong = usePlayer((s) => s.openSong);
  const active = song.id === songId;
  const meta =
    (showCollection ? `${collectionOf(song.id).name} · ` : "") +
    td(songMeta(song)) +
    (song.versions && song.versions.length > 1 ? ` · ${t("2 phiên bản")}` : "") +
    (liked && !showCollection ? " · ♥" : "");

  return (
    <div className="flex items-center border-b border-line" data-row>
    <button
      type="button"
      onClick={() => void openSong(song.id)}
      data-song-id={song.id}
      data-current={active || undefined}
      aria-current={active ? "true" : undefined}
      className="row grid min-w-0 flex-1 grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-3 py-2 text-left"
    >
      <Thumb
        src={song.coverSrc}
        badge={String(index + 1).padStart(2, "0")}
        active={active}
      />
      <span className="min-w-0">
        <span className="flex min-w-0 items-center gap-1.5">
          <span className="truncate font-display text-[15px] leading-tight font-bold text-ink">
            {song.title}
          </span>
          {isNew(song.id) ? <NewBadge /> : null}
        </span>
        <span
          className={cn(
            "block truncate font-sans text-xs",
            active ? "text-accent" : "text-muted"
          )}
        >
          {active ? `${playing ? t("Đang phát") : t("Đã tạm dừng")} · ` : ""}
          {meta}
        </span>
      </span>
      <span className="font-sans text-xs text-subtle tabular-nums">
        {song.durationMs ? formatTime(song.durationMs) : ""}
      </span>
    </button>
    <SongMenuButton song={song} className="-mr-2" />
    </div>
  );
}

function VideoRow({
  video,
  collectionId,
}: {
  video: Video;
  collectionId: Collection["id"];
}) {
  const openVideo = usePlayer((s) => s.openVideo);
  const { td } = useT();
  return (
    <button
      type="button"
      onClick={() => openVideo(collectionId, video.id)}
      data-video-id={video.id}
      className="row grid w-full grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-3 border-b border-line py-2 text-left"
    >
      <Thumb src={video.poster} badge="▶" />
      <span className="min-w-0">
        <span className="flex min-w-0 items-center gap-1.5">
          <span className="truncate font-display text-[15px] leading-tight font-bold text-ink">
            {td(video.title)}
          </span>
          {isNew(video.id) ? <NewBadge /> : null}
        </span>
        <span className="block truncate font-sans text-xs text-muted">
          {td(video.meta)}
        </span>
      </span>
      <span className="font-sans text-xs text-subtle tabular-nums">
        {video.duration ?? ""}
      </span>
    </button>
  );
}

/** Nhãn «Mới» nhỏ cạnh tên bài hay video vừa phát hành */
function NewBadge() {
  const { t } = useT();
  return (
    <span
      className="shrink-0 rounded-full bg-accent px-1.5 py-px font-sans text-[10px] leading-4 font-bold tracking-wide text-on-accent uppercase"
      data-new
    >
      {t("Mới")}
    </span>
  );
}

/**
 * «Mới phát hành»: hàng thẻ cuộn ngang ở đầu danh sách bài, gom bài mới của
 * mọi bộ sưu tập, mới nhất trước. Bấm thẻ là phát.
 */
function NewShelf() {
  const { t } = useT();
  const playSong = usePlayer((s) => s.playSong);
  const songs = newIds()
    .map((id) => SONG_INDEX[id])
    .filter(Boolean);
  if (!songs.length) return null;
  return (
    <section aria-label={t("Mới phát hành")} className="pt-2 pb-3" data-new-shelf>
      <h3 className="mb-2 font-sans text-[11px] font-bold tracking-[0.18em] text-muted uppercase">
        {t("Mới phát hành")}
      </h3>
      <div className="no-scrollbar -mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 lg:mx-0 lg:scroll-px-0 lg:px-0">
        {songs.map((song) => (
          <button
            key={song.id}
            type="button"
            onClick={() => void playSong(song.id)}
            data-new-song={song.id}
            className="press w-28 shrink-0 snap-start text-left"
          >
            <span className="relative block aspect-square overflow-hidden rounded-2xl border border-line bg-sunk shadow-song">
              {song.coverSrc ? (
                <img src={song.coverSrc} alt="" loading="lazy" className="size-full object-cover" />
              ) : null}
              <span className="absolute right-2 bottom-2 flex size-8 items-center justify-center rounded-full bg-accent text-on-accent shadow">
                <Play className="ml-0.5 size-3.5 fill-current" aria-hidden />
              </span>
            </span>
            <span className="mt-1.5 line-clamp-2 block font-display text-[13px] leading-tight font-bold text-ink">
              {song.title}
            </span>
            <span className="block truncate font-sans text-[11px] text-muted">{collectionOf(song.id).short}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

/** Ô ảnh 44×44 — ảnh bìa, hoặc số thứ tự bài trên nền lõm khi chưa có ảnh */
function Thumb({
  src,
  badge,
  active,
}: {
  src?: string;
  badge: string;
  active?: boolean;
}) {
  return (
    <span
      className={cn(
        "flex size-11 items-center justify-center overflow-hidden rounded-[10px] border bg-sunk font-display text-[13px] font-semibold text-subtle",
        active ? "border-accent" : "border-line"
      )}
    >
      {src ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          className="size-full object-cover object-[50%_15%]"
        />
      ) : (
        badge
      )}
    </span>
  );
}

/** Tiêu đề album trong danh sách bài (bộ sưu tập chia theo album) */
function AlbumHeader({ title, link, count }: { title: string; link?: { label: string; url: string }; count: number }) {
  const { t } = useT();
  return (
    <div className="mt-5 mb-1 first:mt-2" data-album={title}>
      <p className="font-sans text-[10px] font-bold tracking-[0.18em] text-muted uppercase">
        {t("Album")} · {count === 1 ? t("1 bài") : t("{n} bài", { n: count })}
      </p>
      <h3 className="mt-0.5 font-display text-base leading-tight font-semibold text-ink">{title}</h3>
      {link ? (
        <a
          href={link.url}
          target="_blank"
          rel="noreferrer noopener"
          className="press mt-1.5 inline-flex h-9 items-center gap-1 rounded-full border border-line bg-surface px-3 font-sans text-xs text-ink hover:border-accent"
        >
          {t(link.label)}
          <ArrowUpRight className="size-3.5 text-muted" aria-hidden />
        </a>
      ) : null}
    </div>
  );
}

/** Lối vào màn hình «Giới thiệu» ở cuối danh sách */
function AboutLink() {
  const { t } = useT();
  const setView = usePlayer((s) => s.setView);
  return (
    <button
      type="button"
      onClick={() => setView("about")}
      className="press mx-auto mt-5 flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 font-sans text-[13px] font-semibold text-ink"
    >
      {t("Giới thiệu Chansonia")}
      <ArrowUpRight className="size-3.5" aria-hidden />
    </button>
  );
}

/** Mã DOI của Chansonia trên Zenodo — để trích dẫn ứng dụng */
function DoiLink() {
  return (
    <a
      href={`https://doi.org/${ARTIST.doi}`}
      target="_blank"
      rel="noreferrer noopener"
      data-doi
      className="press mt-4 mb-2 flex items-center justify-center gap-2 rounded-full py-2 font-sans text-xs text-muted hover:text-ink"
    >
      <span className="rounded-md bg-accent-2 px-1.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-paper">
        DOI
      </span>
      <span className="tabular-nums">{ARTIST.doi}</span>
      <ArrowUpRight className="size-3.5" aria-hidden />
    </a>
  );
}
