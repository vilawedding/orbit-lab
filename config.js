// ===== Orbit Lab — chỉ cần sửa file này =====
window.ORBIT = {
  channelName: "Orbit Lab",
  tagline: "Khoa học, vũ trụ và animation",

  email: "orbitlab.work@gmail.com", // TODO: email hợp tác / tài trợ

  bank: {
    bankId: "TPB",                 // mã ngân hàng VietQR: TPB, VCB, MB, TCB, ACB...
    bankName: "TPBank",
    accountNo: "00000000000",      // TODO
    accountName: "NGUYEN VAN A",   // TODO (in hoa, không dấu)
    qrImage: ""                    // để trống = tự tạo QR qua img.vietqr.io; hoặc "assets/qr.png"
  },

  momo: {
    phone: "0900000000",          // TODO
    name: "NGUYEN VAN A",         // TODO
    link: "https://me.momo.vn/orbitlab", // TODO link nhận tiền MoMo (để tự tạo QR)
    qrImage: ""                   // hoặc "assets/momo-qr.png" (ảnh QR tải từ app MoMo)
  },

  socials: {
    youtube: "https://www.youtube.com/@orbit-lab",   // TODO
    tiktok: "https://www.tiktok.com/@orbit.lab",     // TODO
    facebook: "https://www.facebook.com/orbitlab"    // TODO
  },

  // Nội dung chuyển khoản gợi ý (bấm để copy)
  suggestedNotes: [
    "Orbit Lab co len",
    "Video tiep theo ve ho den",
    "Video tiep theo ve thuyet tuong doi",
    "Video tiep theo ve vu tru mo rong",
    "Video tiep theo ve co hoc luong tu",
    "Video tiep theo ve sao neutron",
    "Moi animator ly ca phe"
  ],

  collabTypes: [
    ["Tài trợ video", "Lồng ghép thương hiệu / sản phẩm phù hợp vào video khoa học."],
    ["Hợp tác nội dung", "Collab với kênh, trường học, tổ chức giáo dục."],
    ["Bản quyền", "Sử dụng lại animation / video cho mục đích giáo dục."]
  ]
};
