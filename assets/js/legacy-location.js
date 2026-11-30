// Keep saved searches and section links when opening an old /en/ bookmark.
const destination = new URL(document.querySelector('link[rel="canonical"]').href).pathname;
window.location.replace(destination + window.location.search + window.location.hash);
