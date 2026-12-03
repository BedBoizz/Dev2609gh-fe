const child = document.querySelector("#child");
const grandparent = document.querySelector("#grandparent");
const parent = document.querySelector("#parent");

// child.addEventListener("click", function () {
//     console.log("child clicked");
// });

// parent.addEventListener("click", function () {
//     console.log("parent clicked");
// });

// grandparent.addEventListener("click", function () {
//     console.log("grandparent clicked");
// });

//Tuy chúng ta chỉ click vào thẻ con,
//nhưng do các thẻ cha của nó cũng có sự kiện click nên khi click vào thẻ con thì sẽ lan ra các thẻ cha của nó
//Đây được gọi là Event Bubbling

//Để ngăn event bubbling, chúng ta sử dụng phương thức stopPropagation()
child.addEventListener("click", function (e) {
    e.stopPropagation();
    console.log("child clicked");
});

parent.addEventListener("click", function (e) {
    e.stopPropagation();
    console.log("parent clicked");
});

grandparent.addEventListener("click", function () {
    console.log("grandparent clicked");
});
