let total = +prompt("Hôm nay có bao nhiêu lượt trả sách?");
let Count = 0;

for (let i = 1; i <= total; i++) {
    console.log(`Lượt trả sách thứ ${i}`);

    let name = prompt("Nhập tên người trả:");
    let bookName = prompt("Nhập tên sách:");

    let days = +prompt("Nhập số ngày đã mượn (>= 1):");
    while (days < 1 || isNaN(days)) {
        days = +prompt("Số ngày không hợp lệ, vui lòng nhập lại (>= 1):");
    }

    if (days <= 14) {
        console.log("Trả đúng hạn");
    } else if (days <= 21) {
        console.log("Trả muộn nhẹ - Phạt nhắc nhở");
        lateCount++;
    } else {
        console.log("Quá hạn nghiêm trọng - Cần ghi biên bản phạt");
        Count++;
    }
}

console.log("    THỐNG KÊ CUỐI NGÀY    ");
console.log("Tổng số lượt trả sách: " + total);
console.log("Số lượt trả muộn (>= 15 ngày): " + Count);

