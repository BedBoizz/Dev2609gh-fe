//37.9 Ví dụ vận dụng preventDefault and form events
const form = document.querySelector("#login");
const userName = document.querySelector("#name");
//Chọn thẻ ul cha
const list = document.querySelector("#list");
const passworrd = document.querySelector("#password");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    console.log(userName.value);
    //Tạo thẻ mới li mới
    const newLi = document.createElement("li");
    newLi.innerText = userName.value;
    list.append(newLi);
    // Reset input
    userName.value = "";
    passworrd.value = "";
});

// Ngăn ko cho thẻ a chuyển hướng
const link = document.querySelector("a");
link.addEventListener("click", function (e) {
    e.preventDefault();
    console.log("Link was clicked");
});
