let total = +prompt("Hôm nay có bao nhiêu lượt mượn sách?");
for (let i = 1; i <= total; i++) {
    console.log(`Lượt mượn thứ  ${i} `);
    let name = prompt("Nhập tên người mượn:");
    let bookName = prompt("Nhập tên sách:");
    let days = +prompt("Nhập số ngày mượn (1 - 30):");

    if (days < 1 || days > 30) {
        console.log("Số ngày mượn không hợp lệ");
    } else if (days > 14) {
        console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
    } else {
        console.log("Mượn thành công");
    }
}

console.log("THỐNG KÊ CUỐI NGÀY");
console.log("Tổng số lượt mượn sách hôm nay là: " + total);

