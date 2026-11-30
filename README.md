# Orbit Lab — Liên hệ & Ủng hộ

Static site (HTML/CSS/JS thuần, không cần build).

## Sửa thông tin
Chỉ sửa `config.js`: email, ngân hàng (mã VietQR `bankId`, số TK, tên chủ TK), MoMo (SĐT, tên, link me.momo.vn hoặc ảnh QR), link social, nội dung chuyển khoản gợi ý.
QR tự tạo qua `img.vietqr.io`; muốn dùng ảnh QR riêng thì bỏ vào `assets/qr.png` và set `qrImage: "assets/qr.png"`.

Ảnh preview khi chia sẻ link (Facebook, Zalo…): khi có domain, mở `index.html`, thay `https://YOUR-DOMAIN` trong khối `og:url` / `og:image` rồi bỏ comment. Ảnh nằm ở `assets/og-image.png` (1200×630).

## Chạy local
```bash
npx serve .   # hoặc: python3 -m http.server
```

## Deploy
Vercel / Netlify / GitHub Pages / Cloudflare Pages — trỏ thẳng vào thư mục gốc.
