$(document).ready(function(){
    $('.pic-slider').slick({
        arrows:true,
        dots:false,
        auoplay:true,
        slidesToShow: 2,
        slidesToScroll: 1,
        centerMode:true,
        centerPadding: '200px',
        responsive: [
            {
              breakpoint: 1024,
              settings: {
                slidesToShow: 3,
                slidesToScroll: 3,
                infinite: true,
                dots: true
              }
            },
            {
              breakpoint: 600,
              settings: {
                slidesToShow: 2,
                slidesToScroll: 2
              }
            },
            {
              breakpoint: 480,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                centerPadding: '10px',
                centerMode:false,
              }
            }
            // You can unslick at a given breakpoint now by adding:
            // settings: "unslick"
            // instead of a settings object
          ]
    });

    $('.menu-toggler').on('click',function(){
        $('.section-header .menu').slideToggle();
        $(this).children('.fa').toggleClass('fa-bars fa-times');
    })
  });