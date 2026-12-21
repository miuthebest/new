# SCHOOLIVERSE — Trang Web Giới Thiệu Game 3D Chibi Học Đường

Trang web giới thiệu chính thức cho đồ án **Game 3D – SCHOOLIVERSE** (phong cách hành động – nhập vai 3D chibi học đường), thực hiện bởi nhóm sinh viên **FPT Polytechnic · Lớp GD21301**.

## Thông tin đồ án
- **Giảng viên hướng dẫn:** Hoàng Bảo Ngọc
- **Nhóm thực hiện:** Nguyễn Thị Khánh Ly · Bùi Thị Phương Anh · Nguyễn Thị Lan Anh · Lưu Quý Duy · Phạm Thị Ngọc Châu
- **Ngày ra mắt dự kiến:** `26/12/2026 · 06:00`

## Cấu trúc các phần trên trang
1. **Hero / Key Visual:** Bộ ba nhân vật chibi trên cuốn sách phép, đồng hồ đếm ngược tới ngày ra mắt `26/12/2026 · 06:00`, nút nền tảng (`Google Play`, `App Store`, `PC Windows`) và nút CTA.
2. **Nhân vật (`#characters`):** Thanh chọn 3 nhân vật (**Minh Tâm**, **Trí Viễn**, **Hà Đan**) kết hợp khung Spotlight bầu trời sao có tự động chuyển và xem Standee phóng to.
3. **Bản đồ sách phép (`#map` & `#zones`):** Chuyển đổi giữa **Sách phép tương tác** (5 ghim chọn khu vực) và **Toàn cảnh đảo 3D**, đi kèm carousel **6 khu vực** hỗ trợ vuốt chạm trên điện thoại.
4. **Tin tức & Bộ truyền thông (`#news` & `#media`):** Slider banner sự kiện, bảng tin lọc theo danh mục và bộ ấn phẩm (Key Visual, Banner, Poster, 3 Standee) có trình xem phóng to Lightbox.
5. **Footer & Nhạc nền:** Form đăng ký nhận tin, thông tin đồ án, nút cuộn lên đầu trang (`↑`) và trình phát nhạc nền `Schooliverse Cozy OST`.

## Tính năng & Tối ưu
- Hoạt động hoàn toàn dạng **static website** (HTML/CSS/JS thuần, không cần build tool hay backend).
- Đã tối ưu chuẩn **font tiếng Việt** (`FXCuteDino`, `Miimo`, `MatchaSquishy` — tắt *faux-bold* với `font-synthesis: none`).
- Đã tối ưu hiển thị đa thiết bị: **Desktop**, **Tablet**, **Android dọc** (`360×800`, `412×915`) và **Android ngang** (`800×360`).
- Kèm tệp `.nojekyll` để tương thích trực tiếp với **GitHub Pages**.

## Xem thử trên máy (Local Preview)
Mở terminal tại thư mục chứa `index.html` và chạy:

```bash
python -m http.server 8766
```

Sau đó truy cập: `http://127.0.0.1:8766/`

## Triển khai lên GitHub Pages
1. Tạo repository **Public** trên GitHub và đẩy toàn bộ nội dung thư mục này lên nhánh `main` (đảm bảo `index.html` nằm ngay ngoài cùng).
2. Vào **Settings → Pages**.
3. Tại mục **Build and deployment**, chọn **Deploy from a branch** → nhánh **`main`**, thư mục **`/ (root)`** → bấm **Save**.
4. Chờ 1–2 phút, trang web sẽ hoạt động tại: `https://<ten-github>.github.io/<ten-repo>/`.
