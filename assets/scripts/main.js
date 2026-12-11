$(() => {

  /*=================================================
  トグルメニューのクリックイベント
  ===================================================*/

  // メニューの開閉を切り替える
  $('.toggle_btn').on('click', () => {

    if ($('#header').hasClass('open')) {
      $('#header').removeClass('open');
    } else {
      $('#header').addClass('open');
    }

  });

  // #overlay のエリアをクリックした時にメニューを閉じる
  $('#overlay').on('click', () => {
    $('#header').removeClass('open');
  });

  // リンクをクリックした時にメニューを閉じる
  $('nav a').on('click', () => {
    $('#header').removeClass('open');
  });


  /*=================================================
  jQuery "Slick" プラグイン
  ===================================================*/

  // クリック等による画像スライダー
  $('.pickup-slider').slick({
    arrows:        false,
    centerMode:    true,
    centerPadding: '100px',
    slidesToShow:  3,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          centerPadding: '50px',
          slidesToShow:   1
        }
      }
    ]
  });


  /*=================================================
  スクロール時の画像のフェードイン表示
  ===================================================*/

  $(window).on('scroll', () => {

    const scroll       = $(window).scrollTop();
    const windowHeight = $(window).height();

    // <img class="fadein" src.. に対して順に処理を行う。
    $('.fadein').each((_, element) => {

      // 要素までの距離を取得
      const target = $(element).offset().top;

      // <img class="fadein" src.. が、画面下部にきた後、200px 通過後に要素を表示する
      if (scroll > target - windowHeight + 200) {
        $(element).css({
          opacity: 1,
          transform: 'translateY(0)'
        });
      }

    });

  });

});