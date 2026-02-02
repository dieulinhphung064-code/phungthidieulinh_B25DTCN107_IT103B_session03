let totalBooks = 0;          
let lostBooks = 0;          
let outOfStockBooks = 0;     
let manyStockBooks = 0;     
let normalStockBooks = 0;   

while (true) {
    let continueCheck = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)").trim().toLowerCase();
    if (continueCheck === "không") {
        break;
    }
    if (continueCheck === "có") {
        let bookCode = prompt("Nhập mã sách (không được để trống):").trim();
        if (bookCode === "") {
            console.log("Mã sách không hợp lệ");
            continue;
        }
        let bookName = prompt("Nhập tên sách:");
        let quantity = Number(prompt("Nhập số lượng thực tế đang có trong kho (số nguyên ≥ 0):"));
        let status = Number(prompt("Nhập tình trạng sách (1-Bình thường / 2-Mất):"));
        totalBooks++;
        if (status === 2) {
            console.log("Sách mất");
            lostBooks++;
        }
        else if (status === 1) {
            if (quantity === 0) {
                console.log("Sách hết hàng (vẫn còn trong hệ thống)");
                outOfStockBooks++;
            } else if (quantity >= 10) {
                console.log("Sách tồn kho nhiều");
                manyStockBooks++;
            } else if (quantity >= 1 && quantity <= 9) {
                console.log("Sách tồn kho bình thường");
                normalStockBooks++;
            } else {
                console.log("Số lượng không hợp lệ");
            }
        }
        else {
            console.log("Tình trạng sách không hợp lệ");
        }
    } else {
        console.log("Vui lòng nhập 'có' hoặc 'không'");
    }
}

console.log("===== BÁO CÁO KIỂM KÊ =====");
console.log("Tổng số sách đã kiểm kê:", totalBooks);
console.log("Số sách mất:", lostBooks);
console.log("Số sách hết hàng:", outOfStockBooks);
console.log("Số sách tồn kho nhiều:", manyStockBooks);
console.log("Số sách tồn kho bình thường:", normalStockBooks);
