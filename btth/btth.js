let password = ""
password = prompt("mời nhập mật khẩu"); //mk đúng là admin123
let count = 0;
let flag = true;
while (password !== "admin123") {
    count++;
    if (count == 3) {
        flag = false;
        break;
    }

    password = prompt(`mật khẩu chưa đúng, còn lại ${3 - count} lần`)
}
//nếu đúng thì cho chọn chức năng
//nếu sai hiển thị thông báo

if (flag) {
    console.log("Đăng nhập thành công");

    while (true) {
        let choose = prompt(
            `Chọn chức năng:
            1 - Nhập lô sách mới
            2 - Vẽ sơ đồ kệ sách
            3 - Thoát`
        );
        if (choose === "1") {
            let n = +prompt("Bạn muốn nhập bao nhiêu cuốn sách?");
            let total = 0;
            for (let i = 0; i < n; i++) {
                let price = +prompt(`Nhập giá tiền quyển sách thứ ${i + 1}`);
                if (price <= 0) {
                    console.log(`Giá không hợp lệ, bỏ qua quyển ${i + 1}`);
                    continue;
                }
                total += price;
            }

            console.log(`Tổng giá trị nhập kho đợt này là: ${total}`);

        } else if (choose === "2") {
            for (let area = 1; area <= 3; area++) {
                for (let area = 1; shelf <= 5; shelf++) {
                    if (area === 2 && ke === 3) {
                        console.log("Khu vực 2 - Kệ 3 (Đang sửa chữa)");
                        continue;
                    }
                    console.log(`Khu vực ${area} - Kệ ${shelf}`);
                }
            }

        } else if (choose === "3") {
            console.log("Hẹn gặp lại");
            break;

        } else {
            console.log("Lựa chọn không hợp lệ");
        }
    }

} else {
    console.log("Hệ thống bị khóa – đăng nhập quá số lần cho phép");
}