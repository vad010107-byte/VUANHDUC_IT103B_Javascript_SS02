// 1. Khai báo biến lưu thông tin sách mượn
let tenSach = prompt("Nhập tên sách:");
let tenNguoiMuon = prompt("Nhập tên người mượn:");
let mucDoYeuThich = prompt("Nhập mức độ yêu thích (1 - 5):");

// Ép kiểu sang số
mucDoYeuThich = Number(mucDoYeuThich);

// 2. Kiểm tra mức độ yêu thích và in thông báo
if (mucDoYeuThich === 5 || mucDoYeuThich === 4) {
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
} 
else if (mucDoYeuThich === 3) {
    console.log("Sách này khá ổn, có thể mượn");
} 
else if (mucDoYeuThich === 2 || mucDoYeuThich === 1) {
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
} 
else {
    console.log("Mức độ yêu thích không hợp lệ (chỉ từ 1 đến 5)");
}