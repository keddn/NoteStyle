
// ked

(function () {

  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.action === 'getPageTokens') {

      const metaTags = document.querySelectorAll('meta');
      let tokens = {};
      metaTags.forEach(m => {
        if (m.name === 'csrf-token') tokens.csrf = m.content;
      });
      sendResponse(tokens);
    }
  });
})();
