/* Aplica o tema salvo antes do CSS pintar a página, pra não ter flash
   do tema errado. Funciona pra qualquer tema salvo (inclusive "orange").
   Fica num arquivo separado (em vez de inline no <head>) pra poder usar
   um Content-Security-Policy sem 'unsafe-inline' em script-src. */
(function () {
    try {
        var theme = localStorage.getItem('data-theme');
        if (theme) {
            document.documentElement.setAttribute('data-theme', theme);
        }
    } catch (e) {}
})();
