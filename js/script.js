// PhotoSwipe
initPhotoSwipeFromDOM('.my-gallery');

$(function () {

  $('.card-caption').on('click', 'a', function (e) {
    e.stopPropagation();
  });

  var $nav = $('#gnav');
  var offset = $nav.offset();
  var navHeight = $nav.innerHeight();
  var headerInner = $('#header .inner');

  //ページ内スクロール
  $('a[href^="#"]').on('click', function () {
    var speed = 300;
    var href = $(this).attr("href");
    var target = $(href == "#" || href == "" ? 'html' : href);
    var position = target.offset().top - navHeight;
    $("html, body").animate({
      scrollTop: position
    }, speed, "swing");
    return false;
  });

  //ピックアップ作品のスライド
  (function () {
    var $root = $('#pickup');
    if (!$root.length) return;

    var $slides = $root.find('.pickup-slide');
    var $dots = $root.find('.pickup-dots');
    var count = $slides.length;
    var current = 0;
    var timer = null;
    var interval = 6000;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    $slides.each(function (i) {
      $('<button type="button" class="pickup-dot" role="tab"></button>')
        .attr('aria-label', (i + 1) + ' 枚目: ' + $(this).find('.pickup-title').text())
        .on('click', function () { show(i); restart(); })
        .appendTo($dots);
    });
    var $dotButtons = $dots.children();

    function show(index) {
      current = (index + count) % count;
      $slides.removeClass('is-active').attr('aria-hidden', 'true')
        .find('a').attr('tabindex', '-1');
      $slides.eq(current).addClass('is-active').removeAttr('aria-hidden')
        .find('a').removeAttr('tabindex');
      $dotButtons.removeClass('is-active').attr('aria-selected', 'false');
      $dotButtons.eq(current).addClass('is-active').attr('aria-selected', 'true');
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    function start() {
      // 動きを減らす設定の人には自動で送らない
      if (reduceMotion || count < 2) return;
      stop();
      timer = setInterval(function () { show(current + 1); }, interval);
    }

    function restart() { stop(); start(); }

    $root.find('.pickup-prev').on('click', function () { show(current - 1); restart(); });
    $root.find('.pickup-next').on('click', function () { show(current + 1); restart(); });
    $root.on('mouseenter focusin', stop).on('mouseleave focusout', start);

    var touchX = null;
    $root.on('touchstart', function (e) {
      touchX = e.originalEvent.touches[0].clientX;
    }).on('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.originalEvent.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) < 40) return;
      show(dx < 0 ? current + 1 : current - 1);
      restart();
    });

    show(0);
    start();
  })();

  //ページトップへもどる
  $('#js-pageTop').on('click', function () {
    $('body,html').animate({
      scrollTop: 0
    }, 300);
    return false;
  });

});
