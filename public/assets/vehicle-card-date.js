(() => {
  const formatter = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  const updateDates = () => {
    const now = new Date();
    const parts = Object.fromEntries(
      formatter.formatToParts(now).map(({ type, value }) => [type, value])
    );
    const displayDate = formatter.format(now);
    const machineDate = `${parts.year}-${parts.month}-${parts.day}`;

    document.querySelectorAll('[data-sao-paulo-date]').forEach((element) => {
      element.textContent = displayDate;
      if (element instanceof HTMLTimeElement) element.dateTime = machineDate;
    });
  };

  window.addEventListener('masteri:cards-rendered', updateDates);

  const refreshDates = () => {
    updateDates();
    window.setTimeout(refreshDates, 60_000);
  };

  refreshDates();
})();
