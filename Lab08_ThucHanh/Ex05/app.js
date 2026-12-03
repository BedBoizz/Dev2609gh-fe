// 1. Thêm công việc

function themViec() {
    var noiDung = $("#txt-new").val().trim();
    if (noiDung === "") {
        // Nếu ô input không có nội dung
        alert("Vui lòng nhập nội dung công việc! ");
        return;
    }
    var $li = $("<li>") // Tạo thẻ li
        .addClass("item") // thêm class item thẻ li
        .append($("<input>", { type: "checkbox", class: "chk" })) // Tạo thẻ input, thêm kiểu dữ liệu checkbox và class: "chk"
        .append($("<span>").addClass("txt").text(noiDung))
        .append($("<button>").addClass("btn-del").text("X")); //Tạo thẻ button, thêm class= "btn-del", text= "p"
    $("#list").append($li);
    $("#txt-new").val("").focus();
    capNhatDem();
    apDungLoc();
}

// 2. Gắn thêm nút sự kiện (nút và Enter)
$("#btn-add").on("click", themViec);
$("#txt-new").on("keydown", function (e) {
    if (e.key === "Enter") themViec();
});

$("#list").on("change", ".chk", function () {
    $(this).closest("li").toggleClass("done", this.checked);
    capNhatDem();
    apDungLoc(); // Để lọc vẫn dùng sau khi tíck
});

$("#list").on("click", ".btn-del", function () {
    $(this)
        .closest("li")
        .fadeOut(250, function () {
            $(this).remove();
            capNhatDem();
        });
});

// 4. Bộ đếm
function capNhatDem() {
    $("#count").text($("#list li:not(.done)").length);
}

// 5. Bộ lọc
var boLoc = "all";

function apDungLoc() {
    $("#list li").each(function () {
        var xong = $(this).hasClass("done");
        var hienThi =
            boLoc === "all" ||
            (boLoc === "active" && !xong) ||
            (boLoc === "done" && xong);
        $(this).toggle(hienThi);
    });
}

$(".filters button").on("click", function () {
    boLoc = $(this).data("filter");
    $(".filters button").removeClass("active");
    $(this).addClass("active");
    apDungLoc();
});

// Xoá hết
$("#btn-clear").on("click", function () {
    $("#list li.done").remove();
    capNhatDem();
});
