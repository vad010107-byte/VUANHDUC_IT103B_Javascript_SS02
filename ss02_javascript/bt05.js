// Lấy dữ liệu từ người dùng
let tenSach = prompt("Nhập tên sách:");
let trangThai = prompt("Nhập trạng thái sách (có sẵn / đã mượn):");
let namXuatBan = Number(prompt("Nhập năm xuất bản:"));

// Năm hiện tại (không đổi nên dùng const)
const namHienTai = new Date().getFullYear();

// Tính số năm đã xuất bản
let soNamXuatBan = namHienTai - namXuatBan;

// Kiểm tra điều kiện
if (trangThai === "có sẵn" && soNamXuatBan <= 5) {
    console.log("Sách này mới và có sẵn để mượn");
} 
else if (trangThai === "đã mượn" && soNamXuatBan <= 10) {
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
} 
else if (trangThai === "đã mượn" && soNamXuatBan > 10) {
    console.log("Sách này đã mượn và khá cũ");
} 
else if (trangThai === "có sẵn" && soNamXuatBan > 5) {
    console.log("Sách này có sẵn nhưng đã lâu năm");
} 
else {
    console.log("Thông tin sách không hợp lệ");
}