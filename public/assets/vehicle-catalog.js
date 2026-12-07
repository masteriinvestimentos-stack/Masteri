/* Catálogo editável da frota. Inclua somente veículos confirmados e com página própria.
   Para até 10 ofertas, a home exibe seis por vez, em rotação sem duplicar cards.
   Não presuma valores ou disponibilidade: deixe price/status vazios se não confirmados. */
window.MASTERI_VEHICLES = [
  {
    name: 'Fiat Mobi 2023',
    price: 'R$ 499,00 / semana',
    mileage: 'KM LIVRE',
    status: 'DISPONÍVEL',
    photos: ['/assets/mobi-front-clean.jpg', '/assets/mobi-side-clean.jpg'],
    detailUrl: '/veiculos/fiat-mobi-2023.html'
  },
  {
    name: 'Nissan Versa Prata 2020',
    price: 'R$ 790,00 / semana',
    mileage: 'KM LIVRE',
    status: 'RESERVADO',
    photos: ['/assets/nissan-versa-2020-card.jpg'],
    detailUrl: '/veiculos/nissan-versa-2020.html'
  },
  {
    name: 'Chevrolet Onix Hatch Branco 2021',
    price: 'R$ 740,00 / semana',
    mileage: 'KM LIVRE',
    status: 'DISPONÍVEL',
    photos: ['/assets/chevrolet-onix-hatch-branco-card.jpg'],
    detailUrl: '/veiculos/chevrolet-onix-hatch-branco.html'
  },
  {
    name: 'Volkswagen Virtus 2019',
    price: '',
    mileage: 'KM LIVRE',
    status: 'DISPONÍVEL',
    photos: ['/assets/virtus-front.jpg', '/assets/virtus-side.jpg'],
    detailUrl: '/veiculos/volkswagen-virtus-2019.html'
  },
  {
    name: 'Renault Logan 2025',
    price: '',
    mileage: 'KM LIVRE',
    status: 'DISPONÍVEL',
    photos: ['/assets/logan-2025-front.jpg', '/assets/logan-2025-rear.jpg'],
    detailUrl: '/veiculos/renault-logan-2025.html'
  }
];
