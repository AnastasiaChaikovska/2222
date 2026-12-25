// Лист у підтримку одразу з рядком для нікнейма: у застосунку немає ні пошти,
// ні телефону, тож без нікнейма підтримка не знає, про який акаунт мова.
// І з рядком «iPhone чи Android»: застосунок на них різний, без цього не ясно,
// де шукати помилку. З телефона відповідь уже вписана (її видно в листі й можна
// змінити), з компʼютера лишається питанням. На сторінці про дані не питаємо:
// для таких запитів телефон не потрібен.
(function () {
  var ADDR = 'support@twentytwo22.app';
  var page = location.pathname.split('/').pop() || 'index.html';
  var ua = navigator.userAgent;
  // iPad каже про себе «Macintosh», але має дотиковий екран.
  var phone = /android/i.test(ua) ? 'Android'
    : /iphone|ipod/i.test(ua) ? 'iPhone'
    : /ipad/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ? 'iPad' : '';
  var data = page.indexOf('privacy') === 0;
  var text = {
    uk: {
      subject: page.indexOf('workbook') === 0 ? 'Воркбук: питання' : data ? 'Мої дані в 22:22' : 'Питання до підтримки 22:22',
      body: 'Мій нікнейм у 22:22: \n\n' + (data ? '' : 'iPhone чи Android: ' + phone + '\n\n') + 'Що сталося:\n'
    },
    en: {
      subject: page.indexOf('workbook') === 0 ? 'Workbook: question' : data ? 'My data in 22:22' : '22:22 support request',
      body: 'My 22:22 username: \n\n' + (data ? '' : 'iPhone or Android: ' + phone + '\n\n') + 'What happened:\n'
    }
  };
  function href() {
    var t = document.documentElement.lang === 'en' ? text.en : text.uk;
    return 'mailto:' + ADDR + '?subject=' + encodeURIComponent(t.subject) + '&body=' + encodeURIComponent(t.body);
  }
  function update() {
    var links = document.querySelectorAll('a[href^="mailto:' + ADDR + '"]');
    for (var i = 0; i < links.length; i++) links[i].href = href();
  }
  // Мову можна перемкнути будь-коли, тож адресу складаємо ще й у момент дотику.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:' + ADDR + '"]');
    if (a) a.href = href();
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', update); else update();
})();
