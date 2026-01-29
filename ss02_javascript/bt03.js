// 1. Khai báo biến lưu thông tin sách
let tenSach = prompt("Nhập tên sách:");
let theLoai = prompt("Nhập thể loại sách (Khoa học, Lịch sử, Văn học, Truyện):");
let tinhTrang = prompt("Nhập tình trạng sách (co san / da muon):");

// 2. Chuẩn hóa dữ liệu (tránh lỗi hoa – thường)
theLoai = theLoai.toLowerCase();
tinhTrang = tinhTrang.toLowerCase();

// 3. Kiểm tra và phân loại sách
if (theLoai === "khoa học" || theLoai === "lịch sử") {
    if (tinhTrang === "co san") {
        console.log("Sách này có sẵn trong thư viện");
    } else {
        console.log("Sách đã được mượn");
    }
} 
else if (theLoai === "văn học" || theLoai === "truyện") {
    console.log("Sách này có thể đọc giải trí");
} 
else {
    console.log("Thể loại sách không hợp lệ");
}
