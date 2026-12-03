//37.5 - Bài tập JS 36 - Radom Color
const btn = document.getElementById("btn");

// Cách 1:
// btn.addEventListener("click", function () {
//     const r = Math.floor(Math.random() * 256); // 0-255
//     const g = Math.floor(Math.random() * 256); // 0-255
//     const b = Math.floor(Math.random() * 256); // 0-255
//     const colorCode = `rgb(${r},${g},${b})`;
//     // Thay đổi màu nền của body
//     // document.body.style.backgroundColor = "red";
//     document.body.style.backgroundColor = `${colorCode}`;
//     const h1 = document.getElementById("title");
//     h1.textContent = `${colorCode}`;
// });

// Cách 2:

btn.addEventListener("click", function () {
    // Thay đổi màu nền của body
    // document.body.style.backgroundColor = "red";
    document.body.style.backgroundColor = changeColor();
    const h1 = document.getElementById("title");
    h1.textContent = changeColor();
});
function changeColor() {
    const r = Math.floor(Math.random() * 256); // 0-255
    const g = Math.floor(Math.random() * 256); // 0-255
    const b = Math.floor(Math.random() * 256); // 0-255
    return `rgb(${r},${g},${b})`;
}
