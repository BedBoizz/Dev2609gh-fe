//37.7 keyboard events and event object
const inp = document.querySelector("#inp");
inp.addEventListener("keydown", function () {
    console.log("KEYDOWN!");
});

inp.addEventListener("keyup", function () {
    console.log("KEYUP!");
});

// //event object
// inp.addEventListener("keyup", function (e) {
//     console.log(e);
// });
//event object
inp.addEventListener("keyup", function (e) {
    console.log(e.key);
    console.log(e.code);
});

// Ví dụ, nếu ngươi dùng bấm phím r
// thì thay đổi màu nền của trang web
document.addEventListener("keydown", function (e) {
    if (e.code === "KeyR") {
        document.body.style.backgroundColor = "cyan";
    }
});
