# Hướng dẫn đưa ứng dụng lên CH Play

Tài liệu này ghi lại những việc **chỉ chủ tài khoản làm được**. Phần kỹ thuật đã
xong: chạy `scripts/dong-goi-android.sh` là ra tệp `.aab`. Nhưng **phải chạy trên
máy có khoá ký** (`android/keystore.properties`) — khoá không nằm trong kho mã,
nên máy khác chỉ cho ra tệp chưa ký, CH Play không nhận.

---

## 1. Thông tin ứng dụng đã cố định

| Mục | Giá trị |
|---|---|
| Tên hiển thị | Chansonia |
| Package name | `com.jemappellehuong.songbook` |
| Phiên bản | 1.4.2 (versionCode 8) |
| minSdk / targetSdk | 24 / 36 |
| Số bài | 40 bài · 21 video trong 6 bộ sưu tập (nhạc ngoài album phát trực tuyến) |
| Kích thước `.aab` | ~11 MB bản trực tuyến · ~37 MB bản offline |

**versionCode 4 đã dùng rồi.** Ngày 24/11/2026 kênh thử nghiệm khép kín Alpha đã
nhận một bản dựng lại từ commit `24bc591` mang versionCode 4, versionName 1.2.0
(giao diện Chansonia, chưa có bài #85). Play không nhận lại mã đã dùng, nên bản
1.3.0 phải mang versionCode 5 trở lên.

**Bản 1.4.0 mang versionCode 6** (25/11/2026): giao diện quốc tế (Cài đặt, thẻ bộ
sưu tập, trang album, màn hình nghe lớn), lời dịch tiếng Anh, thông tin bài hát,
ảnh câu hát, chuyển bài mượt, phát lên loa/TV. Nâng lên 6 để chắc chắn không
trùng mã 5 nếu đã từng tải bản 1.3.0 lên Play.

**Bản 1.4.1 mang versionCode 7** (01/12/2026): thêm bài và MV «The Symphony of
Decisions · BizOn Land Anthem» (nhạc nằm sẵn trong app, `public/media/`), ảnh bìa
«Ngọn hải đăng soi đường», bỏ liên kết GitHub ở trang nghệ sĩ.

**Bản 1.4.2 mang versionCode 8** (13/12/2026): thêm đĩa đơn «Harbor Light» (lời chạy theo nhạc, ảnh bìa,
MV trên YouTube) và bộ sưu tập Gravity Lab (hai bài, tiếng Việt và tiếng Anh). Nhạc của ba bài này phát
trực tuyến từ jemappellehuong.com và trang Gravity Lab, không gói trong app. Bản 1.4.1 trên CH Play chưa
có ba bài này: phải dựng và nộp bản 1.4.2 thì người dùng app Android mới thấy.

**Package name không đổi được sau khi đã phát hành.** Nếu muốn tên khác thì phải
đổi ngay bây giờ, trước lần nộp đầu tiên.

---

## 2. Khoá ký

| Mục | Giá trị |
|---|---|
| Tệp | `chansonia-upload.keystore` (khóa tải lên tạo ngày 11/11/2026, giữ ngoài kho mã; khóa `android/upload-keystore.jks` cũ không dùng nữa) |
| Alias | `chansonia` |
| Mật khẩu | ghi trong `android/keystore.properties` |
| Chủ thể | CN=Do Thuy Huong, O=Thuy Huong Digital Learning, L=Vinh Long, C=VN |
| SHA-256 | `1F:6D:F9:1D:81:3E:EA:D3:95:C2:5C:A5:71:6C:B4:55:0E:38:0B:6D:04:30:02:13:22:99:46:D2:37:72:5D:7F` |

> Khoá này được tạo lại ngày 09/09/2026 (lần nộp đầu tiên, chưa từng phát hành
> nên tạo mới là an toàn). Nếu bạn từng có một tệp `.jks` khác với vân tay
> `7B:72:DB:B7:...` từ trước, đó là khoá cũ — **không dùng lẫn hai khoá**, chỉ
> giữ khoá khớp với vân tay ở trên.

Sao lưu tệp `.jks` ra ít nhất hai nơi (ổ cứng ngoài + Drive riêng). Mất khoá thì
không cập nhật được ứng dụng nữa, phải phát hành lại dưới package name khác.

Khi tạo ứng dụng trên Play Console nên bật **Play App Signing**: Google giữ khoá
phát hành, tệp `.jks` này chỉ còn là khoá tải lên — mất thì xin cấp lại được.

---

## 3. Các bước trên Play Console

1. **Tài khoản nhà phát triển** — 25 USD, trả một lần, xác minh danh tính
   (CMND/CCCD hoặc hộ chiếu). Thường mất 1–3 ngày.
2. **Create app** — chọn: App, Free, ngôn ngữ mặc định Tiếng Việt.
3. **Nộp `.aab`** ở Production hoặc Internal testing. Tệp lấy ở
   `android/app/build/outputs/bundle/release/app-release.aab` sau khi chạy
   `scripts/dong-goi-android.sh` trên máy có khoá ký.
4. **Store listing** — cần chuẩn bị:
   - Mô tả ngắn (≤ 80 ký tự) và mô tả đầy đủ (≤ 4000 ký tự).
   - Icon 512×512 PNG.
   - Feature graphic 1024×500 PNG.
   - Ít nhất 2 ảnh chụp màn hình điện thoại.
5. **Content rating** — bảng câu hỏi, ứng dụng nghe nhạc thường được xếp
   "Everyone / 3+".
6. **Data safety** — khai báo ứng dụng thu thập dữ liệu gì. Ứng dụng này
   **không thu thập gì**: không tài khoản, không phân tích, không quảng cáo.
   Bản trực tuyến có tải tệp nhạc từ máy chủ — đó là truy cập mạng thông thường,
   không phải thu thập dữ liệu người dùng.
7. **Privacy policy URL** — Play bắt buộc có, kể cả khi không thu thập gì.
   Đăng một trang tĩnh trên GitHub Pages là đủ; nội dung mẫu ở mục 4.
8. **Target audience** — chọn 18+ nếu không muốn vướng các quy định dành cho
   ứng dụng hướng tới trẻ em.

---

## 4. Nội dung mẫu cho trang chính sách quyền riêng tư

> **Chính sách quyền riêng tư — Je m'appelle Hương**
>
> Cập nhật: [ngày].
>
> Ứng dụng «Je m'appelle Hương» không thu thập, không lưu trữ và không chia sẻ
> bất kỳ thông tin cá nhân nào của người dùng. Ứng dụng không yêu cầu đăng ký
> tài khoản, không sử dụng công cụ phân tích và không hiển thị quảng cáo.
>
> Ứng dụng kết nối mạng với mục đích duy nhất là tải tệp âm thanh của album từ
> máy chủ [địa chỉ]. Yêu cầu này không kèm theo thông tin định danh người dùng.
>
> Liên hệ: thuyhuongctu@gmail.com

---

## 5. Chuẩn bị nội dung mô tả

Gợi ý mô tả ngắn (74 ký tự):

> Album «La lampe, le fleuve et les couleurs» — nghe nhạc kèm lời từng dòng.

Gợi ý mở đầu mô tả đầy đủ:

> Bảy bài hát của «La lampe, le fleuve et les couleurs», một mini song-cycle
> viết trong tuần lễ tháng 8/2026, kèm một bài bonus tiếng Pháp. Ứng dụng hiển
> thị lời hát chạy theo nhạc từng dòng, kèm trang giới thiệu về album và người
> sáng tác.

---

## 6. Việc cần làm trước khi nộp

- [ ] Quyết định dùng bản offline (~37 MB) hay bản trực tuyến (~11 MB).
      Album nghe nhạc thì bản offline thường đáng hơn: phát không cần mạng, và
      không để lộ đường dẫn tải nhạc trực tiếp.
- [ ] Nếu chọn bản offline: chạy `node scripts/kiem-tra-nhac.mjs`, phải ra
      «Cả 7 tệp đều là bản thu thật» rồi mới đóng gói.
- [ ] Nếu chọn bản trực tuyến: chép `track07-le-ciel.mp3` lên máy chủ (6 tệp kia
      đã có sẵn), kiểm tra cả 7 tệp truy cập được ở `VITE_AUDIO_BASE`, và cân
      nhắc rằng nhạc khi đó ai cũng tải trực tiếp được.
- [ ] Tạo icon 512×512 và feature graphic 1024×500.
- [ ] Đăng trang chính sách quyền riêng tư, lấy URL.
- [ ] Sao lưu `upload-keystore.jks`.
