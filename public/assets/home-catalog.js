(() => {
  const grid = document.querySelector('[data-home-vehicles]');
  if (!grid) return;

  const vehicles = (window.MASTERI_VEHICLES || []).slice(0, 10);
  const pageSize = 6;
  const allowedStatuses = new Set(['DISPONÍVEL', 'RESERVADO', 'INDISPONÍVEL']);
  let start = 0;
  let timer = null;
  let paused = false;

  const status = document.querySelector('[data-catalog-status]');
  const previous = document.querySelector('[data-catalog-previous]');
  const next = document.querySelector('[data-catalog-next]');
  const pause = document.querySelector('[data-catalog-pause]');

  const makeCard = (vehicle) => {
    const card = document.createElement('article');
    card.className = 'home-vehicle-card';

    const link = document.createElement('a');
    link.className = 'home-vehicle-link';
    link.href = vehicle.detailUrl;
    link.setAttribute('aria-label', `Ver ficha de ${vehicle.name}`);

    const gallery = document.createElement('div');
    gallery.className = 'home-vehicle-gallery';
    gallery.setAttribute('role', 'group');
    gallery.setAttribute('aria-label', `Fotos de ${vehicle.name}`);
    (vehicle.photos || []).slice(0, 2).forEach((src, index) => {
      const image = document.createElement('img');
      image.src = src;
      image.alt = `${vehicle.name}, foto ${index + 1}`;
      image.loading = 'lazy';
      gallery.append(image);
    });

    const body = document.createElement('div');
    body.className = 'home-vehicle-copy';

    const name = document.createElement('h3');
    name.textContent = vehicle.name;

    const price = document.createElement('p');
    price.className = 'home-vehicle-price';
    price.textContent = vehicle.price || 'Consulte os valores';

    const mileage = document.createElement('p');
    mileage.className = 'home-vehicle-mileage';
    mileage.textContent = vehicle.mileage || '';

    const availability = document.createElement('div');
    availability.className = 'home-vehicle-availability';

    const vehicleStatus = document.createElement('p');
    const hasConfirmedStatus = allowedStatuses.has(vehicle.status);
    vehicleStatus.className = hasConfirmedStatus
      ? 'home-vehicle-status'
      : 'home-vehicle-status availability-unconfirmed';
    vehicleStatus.textContent = hasConfirmedStatus ? vehicle.status : 'Disponibilidade não informada';

    const date = document.createElement('p');
    date.className = 'home-vehicle-date';
    date.append('Atualizado em ');
    const timeElement = document.createElement('time');
    timeElement.setAttribute('data-sao-paulo-date', '');
    timeElement.textContent = 'Atualizando…';
    date.append(timeElement);
    availability.append(vehicleStatus, date);

    const cta = document.createElement('span');
    cta.className = 'home-vehicle-cta';
    cta.append(document.createTextNode('Ver ficha do veículo'));
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    cta.append(arrow);

    body.append(name, price);
    if (vehicle.mileage) body.append(mileage);
    body.append(availability, cta);
    link.append(gallery, body);
    card.append(link);
    return card;
  };

  const render = () => {
    grid.replaceChildren();
    const visible = [];
    if (vehicles.length <= pageSize) {
      visible.push(...vehicles);
    } else {
      for (let offset = 0; offset < pageSize; offset += 1) {
        visible.push(vehicles[(start + offset) % vehicles.length]);
      }
    }
    visible.forEach((vehicle) => grid.append(makeCard(vehicle)));

    if (status) {
      status.textContent = vehicles.length > pageSize
        ? `Exibindo 6 veículos; ${vehicles.length} fichas cadastradas.`
        : `${vehicles.length} veículo${vehicles.length === 1 ? '' : 's'} no catálogo.`;
    }
    const rotating = vehicles.length > pageSize;
    [previous, next, pause].forEach((control) => {
      if (control) control.hidden = !rotating;
    });
    window.dispatchEvent(new Event('masteri:cards-rendered'));
  };

  const advance = (step) => {
    if (vehicles.length <= pageSize) return;
    start = (start + step + vehicles.length) % vehicles.length;
    render();
  };

  previous?.addEventListener('click', () => advance(-1));
  next?.addEventListener('click', () => advance(1));
  pause?.addEventListener('click', () => {
    paused = !paused;
    pause.setAttribute('aria-pressed', String(paused));
    pause.textContent = paused ? 'Retomar rotação' : 'Pausar rotação';
    if (paused) window.clearInterval(timer);
    else startRotation();
  });

  const startRotation = () => {
    window.clearInterval(timer);
    if (vehicles.length > pageSize && !paused) {
      timer = window.setInterval(() => advance(1), 9000);
    }
  };

  grid.addEventListener('mouseenter', () => window.clearInterval(timer));
  grid.addEventListener('mouseleave', startRotation);
  grid.addEventListener('focusin', () => window.clearInterval(timer));
  grid.addEventListener('focusout', startRotation);

  render();
  startRotation();
})();
