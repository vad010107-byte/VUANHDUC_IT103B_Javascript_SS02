// ===== 1. NHẬP DỮ LIỆU =====
let tenNguoiDung = prompt("Nhập tên người dùng:");
let vaiTro = prompt("Nhập vai trò (admin / student / guest):");
let soDu = prompt("Nhập số dư tài khoản:");
let trangThaiThe = prompt("Nhập trạng thái thẻ (true nếu hoạt động):");
let soNgayQuaHan = prompt("Nhập số ngày quá hạn trả sách:");

// ===== 2. CHUẨN HÓA & ÉP KIỂU =====

soDu = Number(soDu);
soNgayQuaHan = Number(soNgayQuaHan);
let theHoatDong = (trangThaiThe === "true");

// ===== 3. KIỂM TRA QUYỀN TRUY CẬP =====
let thongBaoQuyen = "";

switch (vaiTro) {
    case "admin":
        thongBaoQuyen = "Chào Admin, bạn có toàn quyền hệ thống";
        break;
    case "student":
        thongBaoQuyen = "Chào sinh viên, bạn có thể mượn sách";
        break;
    case "guest":
        thongBaoQuyen = "Chào khách, bạn chỉ có thể đọc tại chỗ";
        break;
    default:
        thongBaoQuyen = "Lỗi: Vai trò không hợp lệ!";
}

// ===== 4. KIỂM TRA ĐIỀU KIỆN MƯỢN SÁCH =====
let ketQuaMuon = "";
let lyDoTuChoi = "";

if (!tenNguoiDung) {
    lyDoTuChoi = "Tên người dùng không hợp lệ";
} else if (vaiTro !== "admin" && vaiTro !== "student") {
    lyDoTuChoi = "Vai trò không được phép mượn sách";
} else if (soDu <= 0) {
    lyDoTuChoi = "Số dư tài khoản không đủ";
} else if (!theHoatDong) {
    lyDoTuChoi = "Thẻ thư viện đang bị khóa";
}

if (lyDoTuChoi === "") {
    ketQuaMuon = "ĐƯỢC PHÉP MƯỢN SÁCH";
} else {
    ketQuaMuon = "YÊU CẦU BỊ TỪ CHỐI (" + lyDoTuChoi + ")";
}

// ===== 5. TÍNH PHÍ PHẠT =====
let tienPhat = 0;
let tinhTrangTra = "";

if (soNgayQuaHan <= 0) {
    tinhTrangTra = "Cảm ơn bạn đã trả đúng hạn";
} else if (soNgayQuaHan <= 5) {
    tienPhat = soNgayQuaHan * 5000;
    tinhTrangTra = `Quá hạn ${soNgayQuaHan} ngày`;
} else if (soNgayQuaHan <= 10) {
    tienPhat = soNgayQuaHan * 10000;
    tinhTrangTra = `Quá hạn ${soNgayQuaHan} ngày`;
} else {
    tienPhat = 200000;
    tinhTrangTra = `Quá hạn ${soNgayQuaHan} ngày - TÀI KHOẢN BỊ KHÓA`;
}

// ===== 6. IN KẾT QUẢ =====
console.log(`
                --- HỆ THỐNG MƯỢN TRẢ ---

Người dùng: ${tenNguoiDung ? tenNguoiDung.toUpperCase() : "KHÔNG XÁC ĐỊNH"}

            Quyền hạn: ${thongBaoQuyen}

            Kết quả mượn: ${ketQuaMuon}

            Tình trạng trả sách: ${tinhTrangTra}

            Tiền phạt: ${tienPhat} VNĐ
`);