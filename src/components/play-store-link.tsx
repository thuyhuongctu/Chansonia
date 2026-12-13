import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Trang của Chansonia trên Google Play (CH Play) */
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.jemappellehuong.songbook";

/** Đang chạy trong app Android (Capacitor) thì không cần mời tải app nữa */
function inNativeApp(): boolean {
  const cap = (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
  return Boolean(cap?.isNativePlatform?.());
}

/** Biểu tượng tam giác Google Play (vẽ bằng SVG, không tải ảnh ngoài) */
function PlayMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="#00d4ff" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1Z" />
      <path fill="#00f076" d="m16.7 8.7-3.3 3.3-9.8-9.7c.3-.2.8-.2 1.2 0l11.9 6.4Z" />
      <path fill="#ff3a44" d="m16.7 15.3-11.9 6.4c-.4.2-.9.2-1.2 0l9.8-9.7 3.3 3.3Z" />
      <path fill="#ffd500" d="M20.4 12c0 .5-.3 1-.8 1.2l-2.9 2.1-3.3-3.3 3.3-3.3 2.9 2.1c.5.2.8.7.8 1.2Z" />
    </svg>
  );
}

/**
 * Nút «Tải app trên Google Play». Ẩn khi người nghe đang mở chính app Android.
 * `variant="row"` cho màn hình Cài đặt, `"pill"` cho cuối danh sách thư viện.
 */
export function PlayStoreLink({ variant = "pill", className }: { variant?: "pill" | "row"; className?: string }) {
  const { t } = useT();
  if (inNativeApp()) return null;
  if (variant === "row") {
    return (
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noreferrer noopener"
        data-play-store
        className={cn(
          "press flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3",
          className,
        )}
      >
        <PlayMark className="size-7 shrink-0" />
        <span className="min-w-0 flex-1">
          <span className="block font-sans text-sm font-semibold text-ink">{t("Tải app trên Google Play")}</span>
          <span className="block font-sans text-xs text-muted">{t("Cài Chansonia lên điện thoại Android")}</span>
        </span>
      </a>
    );
  }
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noreferrer noopener"
      data-play-store
      className={cn(
        "press mx-auto mt-3 flex h-11 w-fit items-center gap-2 rounded-full bg-ink px-4 font-sans text-[13px] font-semibold text-paper",
        className,
      )}
    >
      <PlayMark className="size-4" />
      {t("Tải app trên Google Play")}
    </a>
  );
}
