$(document).ready(function(){
    // Инициализация слайдера с синхронизацией
    $('.slider-for').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        fade: true,
        asNavFor: '.slider-nav',
        prevArrow: '<button type="button" class="slick-prev"><img src="/static/images/icons/move-left.svg" alt="Previous"></button>',
        nextArrow: '<button type="button" class="slick-next"><img src="/static/images/icons/move-right.svg" alt="Next"></button>'
    });

    $('.slider-nav').slick({
        slidesToShow: 5,
        slidesToScroll: 1,
        asNavFor: '.slider-for',
        dots: false,
        arrows: false,
        centerMode: false,
        focusOnSelect: true,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1
                }
            }
        ]
    });

    // Инициализация Fancybox
    Fancybox.bind('[data-fancybox="gallery"]', {
        Toolbar: {
            display: {
                left: ["infobar"],
                middle: [
                    "zoomIn",
                    "zoomOut",
                    "toggle1to1",
                    "rotateCCW",
                    "rotateCW",
                    "flipX",
                    "flipY",
                ],
                right: ["slideshow", "thumbs", "close"],
            },
        },
    });

    // Обработка клика по мобильному меню
    $('.navbar-toggler').on('click', function() {
        $('.menu-items').toggleClass('show-mobile');
    });
});