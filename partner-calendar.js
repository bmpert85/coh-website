// The optional account hint only selects a Google account. Google and the Hub check access.
(() => {
  'use strict';
  function connectService(service) {
    const link = document.getElementById(service.link);
    const helper = document.getElementById(service.id + '-account');
    const email = document.getElementById(service.id + '-email');
    if (!link || !helper || !email) return;
    const endpoint = new URL(link.href);
    if (endpoint.origin !== 'https://script.google.com' ||
        !/^\/macros\/s\/[\w-]+\/exec$/.test(endpoint.pathname) ||
        endpoint.search !== service.search) return;

    link.addEventListener('click', event => {
      if (!email.value.trim()) return;
      event.preventDefault();
      if (!email.reportValidity()) return;
      const target = new URL(endpoint.href);
      target.searchParams.set('authuser', email.value.trim());
      window.open(target.href, '_blank', 'noopener,noreferrer');
    });
    email.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.isComposing) {
        event.preventDefault();
        link.click();
      }
    });
    window.addEventListener('pagehide', () => { email.value = ''; });
    helper.hidden = false;
  }
  connectService({id: 'calendar', link: 'room-calendar', search: ''});
  connectService({id: 'facility', link: 'facility-request', search: '?service=facility'});
})();
