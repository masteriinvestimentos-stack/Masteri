(() => {
  const config = window.MASTERI_FLOW || {};
  const params = new URLSearchParams(window.location.search);
  const vehicle = params.get('veiculo');
  const selected = document.querySelector('[data-selected-vehicle]');
  if (selected && vehicle) selected.textContent = vehicle.slice(0, 100);

  const freeLink = document.querySelector('[data-free-form]');
  if (freeLink && config.freeFormUrl) freeLink.href = config.freeFormUrl;

  const checkout = document.querySelector('[data-express-checkout]');
  const checkoutPending = document.querySelector('[data-checkout-pending]');
  if (checkout && /^https:\/\//i.test(config.yampiCheckoutUrl || '')) {
    checkout.disabled = false;
    checkout.textContent = `Continuar para o checkout Yampi · ${config.expressPrice || 'R$ 14,90'}`;
    checkout.addEventListener('click', () => window.location.assign(config.yampiCheckoutUrl));
    if (checkoutPending) checkoutPending.hidden = true;
  }

  const formLink = document.querySelector('[data-express-form]');
  const formPending = document.querySelector('[data-express-form-pending]');
  if (formLink && /^https:\/\//i.test(config.expressFormUrl || '')) {
    formLink.href = config.expressFormUrl;
    formLink.hidden = false;
    if (formPending) formPending.hidden = true;
  }
})();
