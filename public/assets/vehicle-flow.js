/* Legacy vehicle-flow compatibility shim.
   WhatsApp is not used for analysis, documents, payment, reservation or tracking. */
(() => {
  document.querySelectorAll('[data-whatsapp], [data-express-whatsapp]').forEach((el) => {
    el.removeAttribute('href');
    el.setAttribute('aria-disabled', 'true');
  });
})();
