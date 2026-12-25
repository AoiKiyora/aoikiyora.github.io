# Aoi Kiyora – Profile

Trang cá nhân một trang, lấy cảm hứng từ [guns.lol](https://guns.lol/). Viết bằng HTML, CSS và JavaScript thuần, không cần cài đặt hay build.

## Tính năng

- Nền ảnh hoặc video, trái tim 3D bay, màn hình "click to enter"
- Nhân vật đứng bên trái, card 3D nhiều lớp bên phải nghiêng theo chuột (tự đung đưa trên điện thoại)
- Avatar viền vàng, bướm vỗ cánh và đốm sáng
- Dòng giới thiệu tự gõ chữ
- Trình phát nhạc: phát/dừng, tua, chuyển bài, âm lượng
- Khung Discord, có thể hiện trạng thái thật qua [Lanyard](https://github.com/Phineas/lanyard)
- Hiển thị tốt trên điện thoại và máy tính

## Cấu trúc

```
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js        # phần CONFIG ở đầu file
└── assets/
    └── music/
        └── montagem-nada-tropica.mp3
```

## Chạy thử

Tải repo về rồi mở `index.html` bằng trình duyệt.

## Tùy chỉnh

Sửa phần `CONFIG` ở đầu `js/script.js`:

| Mục | Ý nghĩa |
|---|---|
| `name`, `bio` | Tên và các câu giới thiệu (nhiều câu sẽ gõ lần lượt) |
| `background` | Đường dẫn hoặc link ảnh, hoặc video `.mp4` / `.webm` |
| `backgroundFit` | `"left"`: nhân vật đứng bên trái; `"cover"`: phủ kín trang |
| `avatar` | Đường dẫn hoặc link ảnh đại diện |
| `decoration` | `"butterfly"`, `"hearts"`, `"none"` hoặc link khung PNG/GIF |
| `discord` | Tên, ảnh, dòng trạng thái; điền `userId` để lấy dữ liệu thật |
| `socials` | Danh sách mạng xã hội và link |
| `tracks` | Danh sách nhạc: `title`, `src`, `cover` |
| `volume` | Âm lượng ban đầu, từ `0` đến `1` |
| `viewsBase` | Số lượt xem khởi đầu |
| `hearts` | Số trái tim bay, `0` để tắt |
| `protectImages` | Chặn chuột phải, kéo thả và nhấn giữ để lưu ảnh (`true` / `false`) |
| `tilt` | Hiệu ứng nghiêng 3D của card và nhân vật (`true` / `false`) |

Tiêu đề tab, mô tả và icon trang nằm trong thẻ `<head>` của `index.html`.

**Lưu ý**

- Để dùng trạng thái Discord thật, tài khoản cần tham gia [server Lanyard](https://discord.gg/lanyard).
- Lượt xem chỉ đếm trên từng trình duyệt, không phải tổng số người xem.

## Đưa lên GitHub Pages

1. Vào **Settings → Pages** của repo.
2. Ở **Source**, chọn **Deploy from a branch**.
3. Chọn nhánh `main`, thư mục `/ (root)`, rồi bấm **Save**.

Sau ít phút, trang sẽ có tại `https://<tên-github>.github.io/<tên-repo>/`.

## Nguồn

- Icon: [Simple Icons](https://simpleicons.org/)
- Font: [M PLUS Rounded 1c](https://fonts.google.com/specimen/M+PLUS+Rounded+1c)
- Nhạc, video nền và hình ảnh thuộc về tác giả tương ứng.

## Liên hệ

[Facebook](https://www.facebook.com/AoiKiyora) · [YouTube](https://www.youtube.com/@AoiKiyora) · [Discord](https://www.discord.com/invite/hxrQ4PTkWA) · [TikTok](https://www.tiktok.com/@aoikiyora) · [Twitch](https://www.twitch.tv/aoi_kiyora) · [ZyPage](https://zypage.com/aoikiyora)
