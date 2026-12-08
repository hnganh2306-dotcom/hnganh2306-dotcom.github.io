# Portfolio - Digital Content

Website tĩnh (HTML/CSS/JS thuần, không cần build), deploy miễn phí trên GitHub Pages.

- `index.html`: trang chủ (hero + liên hệ, con số nổi bật, giới thiệu & công cụ, kinh nghiệm & dự án, năng lực, liên hệ).
- `work.html?w=<id nơi làm việc>[&g=<id nhóm>]`: trang chi tiết một nơi làm việc, mỗi nhóm nội dung là một tab.
- `work.html?type=<editorial|pr|social|newsletter|event>`: tổng hợp một loại nội dung từ mọi nơi làm việc.
- Giao diện sáng/tối: mặc định theo cài đặt thiết bị, người xem bấm nút mặt trăng/mặt trời để đổi (trình duyệt ghi nhớ).

## Sửa nội dung

Toàn bộ nội dung nằm trong **`assets/js/data.js`**. Mỗi đoạn chữ có dạng `{ vi: "...", en: "..." }`. Dùng dấu gạch ngang thường `-`.

| Mục | Key trong `data.js` |
|---|---|
| Tên, email, SĐT, ảnh chân dung, CV, mạng xã hội | `profile` |
| Tiêu đề & giới thiệu ở hero | `hero` (dùng `<em>` để tô màu nhấn) |
| Logo nơi đã làm việc (file trong `assets/img/brands/`) | `brands` (`scale` phóng to logo nhỏ, `bg` màu nền ô) |
| Đoạn giới thiệu, học vấn, kỹ năng | `about`, `details` |
| Logo màu của công cụ (file trong `assets/img/tools/`) | `tools` |
| Nơi làm việc: vai trò, số liệu, nhóm nội dung | `works`, `contentTypes` |
| Danh sách bài viết (tạo từ Google Sheets) | `assets/js/articles.js` |
| Năng lực | `capabilities` |
| Dải logo "Nơi tôi đã làm việc" (id trong `brands`) | `clients`; logo trên thẻ dự án: `works[].brands` |

Code: `assets/js/core.js` (dùng chung: ngôn ngữ, giao diện, số chạy), `home.js` (trang chủ), `work.js` (trang chi tiết).
### Mục Work
Phân tầng: **nơi làm việc** (`works`) → **nhóm nội dung** (`groups`) → bài viết / ảnh.
Mỗi nhóm có `type` (editorial, pr, social, newsletter, event) để lọc chung trên đầu mục, và `kind`:
- `"articles"`: bài lấy từ `articles.js`, theo `source` (`wje` / `sr`) và trường `g` trùng `id` nhóm.
- `"posts"`: bộ ảnh trong `images` (bấm mở xem lớn), có thể thêm `link`.
- `"social"`: số liệu và link kênh. **Số liệu tăng trưởng** điền vào `growth` của nhóm `wje-social`:
  ```js
  growth: [{ value: "+320%", label: { vi: "Lượt xem WJE · 10/2025 → 9/2026", en: "WJE views · Oct 2025 → Sep 2026" } }]
  ```

### Thêm / chuyển nhóm bài viết
Trong `articles.js`, mỗi bài là `{ d: ngày, s: chuyên mục, t: tiêu đề, u: link, g: nhóm }`.
- Chuyển bài sang nhóm khác: đổi `g` (ví dụ bài PR trên WJE → `"wje-pr"`; nhóm trống tự ẩn).
- Đưa lên mục nổi bật có ảnh: thêm `f: 1` (2, 3 = thứ tự) và `i: "assets/img/articles/ten-anh.jpg"`.
### CV
Thay file `assets/cv.pdf` bằng CV mới (giữ nguyên tên file).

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
