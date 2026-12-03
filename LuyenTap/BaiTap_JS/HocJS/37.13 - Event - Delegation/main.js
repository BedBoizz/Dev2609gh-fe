//37.13 - Event - Event delegation
//1. ngăn submit mặc định của form
//2.khi nhấn submit thì thêm 1 li vào ul

const form = document.querySelector("#form");
const list_item = document.getElementById("list_item");
form.addEventListener("submit", function (e) {
    e.preventDefault(); //ngăn submit mặc định của form
    // Lấy giá trị của username và message
    const username = document.getElementById("username").value;
    const message = document.getElementById("message").value;

    // Tạo thẻ li
    const newLi = document.createElement("li");
    newLi.textContent = username + ":" + message;

    // Thêm vào thẻ ul
    list_item.append(newLi);

    // reset form
    form.reset();
});

//3. Xóa phần tử li khi click vào, không dùng event delegation
//chọn tất cả thẻ li
// const lis = document.querySelectorAll("li");
// console.log(lis);
// // Duyệt qua danh sách li
// for (let li of lis) {
//     // Lắng nghe sự kiện click vào thẻ li
//     li.addEventListener("click", function () {
//         //Xoá thẻ li
//         li.remove();
//     });
// }

// Vấn đề: khi thêm 1 li mới vào ul,
//thì li đó không có sự kiện click
//Xóa phần tử li khi click vào dùng event delegation

list_item.addEventListener("click", function (e) {
    const li = e.target;
    // Kiểm tra xem thẻ có được click có phải thẻ li ko
    if (li.tagName === "LI") {
        li.remove();
    }
});
