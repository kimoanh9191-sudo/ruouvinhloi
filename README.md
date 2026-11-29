# Rượu Vĩnh Lợi – website (GitHub Pages)

Thư mục này là bản đưa lên mạng, được chép tự động từ thư mục nguồn bằng `python website/tools/deploy.py`.
Không sửa tay ở đây (trừ `assets/firebase-config.js` và `CNAME`) – sửa ở nguồn rồi chạy lại deploy.py.

- `index.html` – trang bán hàng; `admin.html` – trang quản trị (đăng nhập Firebase).
- `assets/firebase-config.js` – dán `firebaseConfig` của dự án Firebase riêng vào đây.
- Sau khi tải `products.js` từ Admin › Cài đặt: chép đè vào `website/assets/products.js` ở thư mục NGUỒN,
  chạy `node tools/seo.js` rồi `python tools/deploy.py` (ở nguồn), sau đó Commit + Push thư mục này.
