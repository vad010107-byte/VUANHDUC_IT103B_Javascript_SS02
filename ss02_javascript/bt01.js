// Khai báo biến và lấy dữ liệu từ người dùng
let tenSach = prompt("Nhập tên sách:");
let tacGia = prompt("Nhập tên tác giả:");
let namXuatBan = parseInt(prompt("Nhập năm xuất bản:"));

// Lấy năm hiện tại
let namhientai=2026;

// Kiểm tra và in thông báo
if (namXuatBan === namhientai) {
    console.log("Đây là sách mới!");
} else if (namhientai - namXuatBan <= 5) {
    console.log("Sách khá mới");
} else {
    console.log("Sách đã cũ");
}

// In thêm thông tin sách (không bắt buộc nhưng rõ ràng hơn)
console.log("Tên sách:", tenSach);
console.log("Tác giả:", tacGia);
console.log("Năm xuất bản:", namXuatBan);