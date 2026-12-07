# Portfolio — Digital Content

Website tĩnh (HTML/CSS/JS thuần, không cần build), deploy miễn phí trên GitHub Pages.

## Sửa nội dung

Toàn bộ nội dung nằm trong **`assets/js/data.js`**. Mỗi đoạn chữ có dạng `{ vi: "...", en: "..." }`.

| Mục | Key trong `data.js` |
|---|---|
| Tên, email, SĐT, ảnh chân dung, CV, mạng xã hội | `profile` |
| Chữ PORTFOLIO lớn, tiêu đề & giới thiệu | `hero` (dùng `<em>` để tô màu nhấn) |
| Đoạn giới thiệu bản thân | `about` |
| Các cột "More detail" (học vấn, kỹ năng, công cụ…) | `details` |
| Số liệu nổi bật | `stats` |
| Dự án (ảnh chụp màn hình) | `projects` |
| Bài viết có link ngoài | `articles` |
| Kinh nghiệm | `experience` |
| Năng lực | `capabilities` |
| Thương hiệu | `clients` |

Tên và title của trang cũng nằm trong `<head>` của `index.html` (dùng cho SEO/chia sẻ), nhớ sửa luôn.

### Thêm một dự án
1. Chép ảnh chụp màn hình vào `assets/img/work/` (khuyến nghị: `.jpg`/`.webp`, rộng ~1600px, dưới 400KB, tỉ lệ 4:3 cho ảnh cover).
2. Thêm một object vào `projects`:
```js
{
  id: "ten-du-an",
  category: "social",            // campaign | social | video | editorial
  brand: "Brand",
  year: "2026",
  title: { vi: "...", en: "..." },
  role:  { vi: "...", en: "..." },
  cover: "assets/img/work/ten-du-an-1.jpg",
  images: ["assets/img/work/ten-du-an-1.jpg", "assets/img/work/ten-du-an-2.jpg"],
  metrics: [{ value: "10M", label: { vi: "Reach", en: "Reach" } }],
  challenge: { vi: "...", en: "..." },
  approach:  { vi: "...", en: "..." },
  result:    { vi: "...", en: "..." },
  link: "https://..."            // không bắt buộc
}
```

### Thêm bài viết
Mục "Bài viết" tự ẩn khi danh sách `articles` trống, và tự hiện khi có ít nhất 1 bài.
```js
{ year: "2026", outlet: "Tên báo", title: { vi: "...", en: "..." }, url: "https://...", thumb: "assets/img/work/anh.jpg" }
```

### CV
Thay file `assets/cv.pdf` bằng CV thật (giữ nguyên tên file).

### Ảnh chân dung
Đặt ảnh vào `assets/img/` (tỉ lệ 4:5, ví dụ `portrait.jpg`) rồi sửa `profile.photo`.

## Xem thử trên máy
Mở trực tiếp `index.html` bằng trình duyệt. Thêm `?lang=en` hoặc `?lang=vi` vào URL để mở sẵn một ngôn ngữ.

## Cập nhật lên web
```powershell
git add .
git commit -m "Update content"
git push
```
GitHub Pages tự build lại sau khoảng 1 phút.
