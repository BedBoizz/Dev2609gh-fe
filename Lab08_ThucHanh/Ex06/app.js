$(function () {
    // 1. Bảng quy tắc rules
    var rules = {
        hoTen: function (v) {
            return v.trim().length >= 3;
        },
        email: function (v) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        },
        sdt: function (v) {
            return /^(0|\+84)\d{9}$/.test(v);
        },
        mk: function (v) {
            return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(v);
        },
        mk2: function (v) {
            return v !== "" && v === $("#mk").val();
        },
        dieuKhoan: function () {
            return $("[name=dieuKhoan]").prop("checked");
        },
    };

    // 2. Hàm validateField
    function validateField($f) {
        var ok = rules[$f.attr("name")]($f.val());
        $f.toggleClass("is-invalid", !ok).toggleClass("is-valid", ok);
        $f.next(".error").text(ok ? "" : $f.data("msg"));
        return ok;
    }

    // 3. Sự kiện blur và input
    var $fields = $("#regForm :input[name]");

    $fields.on("blur", function () {
        validateField($(this));
    });

    $fields.on("input change", function () {
        if ($(this).hasClass("is-invalid")) validateField($(this));
    });

    // 4. Sửa mật khẩu thì kiểm tra lại ô nhập lại (Nếu đã nhập)
    $("#mk").on("input", function () {
        if ($("#mk2").val() !== "") validateField($("#mk2"));
    });

    // 5. Submit
    $("#regForm").on("submit", function (e) {
        e.preventDefault();
        var firstError = null;

        $fields.each(function () {
            if (!validateField($(this)) && !firstError) {
                firstError = $(this);
            }
        });

        if (firstError) {
            firstError.focus();
            return;
        }

        $(this).fadeOut(function () {
            $("#success")
                .html(
                    "Đăng ký thành công! <br>Họ tên: " +
                        $("[name=hoTen]").val() +
                        "<br>Email: " +
                        $("[name=email]").val(),
                )
                .fadeIn();
        });
    });

    // 6. Ẩn/hiện mật khẩu
    $(".toggle-pw").on("click", function () {
        var $pw = $($(this).data("target")); // Lấy ô nhập từ data-target

        var isPw = $pw.prop("type") === "password";
        $pw.prop("type", isPw ? "text" : "password");
        $(this).text(isPw ? "Ẩn" : "Hiện");
    });

    // 7. Thanh độ mạnh mật khẩu
    $("#mk").on("input", function () {
        var v = $(this).val(),
            score = 0;
        if (v.length >= 8) score++;
        if (/[a-z]/.test(v) && /[A-Z]/.test(v)) score++;
        if (/\d/.test(v)) score++;

        var leves = [
            { text: "", color: "#ddd", width: "0%" },
            { text: "Yếu", color: "red", width: "33%" },
            { text: "Trung bình", color: "orange", width: "66%" },
            { text: "Mạnh", color: "green", width: "100%" },
        ];

        var lv = v === "" ? leves[0] : leves[Math.max(score, 1)];

        $("#strengthBar")
            .css({ background: lv.color, width: lv.width })
            .text(lv.text);
    });
});
