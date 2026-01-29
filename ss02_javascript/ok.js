
let hoTen = prompt("Nhập họ và tên của bạn:");

let ngaySinh = prompt("Nhập ngày sinh (ví dụ: 15):");



hoTen = hoTen.trim();
let maTen = hoTen.slice(-3).toUpperCase();

let thangHienTai = new Date().getMonth() + 1;


let maNgauNhien = maTen + thangHienTai + ngaySinh;


console.log("Mã của bạn là: " + maNgauNhien);