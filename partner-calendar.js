// This account hint only affects Google's account selection. Google and the Hub check access.
(() => {
  'use strict';
  const link = document.getElementById('room-calendar');
  const helper = document.getElementById('calendar-account');
  const email = document.getElementById('calendar-email');
  if (!link || !helper || !email) return;
  const endpoint = new URL(link.href);
  if (endpoint.origin !== 'https://script.google.com' ||
      !/^\/macros\/s\/[\w-]+\/exec$/.test(endpoint.pathname)) return;

  function openCalendar(event) {
    if (!email.value.trim()) return;
    event.preventDefault();
    if (!email.reportValidity()) return;
    const target = new URL(endpoint.href);
    target.searchParams.set('authuser', email.value.trim());
    window.open(target.href, '_blank', 'noopener,noreferrer');
  }

  link.addEventListener('click', openCalendar);
  email.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      link.click();
    }
  });
  window.addEventListener('pagehide', () => { email.value = ''; });
  helper.hidden = false;
})();
