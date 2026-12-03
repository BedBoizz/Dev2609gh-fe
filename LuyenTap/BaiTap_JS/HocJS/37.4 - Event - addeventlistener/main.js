//37.4 - Event - addEventListener
//cú pháp: element.addEventListener(event, function, options)
//element: phần tử muốn thêm sự kiện
//event: tên sự kiện
//function: hàm xử lý sự kiện
//options: object, chứa các thuộc tính của sự kiện

// 2. Lấy phần tử
const btn3 = document.getElementById("btn3");

// 2. Thêm sự kiện
// 2.1 Sử dụng với function expression
// btn3.addEventListener("click", function () {
//     alert("Bạn đã click");
// });

// 2.2 Sử dụng với function declaration
// function handleClick() {
//     alert("Bạn đã click");
// }

// btn3.addEventListener("click", handleClick);

// 2.3 Sử dụng với arrow function
btn3.addEventListener("click", () => {
    alert("Bạn đã click");
});

// 3. Lợi ích của addEventListencer
// 3.1 Có thể thêm nhiều sự kiện cho cùng 1 phần tử
// lấy phần tử
const btn4 = document.getElementById("btn4");
// Hàm sự kiện 1:
function handleClick1() {
    alert("Bấm lần 1");
}

// Hàm sự kiện 2:
function handleClick2() {
    alert("Bấm lần 2");
}
// btn4.addEventListener("click", handleClick1);
// btn4.addEventListener("click", handleClick2);

// Thử với cách cũ Dom level 0 Event Handing
// Không thể thêm cùng 1 sử kiện cho 1 phần tử
// btn4.onclick = handleClick1;
// btn4.onclick = handleClick2;
// Về cơ bản sự kiện 1 bị ghi đè bởi sự kiện 2

// 3.2 Có thể xoá sự kiện
// btn4.removeEventListener("click", handleClick1);
// 3.3 Có thể sử dụng sử kiện với options
btn4.addEventListener("click", handleClick1, { once: true });
btn4.addEventListener("click", handleClick2);
