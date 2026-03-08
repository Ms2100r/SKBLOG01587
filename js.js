window.addEventListener('DOMContentLoaded', function () {
  var ua = navigator.userAgent || '';
  ua = ua.toLowerCase();

  var isSmartPhone =
    ua.indexOf('iphone') !== -1 ||
    (ua.indexOf('android') !== -1 && ua.indexOf('mobile') !== -1) ||
    ua.indexOf('windows phone') !== -1 ||
    ua.indexOf('ipod') !== -1;

  var isTablet =
    (!isSmartPhone && ua.indexOf('android') !== -1) ||
    ua.indexOf('ipad') !== -1;

  var link = document.getElementById('css_link');

  if (!link) return;

  if (isSmartPhone) {
    link.setAttribute('href', 'mob.css');
    console.log('スマホ判定: mob.css を適用');
  } else if (isTablet) {
    link.setAttribute('href', 'pc.css');
    console.log('タブレット判定: pc.css を適用');
  } else {
    link.setAttribute('href', 'pc.css');
    console.log('PC判定: pc.css を適用');
  }
});
