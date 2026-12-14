(() => {
  "use strict";
  // O link está no href de index.html; o t.js do tracker preenche as macros {rt_...}/{sub..}.
  // Se o t.js não carregar (bloqueador, falha de rede), não envia as chaves literais.
  document.querySelectorAll("a.vsl-link").forEach(link => {
    link.addEventListener("click", () => {
      link.setAttribute("href", link.getAttribute("href").replace(/(\{|%7B)\w+(\}|%7D)/gi, ""));
    });
  });
})();
