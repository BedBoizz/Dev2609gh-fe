$(document).ready(function () {
    $("#btnGet").click(function () {
        // 1. Lấy dữ liệu
        var ndp1 = $("#p1").text();
        var ndClass = $(".p-class").html();
        var ndVal = $("#txtName").val();
        // 2. Hiển thị dữ liệu
        $("#h31").text(ndp1);
        $(".h-32").html("<span style='color:red'>" + ndClass + "</span>");
        $("#h33").text("Xin chào, " + ndVal);
        // 3. Duyệt danh sach bằng each()
        $("#dsP").empty();
        $("#zone1 > p").each(function (i, el) {
            $("#dsP").append($("<li>").text(i + 1 + ". " + $(el).text()));
        });
    });
});

