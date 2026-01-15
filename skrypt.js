// Animacja nagłówka
$(document).ready(function() {
    $("#naglowek").css("opacity", "1");
    $(".podtytul").css("opacity", "1");
});

// Pokaż / ukryj opis
$("#przycisk-opis").click(function() {
    $("#dodatkowy-opis").slideToggle();
});

// Powiększanie zdjęcia
$(".galeria img").click(function() {
    $("#zdjecie-powiekszone").attr("src", $(this).attr("src"));
    $("#powiekszenie").fadeIn();
});

$("#powiekszenie").click(function() {
    $("#powiekszenie").fadeOut();
});

// *** PŁYNNE PRZEJŚCIA SEKCJI ***
$(window).on("scroll", function() {
    $(".fade, .fade2").each(function() {
        let pozycja = $(this).offset().top;
        let ekran = $(window).scrollTop() + $(window).height() - 100;

        if (ekran > pozycja) {
            $(this).css({
                opacity: "1",
                transform: "translateY(0)"
            });
        }
    });
});

// *** PŁYNNE PRZEWIJANIE między podstronami (one-page) ***
$("nav a").click(function(e) {
    e.preventDefault();
    let cel = $(this).attr("href");

    $("html, body").animate({
        scrollTop: $(cel).offset().top - 20
    }, 600);
});

// Walidacja formularza
$("#formularz").submit(function(e) {
    e.preventDefault();

    if (
        $("#pole-imie").val() === "" ||
        $("#pole-email").val() === "" ||
        $("#pole-wiadomosc").val() === ""
    ) {
        $("#komunikat").text("Wszystkie pola muszą być wypełnione!").css("color", "red");
    } else {
        $("#komunikat").text("Wiadomość wysłana!").css("color", "#68c07c");
    }
});
