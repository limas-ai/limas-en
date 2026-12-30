/* LIMAS English site — 화면 동작.
   limas.co.kr 의 쪽별 스크립트 동작을 그대로 옮긴 것이다(장바구니·검색·필터 부분은 뺐다). */
(function ($) {
  /* ---- 헤더: 모바일 메뉴 ---- */
  var hour = new Date().getHours();
  $('.mobile-menu').addClass(hour >= 8 && hour < 21 ? 'activeDay' : 'activeNight');
  $('.menu-btn').on('click', function () {
    var open = $('.mobile-menu').hasClass('active');
    $('.mobile-menu').toggleClass('active', !open);
    $('html').toggleClass('fixed', !open);
    $('.menu-btn').text(open ? 'MENU' : 'CLOSE');
  });

  /* ---- 메인: 큰 사진 높이(모바일), 카드 올려놓기 ---- */
  function heroHeight() {
    if ($(window).innerWidth() < 768) {
      $('.page-home .recommend-item .image').css('height', window.innerHeight + 'px');
    } else {
      $('.page-home .recommend-item .image').css('height', '');
    }
  }
  if ($('.page-home').length) {
    heroHeight();
    $(window).on('resize', heroHeight);
  }
  $('.product-item .thumbnail').on('mouseenter', function () {
    if ($(window).innerWidth() > 768) { $(this).find('.thumb.hover').addClass('active'); }
  }).on('mouseleave', function () {
    $(this).find('.thumb.hover').removeClass('active');
  });

  /* ---- 제품 상세 ---- */
  if ($('.page-product-detail').length) {
    if ($('.swiper').length && window.Swiper) {
      new Swiper('.swiper', { slidesPerView: 'auto', spaceBetween: 18 });
    }
    $('.simulator').on('click', function () {
      if ($(this).hasClass('on')) {
        $(this).removeClass('on').addClass('off');
        $(this).find('.text-on').addClass('d-none');
        $(this).find('.text-off').removeClass('d-none');
      } else {
        $(this).removeClass('off').addClass('on');
        $(this).find('.text-off').addClass('d-none');
        $(this).find('.text-on').removeClass('d-none');
      }
    });
    $('.accordion .trigger').on('click', function () {
      if ($(this).hasClass('open')) {
        $(this).removeClass('open');
        $(this).next().slideUp();
      } else {
        $(this).addClass('open');
        $(this).next().slideDown();
      }
    });
    $('.xans-product-addimage .main li, .image-swiper .swiper-wrapper .swiper-slide').on('click', function () {
      $('html').addClass('fixed');
      $('.image-magnifier').addClass('active');
    });
    $('.image-magnifier .btn-close').on('click', function () {
      $('html').removeClass('fixed');
      $('.image-magnifier').removeClass('active');
    });
    $('.spec').hide();
  }

  /* ---- Resource: 줄을 누르면 내려받기 주소가 펼쳐진다 (실물 게시판과 같은 동작) ---- */
  if ($('.page-board').length) {
    $('.page-board .accordion').on('click', function () {
      var table = $('.page.page-board .ec-base-table.typeList');
      if ($(this).hasClass('open')) {
        $('.accordion').removeClass('open-next');
        $(this).removeClass('open');
        $(this).find('li:nth-child(2)').slideUp();
        table.css('border-top', '1px solid var(--limas-grey)');
      } else {
        $('.accordion').removeClass('open-next');
        $(this).next().addClass('open-next');
        $('.accordion').removeClass('open');
        $(this).addClass('open');
        $('.accordion li:nth-child(2)').slideUp();
        $(this).find('li:nth-child(2)').slideDown();
        if ($(this).is(':last-child')) {
          table.css('border', 0);
        } else {
          table.css('border-top', '1px solid var(--limas-grey)');
        }
      }
    });
  }
})(jQuery);
