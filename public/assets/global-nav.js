(() => {
  const existing = document.querySelector('[data-masteri-floating-nav]');
  if (existing) return;

  const menu = document.createElement('details');
  menu.className = 'masteri-floating-nav';
  menu.dataset.masteriFloatingNav = '';
  menu.innerHTML = `
    <summary aria-label="Abrir menu de navegação" title="Navegação">
      <span class="floating-nav-icon" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="floating-nav-label">Navegação</span>
    </summary>
    <nav aria-label="Atalhos Masteri">
      <a href="/index.html#inicio">Início</a>
      <a class="floating-nav-primary" href="/veiculos.html">Escolher um veículo <span aria-hidden="true">→</span></a>
      <a href="/veiculos.html">Veículos</a>
      <a href="/index.html#condicoes">Regras de locação</a>
      <a href="/index.html#analise">Análise e documentação</a>
    </nav>`;

  document.body.append(menu);
  menu.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (link) menu.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') menu.open = false;
  });
})();
