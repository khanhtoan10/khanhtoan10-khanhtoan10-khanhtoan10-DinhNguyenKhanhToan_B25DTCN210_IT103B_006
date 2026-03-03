let books = [
    { id: "B01", name: "Dế Mèn Phiêu Lưu Ký", price: 50000, author: "Tô Hoài", category: "Tiểu thuyết" },
    { id: "B02", name: "Nhà Giả Kim", price: 75000, author: "Paulo Coelho", category: "Tiểu thuyết" },
    { id: "B03", name: "Tư Duy Nhanh Và Chậm", price: 120000, author: "Daniel Kahneman", category: "Kinh tế" },
    { id: "B04", name: "Lược Sử Thời Gian", price: 150000, author: "Stephen Hawking", category: "Khoa học" }
];

let validCategories = ["Tiểu thuyết", "Kinh tế", "Khoa học", "Lịch sử"];

let choice;

while (choice !== 0) {

    choice = Number(prompt(`
===== QUẢN LÝ KHO SÁCH =====
1. Hiển thị sách
2. Thêm sách
3. Xóa sách
4. Cập nhật sách
5. Tìm sách
6. Lọc theo thể loại
7. Tổng giá trị kho
8. Sắp xếp theo giá
9. Tìm theo khoảng giá
0. Thoát
`));

    if (choice === 1) {
        console.table(books);
    }

    else if (choice === 2) {

        let id = prompt("Nhập ID:");
        let name = prompt("Nhập tên sách:");
        let price = Number(prompt("Nhập giá:"));
        let author = prompt("Nhập tác giả:");
        let category = prompt("Nhập thể loại:");

        let idExists = false;
        let nameExists = false;

        for (let i = 0; i < books.length; i++) {
            if (books[i].id === id) idExists = true;
            if (books[i].name === name) nameExists = true;
        }

        if (idExists) {
            alert("ID sách đã tồn tại, vui lòng chọn ID khác.");
        }
        else if (nameExists) {
            alert("Tên sách đã có trong kho.");
        }
        else if (isNaN(price) || price <= 0) {
            alert("Giá sách phải là số và lớn hơn 0.");
        }
        else if (!validCategories.includes(category)) {
            alert("Thể loại không hợp lệ. Phải là một trong các giá trị: 'Tiểu thuyết', 'Kinh tế', 'Khoa học', 'Lịch sử'.");
        }
        else {
            books.push({ id, name, price, author, category });
            alert("Đã thêm sách: " + name);
        }
    }

    else if (choice === 3) {

        let name = prompt("Nhập tên sách cần xóa:");
        let index = -1;

        for (let i = 0; i < books.length; i++) {
            if (books[i].name === name) {
                index = i;
                break;
            }
        }

        if (index === -1) {
            alert("Tên sách không tồn tại");
        } else {
            if (confirm("Bạn có chắc muốn xóa?")) {
                books.splice(index, 1);
                alert("Xóa sách thành công!");
            }
        }
    }
    else if (choice === 4) {

        let name = prompt("Nhập tên sách cần cập nhật:");
        let found = false;

        for (let i = 0; i < books.length; i++) {
            if (books[i].name === name) {

                let newPrice = Number(prompt("Nhập giá mới:", books[i].price));
                let newCategory = prompt("Nhập thể loại mới:", books[i].category);

                if (isNaN(newPrice) || newPrice <= 0) {
                    alert("Giá sách phải là số và lớn hơn 0");
                }
                else if (!validCategories.includes(newCategory)) {
                    alert("Thể loại không hợp lệ, phải là một trong các giá trị: 'Tiểu thuyết', 'Kinh tế', 'Khoa học', 'Lịch sử'");
                }
                else {
                    books[i].price = newPrice;
                    books[i].category = newCategory;
                    alert("Đã cập nhật sách: " + name);
                }

                found = true;
                break;
            }
        }

        if (!found) {
            alert("Tên sách không tồn tại!");
        }
    }

    else if (choice === 5) {

        let type = prompt("1. Tìm theo tên | 2. Tìm theo tác giả");

        if (type === "1") {
            let name = prompt("Nhập tên:");
            let found = false;

            for (let i = 0; i < books.length; i++) {
                if (books[i].name === name) {
                    console.log("Sách tìm thấy:",
                        books[i].name,
                        "| Tác giả:", books[i].author,
                        "| Giá:", books[i].price);
                    found = true;
                    break;
                }
            }

            if (!found) alert("Không tìm thấy sách theo tên.");
        }

        if (type === "2") {
            let author = prompt("Nhập tác giả:");
            let found = false;

            for (let i = 0; i < books.length; i++) {
                if (books[i].author === author) {
                    console.log("Sách:", books[i].name);
                    found = true;
                }
            }

            if (!found) alert("Không tìm thấy sách theo tác giả.");
        }
    }

    else if (choice === 9) {

        let min = Number(prompt("Nhập giá thấp:"));
        let max = Number(prompt("Nhập giá cao:"));

        if (isNaN(min) || isNaN(max) || min <= 0 || max <= 0 || min >= max) {
            alert("Khoảng giá không hợp lệ.");
        } else {

            let found = false;

            for (let i = 0; i < books.length; i++) {
                if (books[i].price >= min && books[i].price <= max) {
                    console.log("Sách:", books[i].name);
                    found = true;
                }
            }

            if (!found) {
                alert("Không có sách trong khoảng giá này");
            }
        }
    }

    else if (choice === 0) {
        alert("Đã thoát chương trình!");
    }

    else {
        alert("Lựa chọn không hợp lệ!");
    }
}