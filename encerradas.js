/* Atividades encerradas para os alunos (15/12/2026, a pedido do professor).
   Mostra o aviso em tela cheia nas páginas dos alunos e impede novos envios.
   Para reabrir, retire este script das páginas e apague as turmas de api/_prazo-fund.js e api/_prazo-em.js. */
(function () {
  if (window.top !== window.self) return;
  function mostrar() {
    if (document.getElementById('atividades-encerradas')) return;
    var d = document.createElement('div');
    d.id = 'atividades-encerradas';
    d.setAttribute('role', 'alertdialog');
    d.setAttribute('aria-label', 'Atividades encerradas');
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:radial-gradient(ellipse at 50% 0,#0f3a5c,#071525 65%);display:flex;align-items:center;justify-content:center;padding:20px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#fff;text-align:center';
    d.innerHTML = '<div style="max-width:440px"><div style="font-size:52px;line-height:1">🔒</div>' +
      '<h1 style="font-size:26px;margin:14px 0 8px">Atividades encerradas</h1>' +
      '<p style="font-size:16px;line-height:1.5;opacity:.88;margin:0">O recebimento de respostas foi encerrado pelo professor. ' +
      'Se você ainda precisava entregar alguma atividade, fale com o seu professor.</p></div>';
    document.body.appendChild(d);
    document.documentElement.style.overflow = 'hidden';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mostrar);
  else mostrar();
})();
