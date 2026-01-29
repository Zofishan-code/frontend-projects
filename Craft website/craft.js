$(document).ready(function(){
    $('.testimonial-wrap').slick({
        dots:true,
        arrows:false,
        autoplay:true
    });
    
    // $('.client-slider').slick({
    //     dots:true,
    //     arrows:false,
    //     autoplay:true,
    //     slidesToShow: 5,
    //     slidesToScroll: 1,
    // });
    
    $('.menu-toggler').on('click',function(){
$(this).children('.fa').toggleClass('fa-bars fa-times');
$('.home .menu').slideToggle();
    })
});
