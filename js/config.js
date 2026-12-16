/* =========================================================
   EngPlay – CẤU HÌNH KINH DOANH
   👉 Đây là file DUY NHẤT bạn cần sửa trước khi bán.
   ========================================================= */
window.EP = window.EP || {};

EP.CONFIG = {
  APP_NAME: 'EngPlay',
  TAGLINE: 'Chơi mà học – Giỏi tiếng Anh mỗi ngày',
  SITE_URL: 'https://engplay.id.vn',
  VERSION: '2.5.0',

  /* ---------- Bảng giá (VNĐ) ---------- */
  PLANS: [
    { id: 'M', name: 'Gói Tháng',    price: 20000,  period: '/tháng', days: 30, note: 'Linh hoạt, học thử trong 30 ngày' },
    { id: 'L', name: 'Gói Vĩnh viễn', price: 100000, period: '1 lần',  days: 0,  note: 'Mua một lần, dùng mãi mãi', best: true }
  ],

  /* ---------- Thanh toán chuyển khoản (VietQR) ----------
     BANK_ID: mã ngân hàng theo VietQR, ví dụ: vietcombank, mbbank, techcombank,
              acb, vpbank, tpbank, bidv, vietinbank, agribank, sacombank...
     Mã QR được tạo tự động từ https://img.vietqr.io (miễn phí).            */
  BANK: {
    BANK_ID: 'agribank',
    ACCOUNT_NO: '8900215073977',
    ACCOUNT_NAME: '',                  // Điền tên chủ tài khoản không dấu nếu muốn hiện trên QR
    BANK_NAME: 'Agribank'
  },

  /* ---------- Thanh toán quốc tế (tuỳ chọn) ----------
     Dán link Stripe Payment Link / Gumroad / Lemon Squeezy nếu có. Để trống = ẩn. */
  PAYMENT_LINKS: {
    M: '',
    Y: '',
    L: ''
  },

  /* ---------- Liên hệ nhận mã kích hoạt ---------- */
  CONTACT: {
    ZALO: 'https://zalo.me/0000000000',        // ⚠️ ĐỔI
    FACEBOOK: 'https://m.me/yourpage',          // ⚠️ ĐỔI
    EMAIL: 'support@engplay.vn',                // ⚠️ ĐỔI
    PHONE: '0000 000 000'                       // ⚠️ ĐỔI
  },

  /* ---------- Bí mật tạo mã kích hoạt ----------
     ⚠️ ĐỔI chuỗi này thành chuỗi ngẫu nhiên của riêng bạn, và dùng CÙNG chuỗi
     trong tools/keygen.html. Đừng chia sẻ cho ai.                           */
  LICENSE_SECRET: 'EngPlay-Agribank-2026-VN-9842',

  /* ---------- Xác minh chuyển khoản tự động (tuỳ chọn) ----------
     Nếu gắn webhook SePay / Casso / Google Apps Script, dán URL vào đây.
     API nhận ?order=EPxxxxxx&plan=M|L&amount=20000 và trả JSON { paid: true, code: "XXXX-XXXX-XXXX" }. */
  AUTO_VERIFY_URL: '',

  /* ---------- Quà tặng khi nâng cấp Premium ---------- */
  VIP_BONUS_COINS: 500,

  /* ---------- Giới hạn bản miễn phí ---------- */
  FREE_DAILY_PLAYS: 0   // 0 = không giới hạn lượt chơi (chỉ khoá nội dung Premium)
};
