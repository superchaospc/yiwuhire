// GitHub Pages serves the root 404 document for missing paths in both languages.
if (window.location.pathname.startsWith('/en/')) {
  const english = document.getElementById('english-error');
  document.querySelector('main').replaceWith(english.content.cloneNode(true));
  document.documentElement.lang = 'en';
  document.title = 'Page not found · Cross-Border Resource Hub';
}
