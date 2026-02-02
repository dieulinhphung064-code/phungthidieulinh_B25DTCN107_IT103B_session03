let requestExtend;
let borrowerName;
let bookTitle;
let borrowedDays;
let extendDays;
let successCount = 0;
let failCount = 0;

do {
    requestExtend = prompt("Có yêu cầu gia hạn mới không? (có/không)").trim().toLowerCase();
    if (requestExtend === "không") {
        console.log("Thoát chương trình");
        break;
    }

    if (requestExtend === "có") {
        borrowerName = prompt("Nhập tên người mượn");
        bookTitle = prompt("Nhập tên sách");
        borrowedDays = Number(prompt("Số ngày đã mượn hiện tại (số nguyên ≥ 1)"));
        extendDays = Number(prompt("Số ngày muốn gia hạn thêm (số nguyên ≥ 1)"));
        if (borrowedDays > 45) {
            console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
            failCount++;
        } else if (borrowedDays + extendDays > 60) {
            console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
            failCount++;
        } else {
            console.log("Gia hạn thành công");
            successCount++;
        }
    } else {
        console.log("Lỗi");
    }

} while (true);
console.log(`
Số lần gia hạn thành công: ${successCount}
Số lần gia hạn không thành công: ${failCount}
`);
