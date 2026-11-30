# Orbit Lab — Liên hệ & Ủng hộ

Static site (HTML/CSS/JS thuần, không cần build).

## Sửa thông tin
Chỉ sửa `config.js`: email, ngân hàng (mã VietQR `bankId`, số TK, tên chủ TK), MoMo (số TK ví, tên), link social, nội dung chuyển khoản gợi ý.
QR là ảnh tĩnh `assets/bank-qr.png` / `assets/momo-qr.png`, tạo lại từ đúng payload VietQR của ngân hàng / MoMo. Đổi số TK thì phải thay cả ảnh QR.

Ảnh preview khi chia sẻ link (Facebook, Zalo…): `og:url` / `og:image` trong `index.html` đang trỏ tới `https://orbit-laboratory.vercel.app`; đổi domain thì sửa 2 thẻ này. Ảnh nằm ở `assets/og-image.png` (1200×630).

## Chạy local
```bash
npx serve .   # hoặc: python3 -m http.server
```

## Deploy
Production: https://orbit-laboratory.vercel.app (Vercel, project `orbit-laboratory`).

Project chưa nối được với GitHub nên push **không** tự deploy. Deploy thủ công đúng nội dung đã commit (cần Node ≥ 18, vd. `nvm use 22`):
```bash
D=$(mktemp -d) && mkdir -p "$D/.vercel" && git archive HEAD | tar -x -C "$D" \
  && cp .vercel/project.json "$D/.vercel/" && (cd "$D" && npx vercel deploy --prod --yes)
```
