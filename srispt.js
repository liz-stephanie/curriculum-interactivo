$(document).ready(function () {

    // 1️⃣ CAMBIAR TEMA (evento click)
    $("#btnTema").click(function () {
        $("body").toggleClass("oscuro");
    });

    // 2️⃣ ANIMACIÓN AL HACER SCROLL (evento scroll)
    $(window).on("scroll", function () {
        $(".seccion").each(function () {
            let top = $(this).offset().top;
            let scroll = $(window).scrollTop();
            let height = $(window).height();

            if (scroll + height > top + 100) {
                $(this).css({ "opacity": "1", "transform": "translateY(0)" });
            }
        });
    });

    // 3️⃣ VALIDACIÓN EN TIEMPO REAL (evento keyup)
    $("#nombre").keyup(function () {
        if ($(this).val().length < 3) {
            $(this).next(".error").text("Nombre muy corto");
        } else {
            $(this).next(".error").text("");
        }
    });

    $("#email").keyup(function () {
        let email = $(this).val();
        let regex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!regex.test(email)) {
            $(this).next(".error").text("Email no válido");
        } else {
            $(this).next(".error").text("");
        }
    });

    // CAMBIAR COLOR DE SECCIÓN
    $("#btnColor").click(function () {
        $("#sobre-mi").toggleClass("bg-warning");
    });

});
