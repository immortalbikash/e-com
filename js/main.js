$(document).ready(function () {
    $( "#tabs" ).tabs();
    $(".one").owlCarousel({
        items: 1,
        loop: true,
        nav: true,
    });
    $(".four").owlCarousel({
        items: 4,
        loop: true,
        nav: true,
        margin: 20,
        responsiveClass: true,
        responsive: {
            0: {
                items: 1,
                nav: true
            },
            600: {
                items: 2,
                nav: false
            },
            1000: {
                items: 4,
                nav: true,
                loop: false
            }
        }
    });
});