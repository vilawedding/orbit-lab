// ===== Orbit Lab — chỉ cần sửa file này =====
window.ORBIT = {
  channelName: "Orbit Lab",
  tagline: "Khoa học, vũ trụ và animation",

  email: "orbitlaboratory.work@gmail.com", // email hợp tác / tài trợ

  // LƯU Ý: file này public (trình duyệt tải về, GitHub hiển thị) → KHÔNG dùng số TK trùng số điện thoại.
  bank: {
    bankId: "963388",              // BIN VietQR (963388 = Timo) — chỉ dùng khi qrImage trống
    bankName: "Timo Digital Bank by BVBank",
    accountNo: "9021165274299",
    accountName: "NGUYEN VIET VINH", // in hoa, không dấu
    qrImage: "assets/bank-qr.png"  // QR tạo lại từ đúng payload VietQR của Timo; để trống = tự tạo qua img.vietqr.io
  },

  momo: {
    accountNo: "PSP2633414900000118", // số tài khoản ví MoMo (VietQR), không phải SĐT
    name: "NGUYEN VIET VINH",
    link: "",                     // link me.momo.vn (chỉ dùng khi qrImage trống)
    qrImage: "assets/momo-qr.png" // QR tạo lại từ đúng payload VietQR của ví MoMo
  },

  socials: {
    youtube: "https://www.youtube.com/channel/UCLi6vJrGEJB2RbKhcGmfvUA?sub_confirmation=1", // ?sub_confirmation=1 → hiện popup "Đăng ký kênh"
    tiktok: "https://www.tiktok.com/@orbit_laboratory",
    facebook: "https://www.facebook.com/people/ORBIT-LAB/61597153224343/"
  },

  // Nội dung chuyển khoản gợi ý: viết có dấu để hiển thị; khi bấm sao chép sẽ tự bỏ dấu (app ngân hàng).
  // Thứ tự được xáo ngẫu nhiên mỗi lần tải trang.
  suggestedNotes: [
    "Orbit Lab cố lên",
    "Video tiếp theo về hố đen",
    "Video tiếp theo về thuyết tương đối",
    "Video tiếp theo về vũ trụ mở rộng",
    "Video tiếp theo về cơ học lượng tử",
    "Video tiếp theo về sao neutron",
    "Mời animator ly cà phê"
  ],

  collabTypes: [
    ["Tài trợ video", "Lồng ghép thương hiệu / sản phẩm phù hợp vào video khoa học."],
    ["Hợp tác nội dung", "Collab với kênh, trường học, tổ chức giáo dục."],
    ["Bản quyền", "Sử dụng lại animation / video cho mục đích giáo dục."]
  ]
};
