/* eslint-disable @typescript-eslint/no-empty-function */
/* eslint-disable no-undef */

function loadSailthruScript(callback) {
  const script = document.createElement('script');
  script.src = 'https://ak.sail-horizon.com/spm/spm.v1.min.js';
  script.onload = callback;
  script.onerror = function () {
    console.error('Failed to load the Sailthru script.');
  };
  document.head.appendChild(script);
}

function getTargetCategory(pathname) {
  const segments = pathname.replace(/^\/|\/$/g, '').split('/');

  // Exclude last segment if it looks like an ID/slug and contains numbers
  const validSegments = segments.filter(seg => !/\d/.test(seg));

  // Return the last valid segment
  return validSegments[validSegments.length - 1];
}


window.addEventListener('DOMContentLoaded', function () {
  loadSailthruScript(function () {
    const configElement = document.getElementById('app-config');
    const customerId = configElement
      ? configElement.getAttribute('data-customer-id')
      : '';
    if (customerId) {
      console.log('hostname', document.location.href);
      console.log('costumer id', customerId);
      Sailthru.init({
        customerId: customerId,
        iscustom: !0,
        autoTrackPageview: !1,
        useStoredTags: !1,
      });
      console.log('window.Sailthru', window.Sailthru);
      console.log('event pushed from script');
      Sailthru.track('pageview', {
        url: document.location.pathname,
        tags: getTargetCategory(document.location.pathname),
        onSuccess: function () {},
        onError: function () {},
      });
    }
  });
});
