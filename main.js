$(document).ready(function () {

  $('.fa-bars').click(function () {

    if ($(this).hasClass('fa-bars')) {
      $(this).removeClass('fa-bars').addClass('fa-xmark');
    } else {
      $(this).removeClass('fa-xmark').addClass('fa-bars');
    }

    $('.navbar').toggleClass('nav-toggle');
  });

  $(window).on('scroll', function () {

    if ($(window).scrollTop() > 30) {
      $('header').addClass('header-active');
    } else {
      $('header').removeClass('header-active');
    }

  });

});
