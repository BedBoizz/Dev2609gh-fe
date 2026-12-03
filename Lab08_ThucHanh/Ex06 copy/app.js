$(function () {
    var sortKey = null; // Cột đang sắp xếp: "name" | "price" | null
    var sortDir = 1; // 1 = tăng dần, -1 = giảm dần

    // 1. Khởi tạo hiển thị
    $("#tbl tbody tr").each(function () {
        var $tr = $(this);

        // Đọc giá dạng số từ data-price rồi định đạng 15.000.000
        var price = Number($tr.data("price"));
        $tr.find(".price").text(price.toLocaleString("vi-VN"));

        // Tồn kho = 0 -> tô nền đỏ nhạt + thêm nhãn "Hết hàng"
        if (Number($tr.data("stock")) === 0) {
            $tr.addClass("out-of-stock");
            $tr.find(".stock").append(' <span class="badge">Hết hàng</span>');
        }
    });
    // 2. Hàm lọc dùng chung
    // Gọi ở mọi nơi: gỡ chữ, đổi danh mục, đặt lại
    function applyFilter() {
        // $.trim: bỏ khoảng trăng đầu/cuối; toLowerCase: không phân biệt hoa/thường
        var keyword = $.trim($("#search").val()).toLowerCase();
        var category = $("#category").val(); //"" nghĩa là tất cả
        var count = 0;

        $("#tbl tbody tr").each(function () {
            var name = $(this).find(".name").text().toLowerCase();

            // Điều kiện kết hợp: tên chứa từ khoá và đúng danh mục
            var okName = name.indexOf(keyword) !== -1;
            var okCat =
                category === "" || $(this).data("category") === category;
            var ok = okName && okCat;

            $(this).toggle(ok); // true -> hiện, fales -> ẩn
            if (ok) count++;
        });

        // Đếm kết quả + thông báo rỗng
        $("#count").text("Tìm thấy " + count + " sản phẩm");
        $("#empty").toggle(count === 0);
    }

    // 3. Gắn sự kiện tìm kiếm / lọc
    // "input": lọc ngay khi gõ, không cần nhấn Enter
    $("#search").on("input", applyFilter);
    $("#category").on("change", applyFilter);

    // 4. Sắp xếp
    function sortRows(comperaFn) {
        var rows = $("#tbl tbody tr").get(); // Chuyển jQuery object -> DOM
        rows.sort(comperaFn);
        $("#tbl tbody").append(rows); // append nút đã có sẽ DI CHUYỂN nó → bảng được sắp xếp lại
    }

    $("#tbl th.sortable").on("click", function () {
        var key = $(this).data("key");

        // Click lại cùng cột thì đảo chiều, cột mới thì bắt đầu từ tăng dần
        sortDir = sortKey === key ? -sortDir : 1;
        sortKey = key;

        sortRows(function (a, b) {
            if (key === "price") {
                // So sanh SỐ (không so sánh chuỗi, nếu không "200000" > 150000000)
                return ($(a).data("price") - $(b).data("price")) * sortDir;
            }

            // So sánh chữ có dấu tiếng việt
            return (
                $(a)
                    .find(".name")
                    .text()
                    .localeCompare($(b).find(".name").text(), "vi") * sortDir
            );
        });

        // Cập nhật mũi tên ▲ ▼ (CSS sẽ vẽ dựa vào class asc/desc)
        $("#tbl th").removeClass("asc desc");
        $(this).addClass(sortDir === 1 ? "asc" : "desc");
    });

    // 5. Nút đặt lại
    $("#reset").on("click", function () {
        $("#search").val("");
        $("#category").val("");
        sortKey = null;
        sortDir = 1;
        $("#tbl th").removeClass("asc desc");

        // Trả thứ tự ban đầu bằng cách sắp theo data id
        sortRows(function (a, b) {
            return $(a).data("id") - $(b).data("id");
        });
        applyFilter();
    });

    // Chạy lại lần đàu để hiển thị "Tìm thấy 8 sản phẩm"
    applyFilter();
});
