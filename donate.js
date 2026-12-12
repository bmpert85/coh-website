/* Donate links carry a campaign source through to the donation form.
   In the HTML every Donate link reads /donate?utm_source=website. If this page was opened from a
   campaign link (for example ?utm_source=ig_bio), that source replaces "website" on this page's Donate links.
   Nothing is stored in the browser and nothing is sent anywhere by this script. */
(function () {
  var simple = /^[A-Za-z0-9_.-]{1,64}$/;
  var here = new URLSearchParams(window.location.search);
  var source = here.get('utm_source');
  if (!source || !simple.test(source)) return;
  var keep = ['utm_source=' + source];
  ['utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
    var v = here.get(k);
    if (v && simple.test(v)) keep.push(k + '=' + v);
  });
  document.querySelectorAll('a[href^="/donate"]').forEach(function (a) {
    a.setAttribute('href', '/donate?' + keep.join('&'));
  });
})();
