import { expect, test } from "@playwright/test";
import {
  collectionTab,
  COUNTS,
  openApp,
  scrollPane,
  SONG_COUNT,
  SONG_ROW,
  songCount,
  VIDEO_ROW,
} from "./helpers";

test.describe("Thư viện", () => {
  test("mở lên là thấy ba bộ sưu tập và danh sách bài của Hương", async ({ page }) => {
    const errors = await openApp(page);

    for (const name of ["La Maison de Madame Hương", "BizOnland", "M-AIDA", "Vietnamese History Game Portal", "We Create Tomorrow"] as const) {
      await expect(collectionTab(page, name)).toBeVisible();
    }
    await expect(collectionTab(page, "La Maison de Madame Hương")).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tab", { name: `Bài hát · ${SONG_COUNT}` })).toBeVisible();
    expect(await songCount(page)).toBe(SONG_COUNT);
    await expect(page.locator(SONG_ROW).first()).toContainText("Je voudrais te parler");
    // Mã DOI của Zenodo có ngay ở trang chính.
    await expect(page.locator("[data-doi]")).toHaveAttribute(
      "href",
      "https://doi.org/10.5281/zenodo.22172794",
    );

    expect(errors).toEqual([]);
  });

  test("có đồng hồ giờ Việt Nam và giờ Pháp, kèm ngày", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-11-11T22:30:00Z"));
    await openApp(page);
    await page.getByRole("button", { name: "Cài đặt" }).click();
    // Mùa đông: Việt Nam UTC+7, Pháp UTC+1.
    await expect(page.locator('[data-clock="vn"]')).toContainText("05:30:00");
    await expect(page.locator('[data-clock="vn"]')).toContainText("12/11");
    await expect(page.locator('[data-clock="fr"]')).toContainText("23:30:00");
    await expect(page.locator('[data-clock="fr"]')).toContainText("11/11");
    await expect(page.locator('[data-clock="vn"]').getByRole("img", { name: "Cờ Việt Nam" })).toBeVisible();
    await expect(page.locator('[data-clock="fr"]').getByRole("img", { name: "Cờ Pháp" })).toBeVisible();
  });

  test("bản đồ Việt Nam chìm dưới nền, không chặn tay bấm", async ({ page }) => {
    await openApp(page);
    const map = page.locator(".map-backdrop");
    await expect(map).toHaveAttribute("aria-hidden", "true");
    await expect(map.locator("svg")).toContainText("Hoàng Sa");
    await expect(map.locator("svg")).toContainText("Trường Sa");
    expect(await map.evaluate((el) => getComputedStyle(el).pointerEvents)).toBe("none");
  });

  test("màn hình chào hiện lúc mở app rồi tự tắt", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("[data-splash]")).toHaveCount(1);
    await expect(page.locator("[data-splash]")).toHaveCount(0, { timeout: 6000 });
  });

  test("ảnh bìa trong danh sách tải về được, không có ảnh hỏng", async ({ page }) => {
    await openApp(page);
    await scrollPane(page, 4000);
    await page.waitForLoadState("networkidle");

    const covers = page.locator(`${SONG_ROW} img`);
    const total = await covers.count();
    expect(total).toBeGreaterThanOrEqual(7);
    for (let i = 0; i < total; i += 1) {
      const img = covers.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), {
          message: `ảnh hỏng: ${await img.getAttribute("src")}`,
        })
        .toBe(true);
    }
  });

  test("đổi bộ sưu tập thì đổi cả danh sách bài và số đếm", async ({ page }) => {
    await openApp(page);

    await collectionTab(page, "BizOnland").click();
    await expect(collectionTab(page, "BizOnland")).toHaveAttribute("aria-selected", "true");
    await expect(page.locator(SONG_ROW)).toHaveCount(COUNTS.bizon.songs);
    await expect(page.getByRole("tab", { name: `Video · ${COUNTS.bizon.videos}` })).toBeVisible();

    await collectionTab(page, "M-AIDA").click();
    await expect(page.locator(SONG_ROW)).toHaveCount(COUNTS.maida.songs);
    // Bộ chưa có video thì nói rõ, không để trống trơn.
    await page.getByRole("tab", { name: "Video · 0" }).click();
    await expect(page.getByText("Chưa có video.")).toBeVisible();
    await page.getByRole("tab", { name: /^Bài hát ·/ }).click();

    await collectionTab(page, "La Maison de Madame Hương").click();
    await expect(page.locator(SONG_ROW)).toHaveCount(COUNTS.huong.songs);
  });

  test("tab Video liệt kê video, mở một video rồi quay lại", async ({ page }) => {
    await openApp(page);
    await collectionTab(page, "BizOnland").click();
    await page.getByRole("tab", { name: /^Video ·/ }).click();
    await expect(page.locator(VIDEO_ROW)).toHaveCount(COUNTS.bizon.videos);

    const title = (await page.locator(`${VIDEO_ROW} span.font-bold`).first().textContent())!;
    await page.locator(VIDEO_ROW).first().click();

    await expect(page.locator("[data-screen-title]")).toHaveText(title);
    await expect(page.getByText("Video khác")).toBeVisible();
    await expect(page.locator(VIDEO_ROW)).toHaveCount(COUNTS.bizon.videos - 1);

    await page.getByRole("button", { name: "Quay lại" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Chansonia" })).toBeVisible();
  });

  test("mở video thì nhạc đang phát tạm dừng", async ({ page }) => {
    await openApp(page);
    await page.getByRole("button", { name: "Phát", exact: true }).click();
    await expect(page.getByRole("button", { name: "Tạm dừng" })).toBeVisible();

    await page.getByRole("tab", { name: /^Video ·/ }).click();
    await page.locator(VIDEO_ROW).first().click();
    await expect(page.getByRole("button", { name: "Phát", exact: true })).toBeVisible();
  });

  test("trang nghệ sĩ có số liệu, DOI và liên kết", async ({ page }) => {
    await openApp(page);

    await page.getByRole("button", { name: "Nghệ sĩ" }).click();
    await expect(page.getByRole("heading", { name: "Je m'appelle Hương" })).toBeVisible();

    const total = Object.values(COUNTS).reduce((n, c) => n + c.songs, 0);
    await expect(page.locator("dl")).toContainText(String(total));
    await expect(page.getByRole("link", { name: /10\.5281\/zenodo\.22172794/ })).toHaveAttribute(
      "href",
      "https://doi.org/10.5281/zenodo.22172794",
    );
    // Trang không còn dẫn tới kho mã GitHub.
    await expect(page.locator('a[href*="github.com"]')).toHaveCount(0);

    await page.getByRole("button", { name: "Quay lại" }).click();
    await expect(page.locator(SONG_ROW).first()).toBeVisible();
  });

  test("mục Ảnh ở trang nghệ sĩ mở ảnh lớn, chuyển ảnh và đóng được", async ({ page }) => {
    await openApp(page);
    await page.getByRole("button", { name: "Nghệ sĩ" }).click();

    const thumbs = page.locator("[data-photos] button");
    await expect(thumbs).toHaveCount(5);
    for (const img of await page.locator("[data-photos] img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }

    await thumbs.first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toContainText("1 / 5");
    await page.getByRole("button", { name: "Ảnh sau" }).click();
    await expect(dialog).toContainText("2 / 5");
    await page.keyboard.press("ArrowLeft");
    await expect(dialog).toContainText("1 / 5");
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
  });

  test("đổi được giữa nền sáng và nền tối", async ({ page }) => {
    await openApp(page);

    const paper = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const sang = await paper();

    await page.getByRole("button", { name: "Cài đặt" }).click();
    await page.locator('[data-theme-option="dark"]').click();
    await expect.poll(paper, { message: "nền phải đổi màu khi bật nền tối" }).not.toBe(sang);

    await page.locator('[data-theme-option="light"]').click();
    await expect.poll(paper).toBe(sang);
  });

  test("bảng màu mặc định là Aqua, chọn được Đất sét và nhớ sau khi tải lại", async ({ page }) => {
    await openApp(page);

    const token = () =>
      page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--paper").trim().toLowerCase());
    const paper = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

    await page.getByRole("button", { name: "Cài đặt" }).click();
    await page.locator('[data-theme-option="light"]').click();
    await expect.poll(token, { message: "nền sáng mặc định phải là giấy Aqua" }).toBe("#f2f9f9");
    await expect(page.locator('[data-palette-option="aqua"]')).toHaveAttribute("aria-pressed", "true");
    const aqua = await paper();

    await page.locator('[data-palette-option="dat-set"]').click();
    await expect.poll(token, { message: "chọn Đất sét thì về giấy kem cũ" }).toBe("#f6f1e7");
    await expect.poll(paper).not.toBe(aqua);
    await expect(page.locator("html")).toHaveAttribute("data-bang-mau", "dat-set");

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-bang-mau", "dat-set");
    await expect.poll(token).toBe("#f6f1e7");

    await page.getByRole("button", { name: "Cài đặt" }).click();
    await page.locator('[data-palette-option="aqua"]').click();
    await expect(page.locator("html")).not.toHaveAttribute("data-bang-mau", /.+/);
    await expect.poll(token).toBe("#f2f9f9");
  });

  test("bộ sưu tập Vân Đồn 3D có bài hát của game, lời chạy theo từng phần", async ({ page }) => {
    await openApp(page);
    // Nhạc phát trực tuyến; ở đây chỉ kiểm giao diện, không cần mạng.
    await page.evaluate(() => {
      HTMLMediaElement.prototype.play = () => Promise.resolve();
    });
    await collectionTab(page, "Vietnamese History Game Portal").click();
    await expect(page.locator(SONG_ROW)).toHaveCount(COUNTS.suviet.songs);
    // Mỗi game một album, một album cho bài chung của hai game, một cho bài của cổng game
    await expect(page.locator("[data-album]")).toHaveText([
      /Van Don – Vietnam’s First Trading Port/,
      /Bac Hai Dao – Pirates of the Gulf of Tonkin/,
      /Van Don & Bac Hai Dao – A Shared Song/,
      /Vietnamese History Game Portal – Portal Song/,
    ]);
    await page.locator('[data-song-id="van-don-tieng-vong-non-song"]').click();

    await expect(page.locator("[data-screen-title]")).toHaveText("Vân Đồn – Tiếng vọng non sông");
    const stage = page.locator(".lyric-stage");
    await expect(stage).toContainText("Bình minh lên trên muôn trùng sóng");
    await expect(stage).toContainText("Tiền điệp khúc", { ignoreCase: true });
    await expect(stage).toContainText("Vọng tiếng non sông");
  });

  test("bộ sưu tập game: bài Bắc Hải Đảo (mp3) và lyric video Vân Đồn trên YouTube", async ({ page }) => {
    await openApp(page);
    await page.evaluate(() => {
      HTMLMediaElement.prototype.play = () => Promise.resolve();
    });
    await collectionTab(page, "Vietnamese History Game Portal").click();
    await page.getByRole("tab", { name: `Video · ${COUNTS.suviet.videos}` }).click();
    await expect(page.locator('[data-video-id="van-don-lyric-video"]')).toContainText("Vân Đồn – Tiếng vọng non sông");
    await page.getByRole("tab", { name: /^Bài hát ·/ }).click();
    await page.locator('[data-song-id="bac-hai-dao-theo-canh-buom-que-huong"]').click();

    await expect(page.locator("[data-screen-title]")).toHaveText("Bắc Hải Đảo – Theo cánh buồm quê hương");
    const stage = page.locator(".lyric-stage");
    await expect(stage).toContainText("Gió đưa buồm qua cửa biển xa");
    await expect(stage).toContainText("Bắc Hải Đảo, căng buồm đón gió");
    await expect(stage).toContainText("Lại theo người về giữa bình yên");
  });

  test("bài «Trong tôi có một nước Nam» của cổng game có lời chạy theo nhạc, kể cả đoạn tiếng Pháp", async ({ page }) => {
    await openApp(page);
    await page.evaluate(() => {
      HTMLMediaElement.prototype.play = () => Promise.resolve();
    });
    await collectionTab(page, "Vietnamese History Game Portal").click();
    await expect(page.locator("[data-album]").last()).toContainText("Portal Song");
    await page.locator('[data-song-id="trong-toi-co-mot-nuoc-nam"]').click();
    await expect(page.locator("[data-screen-title]")).toHaveText("Trong tôi có một nước Nam");
    const stage = page.locator(".lyric-stage");
    await expect(stage).toContainText("Tôi sinh ra khi tiếng bom đã lặng");
    await expect(stage).toContainText("Je suis née dans la paix");
    await expect(stage).toContainText("Lời tiếng Pháp", { ignoreCase: true });
  });
});

test.describe("Giao diện quốc tế: thẻ bộ sưu tập và thanh điều hướng dưới", () => {
  test("thẻ bộ sưu tập có ảnh bìa và số bài; thanh dưới có bốn mục", async ({ page }) => {
    await openApp(page);
    const the = page.locator("[data-collection-cards] [role=tab]");
    await expect(the.first()).toContainText(`${COUNTS.huong.songs} bài`);
    await expect(page.locator("[data-collection-cards] img").first()).toBeAttached();
    const nav = page.locator("[data-content-nav] [role=tab]");
    await expect(nav).toHaveCount(4);
    await nav.nth(1).click();
    await expect(nav.nth(1)).toHaveAttribute("aria-selected", "true");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      await page.evaluate(() => window.innerWidth),
    );
  });
});

test.describe("Giao diện quốc tế: trang bộ sưu tập kiểu album", () => {
  test("đầu trang có ảnh bìa, tên, nút phát; cuối trang có «Về bộ sưu tập này» với DOI", async ({ page }, info) => {
    test.skip(info.project.name === "máy tính", "máy tính có cột trái riêng");
    await openApp(page);
    const hero = page.locator("[data-album-hero]");
    await expect(hero).toContainText("La Maison de Madame Hương");
    await expect(hero.locator("[data-play-all]")).toBeVisible();
    const box = page.locator("[data-about-collection-box]");
    await expect(box.locator("[data-collection-doi]")).toHaveAttribute("href", "https://doi.org/10.5281/zenodo.22003853");
  });
});

test("«Ngọn hải đăng soi đường» có ảnh bìa riêng, cả ở trang chia sẻ", async ({ page }) => {
  await openApp(page);
  await page.getByRole("tab", { name: "BizOnland", exact: true }).click();
  await expect(page.locator('[data-song-id="bizon-fijord-moonlight"] img')).toHaveAttribute(
    "src",
    "art/ngon-hai-dang-southern-horizons.webp",
  );
  const res = await page.request.get("/b/bizon-fijord-moonlight/cover.jpg");
  expect(res.headers()["content-type"]).toContain("image/jpeg");
});

test("«The Symphony of Decisions»: bài mới của BizOnland, lời chạy theo nhạc, có lời dịch và DOI riêng", async ({ page }) => {
  await page.goto("/?bai=bizon-the-symphony-of-decisions");
  await expect(page.locator("[data-screen-title]")).toHaveText("The Symphony of Decisions");
  await expect(page.locator(".lyric-line").first()).toContainText("Ladies and gentlemen, welcome to BizOn Land!");
  await expect(page.locator("[data-translation]").first()).toHaveText("Ten years hugging thick textbooks");
  await expect(page.locator("[data-credits-doi]")).toHaveAttribute("href", "https://doi.org/10.5281/zenodo.21592241");
});

test("bộ Gravity Lab: hai bài chủ đề, lời chạy theo nhạc, có link trang gốc và DOI", async ({ page }) => {
  await openApp(page);
  await page.getByRole("tab", { name: "Gravity Lab", exact: true }).click();
  await expect(page.locator(SONG_ROW)).toHaveCount(COUNTS.gravity.songs);
  await expect(page.locator('[data-song-id="gravity-tu-mot-qua-tao-roi"]')).toContainText("Từ một quả táo rơi");
  await expect(page.locator('[data-song-id="gravity-from-an-apple-to-the-stars"]')).toContainText("From an Apple to the Stars");
  await expect(page.locator('[data-song-id="gravity-tu-mot-qua-tao-roi"] img')).toHaveAttribute("src", "art/gravity-lab-apple-compass.webp");

  await page.goto("/?bai=gravity-tu-mot-qua-tao-roi");
  await expect(page.locator("[data-screen-title]")).toHaveText("Từ một quả táo rơi");
  await expect(page.locator(".lyric-line").first()).toContainText("Một quả táo rơi… trong vườn đêm");
  await expect(page.locator("[data-credits-doi]")).toHaveAttribute("href", "https://doi.org/10.5281/zenodo.23307832");

  await page.goto("/?bai=gravity-from-an-apple-to-the-stars");
  await expect(page.locator("[data-screen-title]")).toHaveText("From an Apple to the Stars");
  await expect(page.locator(".lyric-line").first()).toContainText("An apple falls beneath the stars");
});

test("«Harbor Light»: đĩa đơn mới của Hương, có lời chạy theo nhạc, phát từ trang songbook", async ({ page }) => {
  await openApp(page);
  const row = page.locator('[data-song-id="harbor-light"]');
  await row.scrollIntoViewIfNeeded();
  await expect(row).toContainText("Harbor Light");
  await page.goto("/?bai=harbor-light");
  await expect(page.locator("[data-screen-title]")).toHaveText("Harbor Light");
  // Lời ba thứ tiếng: mở đầu tiếng Anh, khổ 1 tiếng Việt, câu kết thì thầm tiếng Pháp.
  const lines = page.locator(".lyric-line");
  await expect(lines.first()).toContainText("Night is wide, the water slow");
  await expect(lines.filter({ hasText: "Đò khuya trôi giữa đêm dài lặng gió" })).toHaveCount(1);
  await expect(lines.last()).toContainText("Doucement... doucement...");
  await page.getByRole("button", { name: "Phát", exact: true }).first().click();
  await expect
    .poll(() => page.evaluate(() => document.querySelector("audio")?.src ?? ""))
    .toBe("https://jemappellehuong.com/assets/audio/harbor-light.mp3");
});

test("«La Maison de Madame Hương»: bài chủ đề Hương Station, lời ba thứ tiếng chạy theo nhạc, phát từ trang chủ", async ({ page }) => {
  await openApp(page);
  const row = page.locator('[data-song-id="huong-station"]');
  await row.scrollIntoViewIfNeeded();
  await expect(row).toContainText("La Maison de Madame Hương");
  await page.goto("/?bai=huong-station");
  await expect(page.locator("[data-screen-title]")).toHaveText("La Maison de Madame Hương");
  // Mở đầu thì thầm tiếng Anh, khổ 1 tiếng Việt, câu cuối thì thầm tiếng Pháp.
  const lines = page.locator(".lyric-line");
  await expect(lines.first()).toContainText("Somewhere beyond the river");
  await expect(lines.filter({ hasText: "Bên dòng sông quê yên bình" })).toHaveCount(1);
  await expect(lines.last()).toContainText("Je m'appelle Hương.");
  await page.getByRole("button", { name: "Phát", exact: true }).first().click();
  await expect
    .poll(() => page.evaluate(() => document.querySelector("audio")?.src ?? ""))
    .toBe("https://jemappellehuong.com/assets/audio/huong-station-la-maison-de-madame-huong-v3.mp3");
});

test("«Trước ánh bình minh»: bài hát đón năm mới, lời ba thứ tiếng chạy theo nhạc, có ảnh bìa, phát từ trang chủ", async ({ page }) => {
  await openApp(page);
  const row = page.locator('[data-song-id="truoc-anh-binh-minh"]');
  await row.scrollIntoViewIfNeeded();
  await expect(row).toContainText("Trước ánh bình minh");
  await expect(row.locator("img").first()).toHaveAttribute("src", /art\/truoc-anh-binh-minh-cover\.webp$/);
  await page.goto("/?bai=truoc-anh-binh-minh");
  await expect(page.locator("[data-screen-title]")).toHaveText("Trước ánh bình minh");
  // ô «Thông tin bài hát» ghi đủ hai tác giả, trên cả điện thoại và máy tính
  await expect(page.locator("[data-credits]")).toContainText("Đỗ Thùy Hương & Phan Anh Tú");
  // Mở đầu thì thầm tiếng Anh, khổ 1 tiếng Việt, có lời tiếng Pháp, đếm ngược đủ mười số, câu cuối tiếng Việt.
  const lines = page.locator(".lyric-line");
  await expect(lines).toHaveCount(92);
  await expect(lines.first()).toContainText("Somewhere beyond the silence...");
  await expect(lines.filter({ hasText: "Tôi nhớ những gương mặt thân quen" })).toHaveCount(1);
  await expect(lines.filter({ hasText: "Que la paix soit dans vos maisons" })).toHaveCount(1);
  for (const so of ["Mười...", "Chín...", "Tám...", "Bảy...", "Sáu...", "Năm...", "Bốn...", "Ba...", "Hai...", "Một..."])
    await expect(lines.filter({ hasText: new RegExp("^\\s*" + so.replace(/\./g, "\\.") + "\\s*$") })).toHaveCount(1);
  await expect(lines.last()).toContainText("Khi bình minh thức giấc...");
  await page.getByRole("button", { name: "Phát", exact: true }).first().click();
  await expect
    .poll(() => page.evaluate(() => document.querySelector("audio")?.src ?? ""))
    .toBe("https://jemappellehuong.com/assets/audio/truoc-anh-binh-minh.mp3");
});

test("MV «Harbor Light» có trong mục Video của Hương, kèm ảnh bìa riêng; bài hát có ảnh bìa", async ({ page }) => {
  await openApp(page);
  // ảnh bìa của bài nằm ngay ở dòng bài hát trong danh sách
  await expect(page.locator('[data-song-id="harbor-light"] img').first()).toHaveAttribute("src", "art/harbor-light-cover.webp");
  await page.getByRole("tab", { name: /^Video ·/ }).click();
  const row = page.locator('[data-video-id="harbor-light-mv"]');
  await expect(row).toContainText("Harbor Light");
  await expect(row).toContainText("4:53");
  await expect(row.locator("img")).toHaveAttribute("src", "video/harbor-light.webp");
});

test("MV «La Maison de Madame Hương» có trong mục Video của Hương, bài hát có ảnh bìa", async ({ page }) => {
  await openApp(page);
  await expect(page.locator('[data-song-id="huong-station"] img').first()).toHaveAttribute("src", "art/la-maison-de-madame-huong-cover.webp");
  await page.getByRole("tab", { name: /^Video ·/ }).click();
  const row = page.locator('[data-video-id="la-maison-de-madame-huong-mv"]');
  await expect(row).toContainText("La Maison de Madame Hương");
  await expect(row).toContainText("6:28");
  await expect(row.locator("img")).toHaveAttribute("src", "art/la-maison-de-madame-huong-cover.webp");
});

test("MV «The Symphony of Decisions» có trong mục Video của BizOnland, kèm ảnh bìa riêng", async ({ page }) => {
  await openApp(page);
  await page.getByRole("tab", { name: "BizOnland", exact: true }).click();
  await page.getByRole("tab", { name: /^Video ·/ }).click();
  const row = page.locator('[data-video-id="bizon-mv-the-symphony-of-decisions"]');
  await expect(row).toContainText("The Symphony of Decisions");
  await expect(row.locator("img")).toHaveAttribute("src", "video/the-symphony-of-decisions.webp");
});

test("«The Symphony of Decisions» phát được: tệp nhạc đi cùng app (public/media/)", async ({ page }) => {
  const res = await page.request.get("/media/the-symphony-of-decisions.mp3");
  expect(res.status()).toBe(200);
  expect((await res.body()).subarray(0, 3).toString("latin1")).toBe("ID3");
  await page.goto("/?bai=bizon-the-symphony-of-decisions");
  await page.getByRole("button", { name: "Phát", exact: true }).first().click();
  await expect
    .poll(() => page.evaluate(() => document.querySelector("audio")?.src ?? ""))
    .toMatch(/\/media\/the-symphony-of-decisions\.mp3$/);
});

test.describe("Link tải app trên Google Play", () => {
  const URL = "https://play.google.com/store/apps/details?id=com.jemappellehuong.songbook";

  test("có ở cuối thư viện và trong Cài đặt", async ({ page }) => {
    await openApp(page);
    await expect(page.locator("[data-library-list] [data-play-store]")).toHaveAttribute("href", URL);
    await page.locator("[data-settings-open]").click();
    await expect(page.locator("[data-settings] [data-play-store]")).toHaveAttribute("href", URL);
  });

  test("không hiện khi đang mở chính app Android", async ({ page }) => {
    await page.addInitScript(() => {
      (window as unknown as { Capacitor: unknown }).Capacitor = { isNativePlatform: () => true };
    });
    await openApp(page);
    await expect(page.locator("[data-play-store]")).toHaveCount(0);
  });
});
