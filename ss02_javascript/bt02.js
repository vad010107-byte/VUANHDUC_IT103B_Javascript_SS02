// Khai báo biến và lấy dữ liệu từ người dùng
let soLuongSach =prompt("Nhập số lượng sách trong thư viện:");

// Kiểm tra và in thông báo
if (soLuongSach < 10) {
    console.log("Thư viện có ít sách");
} else if (soLuongSach >= 10 && soLuongSach <= 20) {
    console.log("Thư viện có số lượng sách vừa đủ");
} else if (soLuongSach > 20) {
    console.log("Thư viện có nhiều sách");
} else {
    console.log("Dữ liệu không hợp lệ");
}