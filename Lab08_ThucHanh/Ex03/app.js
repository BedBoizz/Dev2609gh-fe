$(function () {
    $("#form").on("submit", function (e) {
        e.preventDefault(); // Không sumbit/tải lại trang
        var name = $("#txtName").val().trim();  // Họ tên
        var gt = $("input[name= 'gioiTinh']:checked").val();    // Giới tính
        var st = $("input[name= 'chkSothich']:checked")     // Sở thích
            .map(function () {
                return this.value;
            })
            .get()
            .join(", ");
        // In ra kết quả
        $("#ketQua")
            .empty()
            .append($("<h2>").text("Xin chào, " + (name || "bạn")))
            .append($("<p>").text("Giới tính:" + gt))
            .append($("<p>").text("Sở thích:" + (st || "Chưa chọn")))
            .slideDown();
    });

    // Nút thay đổi tên: gán Devmaster Academy!
    $("#btnChange").on("click", function () {
        $("#txtName").val("Devmaster Academy!").focus().trigger("keyup");
    });
    // Vừa gõ vừa hiển thị số ký tự đã nhập
    $("#txtName").on("keyup", function () {
        $("#count").text($(this).val().length + " ký tự");
    });
});
