let req;             
let totalReq = 0;       
let review = 0;     
let success = 0;     
let fail = 0;      
do {
    req = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)").trim().toLowerCase();
    if (req === "không") {
        console.log("Kết thúc chương trình");
        break;
    }
    if (req === "có") {
        totalReq++;

        let user = prompt("Nhập tên người đặt trước");
        let code = prompt("Nhập mã sách muốn đặt trước");
        let name = prompt("Nhập tên sách muốn đặt trước");
        let waitDay = +prompt("Số ngày dự kiến chờ");
        let priority = +prompt(`
            1 = Sinh viên bình thường
            2 = Giảng viên / Nghiên cứu sinh
            3 = Nhân viên thư viện / Đặc cách
        `);

        if (waitDay > 45) {
            console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
            fail++;
        }
        else if (priority === 3) {
            console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
            success++;
        }
        else if (priority === 2 && waitDay <= 30) {
            console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
            success++;
        }
        else if (priority === 1 && waitDay <= 21) {
            console.log("Đặt trước thành công");
            success++;
        }
        else {
            console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
            review++;
        }

    } else {
        console.log("Vui lòng nhập 'có' hoặc 'không'");
    }

} while (true);
console.log(`
    Tổng số yêu cầu đã xử lý: ${totalReq}
    Số yêu cầu được đặt trước thành công: ${success}
    Số yêu cầu bị từ chối: ${fail}
    Số yêu cầu chờ xét duyệt: ${review}
`);
