$(function () {
    $(".a").hide(); // Ẩn tất cả phần trả lời class a

    $(".q").on("click", function () {
        // Bấm bảo class q
        var $a = $(this).next(".a");
        $(".a").not($a).slideUp(200); // Hiệu ứng trượt lên 200mlg
        $(".q").not(this).removeClass("open"); // Xoá class open
        $a.slideToggle(200); // Hiệu ứng trượt xuống 200mlg
        $(this).toggleClass("open"); // Thêm class open
    });

    // Nút thông báo
    $("#btnFade").on("click", function () {
        $("#msg")
            .stop(true, true)
            .fadeIn(300) // Hiệu ứng hiện 300
            .delay(1500) // Làm chậm 1500
            .fadeOut(300); // Hiệu ứng thoát 300
    });

    $("#btnMove").on("click", function () {
        $("#ball")
            .stop(true) // xóa hàng đợi cũ để bấm liên tục không bị lặp hiệu ứng
            .animate({ left: "300px" }, 800)
            .animate({ left: "0px" }, 800);
    });
});
