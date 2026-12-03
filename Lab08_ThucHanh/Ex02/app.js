$(function () {
    // Nút #btnCss đổi màu nền và chữ
    $("#btnCss").on("click", function () {
        $("#box").css({ "background-color": "green", color: "yellow" });
    });
    // Nút #btnAdd thêm class active
    $("#btnAdd").on("click", function () {
        $(this).addClass("active");
    });
    // Nút #btnAdd xoá class active
    $("#btnRemove").on("click", function () {
        $("#btnAdd").removeClass("active");
    });
    // bật/tắt class toggle của chính nó
    $("#btnToggle").on("click", function () {
        $(this).toggleClass("toggle");
    });
    $("#btnImg").on("click", function () {
        var cu = $("#myImage").attr("src");
        $("#myImage").attr(
            "src",
            "https://picsum.photos/id/237/200"
        );
        $("#info").text(
            "Trước: " + cu + " | Sau: " + $("#myImage").attr("src"),
        );
    });
});
