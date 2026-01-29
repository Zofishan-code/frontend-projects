$(document).ready(function(){

    $('.toggler').on('click',function(){
        $(this).children('.fa').toggleClass('.fa-bars fa-times');
        $('.header .menu').slideToggle();
    })
});