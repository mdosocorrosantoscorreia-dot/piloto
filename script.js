/* =====================================================
   AUTO PEÇAS PILOTO — Interactive Catalog & Quote Engine
   ===================================================== */

// Edite aqui os dados reais da sua loja em um único lugar:
const STORE_CONFIG = {
  storeName: 'Auto Peças Piloto',
  whatsappNumber: '551136026600', // Somente dígitos com DDI 55 + DDD + número (ajuste o DDD se necessário)
  phoneDisplay: '3602-6600',
  email: 'contato@autopecaspiloto.com.br',
  address: 'Av. Automotiva, 1450 — Distrito Industrial'
};

const CATALOG_ITEMS = [
  // MOTOR
  {
    id: 'm1',
    category: 'motor',
    categoryLabel: 'Motor',
    brand: 'GATES / DAYCO',
    name: 'Kit Correia Dentada + Tensor',
    application: 'VW Gol, Fox, Voyage, Saveiro 1.0 / 1.6 EA111',
    refCode: 'REF-KTB-451',
    stock: 'Pronta Entrega'
  },
  {
    id: 'm2',
    category: 'motor',
    categoryLabel: 'Motor',
    brand: 'SABÓ',
    name: 'Jogo de Juntas Superior Completo c/ Retentores',
    application: 'Chevrolet Onix, Prisma, Cobalt, Spin 1.0 / 1.4 SPE/4',
    refCode: 'REF-80412-FLEX',
    stock: 'Pronta Entrega'
  },
  {
    id: 'm3',
    category: 'motor',
    categoryLabel: 'Motor',
    brand: 'MAHLE METAL LEVE',
    name: 'Jogo de Pistões c/ Anéis (STD / 0,50)',
    application: 'Fiat Uno, Palio, Argo, Mobi 1.0 / 1.4 Fire Evo',
    refCode: 'REF-PA9210-STD',
    stock: 'Pronta Entrega'
  },
  {
    id: 'm4',
    category: 'motor',
    categoryLabel: 'Motor',
    brand: 'SCHADEK / URBA',
    name: "Bomba d'Água Alta Vazão c/ Junta",
    application: 'Ford Ka, Fiesta, EcoSport 1.5 / 1.6 Sigma 16V',
    refCode: 'REF-UB0765',
    stock: 'Pronta Entrega'
  },
  {
    id: 'm5',
    category: 'motor',
    categoryLabel: 'Motor',
    brand: 'BOSCH / NGK',
    name: 'Bobina de Ignição + Jogo de Velas Iridium',
    application: 'Toyota Corolla, Etios, Yaris / Honda Civic, Fit',
    refCode: 'REF-F000ZS02',
    stock: 'Disponível na Loja'
  },

  // SUSPENSÃO
  {
    id: 's1',
    category: 'suspensao',
    categoryLabel: 'Suspensão',
    brand: 'COFAP',
    name: 'Par de Amortecedores Dianteiros Turbogás',
    application: 'Fiat Argo, Cronos, Pulse, Mobi (Original Pressurizado)',
    refCode: 'REF-GP33290',
    stock: 'Pronta Entrega'
  },
  {
    id: 's2',
    category: 'suspensao',
    categoryLabel: 'Suspensão',
    brand: 'NAKATA',
    name: 'Bandeja Dianteira Completa c/ Pivô e Buchas',
    application: 'VW Polo, Virtus, Nivus, T-Cross (Lado Direito / Esquerdo)',
    refCode: 'REF-NBJ4012',
    stock: 'Pronta Entrega'
  },
  {
    id: 's3',
    category: 'suspensao',
    categoryLabel: 'Suspensão',
    brand: 'MONROE / AXIOS',
    name: 'Kit Coxim, Rolamento, Batente e Coifa',
    application: 'Honda Civic, Fit, City, HR-V (Eixo Dianteiro)',
    refCode: 'REF-044.1892',
    stock: 'Pronta Entrega'
  },
  {
    id: 's4',
    category: 'suspensao',
    categoryLabel: 'Suspensão',
    brand: 'TRW',
    name: 'Terminal de Direção + Barra Axial Reforçada',
    application: 'Hyundai HB20, HB20S, Creta (Direção Hidráulica / Elétrica)',
    refCode: 'REF-JTE1204',
    stock: 'Pronta Entrega'
  },
  {
    id: 's5',
    category: 'suspensao',
    categoryLabel: 'Suspensão',
    brand: 'SKF',
    name: 'Cubo de Roda Dianteiro c/ Rolamento e Sensor ABS',
    application: 'Jeep Renegade, Compass, Fiat Toro 1.8 / 2.0 / 1.3T',
    refCode: 'REF-VKBA6740',
    stock: 'Disponível na Loja'
  },

  // CÂMBIO
  {
    id: 'c1',
    category: 'cambio',
    categoryLabel: 'Câmbio',
    brand: 'LUK',
    name: 'Kit Embreagem Completo (Platô, Disco e Atuador)',
    application: 'Chevrolet Onix, Prisma, Cobalt, Spin, Tracker 1.0 / 1.4 / 1.8',
    refCode: 'REF-620334533',
    stock: 'Pronta Entrega'
  },
  {
    id: 'c2',
    category: 'cambio',
    categoryLabel: 'Câmbio',
    brand: 'NAKATA / SPICER',
    name: 'Junta Homocinética Lado Roda c/ Coifa e Graxa',
    application: 'Fiat Strada, Palio, Siena, Weekend, Doblo (25/22 estrias)',
    refCode: 'REF-NJH22-145',
    stock: 'Pronta Entrega'
  },
  {
    id: 'c3',
    category: 'cambio',
    categoryLabel: 'Câmbio',
    brand: 'SACHS',
    name: 'Kit Embreagem Linha RepSet Reforçada',
    application: 'VW Saveiro, Gol, Fox, SpaceFox 1.6 8V / 16V MSI',
    refCode: 'REF-6228-SAC',
    stock: 'Pronta Entrega'
  },
  {
    id: 'c4',
    category: 'cambio',
    categoryLabel: 'Câmbio',
    brand: 'MOBIL / PENTOSIN',
    name: 'Fluido de Câmbio Automático ATF Sintético / CVT 1L',
    application: 'Câmbios Automáticos 6 e 8 marchas, CVT e DSG (Multi-Veículo)',
    refCode: 'REF-ATF-DEX6',
    stock: 'Pronta Entrega'
  },
  {
    id: 'c5',
    category: 'cambio',
    categoryLabel: 'Câmbio',
    brand: 'TUBA / IKS',
    name: 'Cabo Seletor e Engate de Marchas + Trambulador',
    application: 'Renault Sandero, Logan, Duster, Oroch 1.0 / 1.6 / 2.0',
    refCode: 'REF-TB7842',
    stock: 'Disponível na Loja'
  },

  // FREIOS
  {
    id: 'f1',
    category: 'freios',
    categoryLabel: 'Freios',
    brand: 'FREMAX',
    name: 'Par de Discos de Freio Ventilados Carbon+',
    application: 'VW Golf, Jetta, T-Cross, Virtus, Nivus (Pintura Anticorrosiva)',
    refCode: 'REF-BD4752',
    stock: 'Pronta Entrega'
  },
  {
    id: 'f2',
    category: 'freios',
    categoryLabel: 'Freios',
    brand: 'FRAS-LE / BOSCH',
    name: 'Jogo de Pastilhas de Freio Cerâmica Dianteiras',
    application: 'Toyota Corolla, Hilux, Yaris / Hyundai Creta, i30',
    refCode: 'REF-PD1480-CER',
    stock: 'Pronta Entrega'
  },
  {
    id: 'f3',
    category: 'freios',
    categoryLabel: 'Freios',
    brand: 'TRW / VARGA',
    name: 'Kit Sapata + Tambor + Cilindro de Roda Traseiro',
    application: 'Fiat Strada, Fiorino, Uno Furgao, Doblo (Carga / Utilitário)',
    refCode: 'REF-GS8450-KIT',
    stock: 'Pronta Entrega'
  },
  {
    id: 'f4',
    category: 'freios',
    categoryLabel: 'Freios',
    brand: 'CONTROIL / ATE',
    name: 'Cilindro Mestre de Freio Duplo para Sistema ABS',
    application: 'Chevrolet S10, Cruze, Onix, Montana (Diâmetro 22,2mm)',
    refCode: 'REF-C2148',
    stock: 'Disponível na Loja'
  },
  {
    id: 'f5',
    category: 'freios',
    categoryLabel: 'Freios',
    brand: 'BOSCH / VARGA',
    name: 'Fluido de Freio Sintético DOT 4 LV Class 6 (500ml)',
    application: 'Obrigatório em sistemas com ABS, Controle de Tração e ESP',
    refCode: 'REF-DOT4-LV',
    stock: 'Pronta Entrega'
  }
];

const GUIDE_DATA = {
  motor: {
    intervals: [
      'Correia dentada e tensor: a cada 50.000 a 60.000 km (ou 4 anos)',
      'Óleo do motor e filtro: conforme manual (7.000 a 10.000 km)',
      'Velas de ignição convencionais: 25.000 km | Iridium: até 60.000 km',
      'Aditivo do radiador e bomba d’água: inspeção a cada revisão'
    ],
    symptoms: [
      'Ruído metálico ou chiado na capa da correia ao ligar frio',
      'Falhas em retomada, marcha lenta irregular ou aumento de consumo',
      'Superaquecimento no painel ou manchas de óleo/água no chão',
      'Fumaça azulada ou esbranquiçada pelo escapamento'
    ],
    tip: 'Dica Piloto: Ao trocar a correia dentada, avalie sempre o estado da bomba d’água e dos retentores do comando/virabrequim — a mão de obra é a mesma e evita retrabalho.'
  },
  suspensao: {
    intervals: [
      'Amortecedores e batentes: inspeção a cada 20.000 km / troca média aos 40.000–50.000 km',
      'Alinhamento e balanceamento: a cada 10.000 km ou após impactos em buracos',
      'Pivôs, terminais e buchas de bandeja: verificação em toda troca de óleo'
    ],
    symptoms: [
      'Estalos ou batidas secas ao passar por lombadas e valetas',
      'Carro “flutuando” em rodovia, mergulhando a frente ao frear',
      'Desgaste irregular nos ombros dos pneus (comendo por dentro/fora)',
      'Folga perceptível no volante ou puxando para um dos lados'
    ],
    tip: 'Dica Piloto: Sempre troque amortecedores, molas e kits de batente aos pares (eixo dianteiro ou traseiro) para manter o equilíbrio dinâmico e não anular a garantia.'
  },
  cambio: {
    intervals: [
      'Kit de embreagem: vida útil média de 60.000 a 100.000 km conforme uso',
      'Coifas das juntas homocinéticas: checagem visual a cada 10.000 km',
      'Fluido de câmbio automático / CVT: troca preventiva a cada 40.000–60.000 km'
    ],
    symptoms: [
      'Pedal de embreagem duro, alto ou trepidando na arrancada',
      'Motor sobe o giro, mas o carro não ganha velocidade (embreagem patinando)',
      'Estalos contínuos (“tec-tec-tec”) ao esterçar o volante em curvas',
      'Arranhadas ao engatar marchas ou trancos nas trocas automáticas'
    ],
    tip: 'Dica Piloto: Uma coifa de homocinética rasgada custa pouco, mas se entrar areia e perder graxa, condena toda a junta homocinética em poucos dias.'
  },
  freios: {
    intervals: [
      'Pastilhas dianteiras: inspeção a cada 10.000 km (troca média 25.000–35.000 km)',
      'Discos de freio: medir espessura mínima a cada troca de pastilha',
      'Fluido de freio (DOT 3 / DOT 4): substituição completa a cada 2 anos'
    ],
    symptoms: [
      'Chiado agudo ou ruído metálico de ferro com ferro ao frear',
      'Tremedeira no pedal ou volante durante frenagens em velocidade',
      'Pedal esponjoso, baixo demais ou exigindo força excessiva',
      'Luz de freio ou aviso de ABS acesa no painel de instrumentos'
    ],
    tip: 'Dica Piloto: Fluido de freio absorve umidade com o tempo e ferve em descidas de serra, causando perda de freio (“fading”). Troque o fluido DOT 4 regularmente.'
  }
};

// State
let activeCategory = 'all';
let searchQuery = '';
let quoteCart = [];

// Helpers
function buildWhatsAppUrl(message) {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

// Populate store config fields in DOM
function applyStoreConfig() {
  document.querySelectorAll('[data-config-phone]').forEach((el) => {
    el.textContent = STORE_CONFIG.phoneDisplay;
  });
  document.querySelectorAll('[data-config-email]').forEach((el) => {
    el.textContent = STORE_CONFIG.email;
  });
  document.querySelectorAll('[data-config-address]').forEach((el) => {
    el.textContent = STORE_CONFIG.address;
  });
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// Render Catalog
function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  const empty = document.getElementById('catalogEmpty');
  const visibleCount = document.getElementById('catalogVisibleCount');
  const totalCount = document.getElementById('catalogTotalCount');
  const clearBtn = document.getElementById('clearCatalogFilters');

  const queryNorm = searchQuery.trim().toLowerCase();

  const filtered = CATALOG_ITEMS.filter((item) => {
    const matchCat = activeCategory === 'all' || item.category === activeCategory;
    const matchText =
      !queryNorm ||
      item.name.toLowerCase().includes(queryNorm) ||
      item.application.toLowerCase().includes(queryNorm) ||
      item.brand.toLowerCase().includes(queryNorm) ||
      item.refCode.toLowerCase().includes(queryNorm) ||
      item.categoryLabel.toLowerCase().includes(queryNorm);
    return matchCat && matchText;
  });

  totalCount.textContent = CATALOG_ITEMS.length;
  visibleCount.textContent = filtered.length;
  clearBtn.hidden = !(activeCategory !== 'all' || queryNorm.length > 0);

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = filtered
    .map((item) => {
      const inCart = quoteCart.find((c) => c.id === item.id);
      return `
        <article class="part-card">
          <div>
            <div class="part-top">
              <span class="part-cat-badge" data-cat="${item.category}">${item.categoryLabel}</span>
              <span class="part-stock">● ${item.stock}</span>
            </div>
            <div class="part-brand">${item.brand}</div>
            <h3 class="part-title">${item.name}</h3>
            <p class="part-app">${item.application}</p>
          </div>
          <div>
            <div class="part-meta">
              <span>${item.refCode}</span>
              <span>Cód. sob chassi</span>
            </div>
            <button
              type="button"
              class="part-add-btn ${inCart ? 'added' : ''}"
              data-add-id="${item.id}"
            >
              ${inCart ? `✓ Na Lista (${inCart.qty}) — Adicionar +1` : '+ Adicionar ao Orçamento'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

// Quote Cart Logic
function addToQuote(itemId) {
  const product = CATALOG_ITEMS.find((p) => p.id === itemId);
  if (!product) return;

  const existing = quoteCart.find((c) => c.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    quoteCart.push({ ...product, qty: 1 });
  }
  updateQuoteUI();
  renderCatalog();
  showToast(`"${product.name}" adicionado à lista de orçamento.`);
}

function changeQuoteQty(itemId, delta) {
  const index = quoteCart.findIndex((c) => c.id === itemId);
  if (index === -1) return;

  quoteCart[index].qty += delta;
  if (quoteCart[index].qty <= 0) {
    quoteCart.splice(index, 1);
  }
  updateQuoteUI();
  renderCatalog();
}

function updateQuoteUI() {
  const totalItems = quoteCart.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById('quoteCountBadge').textContent = totalItems;

  const body = document.getElementById('drawerBody');
  if (quoteCart.length === 0) {
    body.innerHTML = `
      <div class="drawer-empty">
        <p>Sua lista de orçamento ainda está vazia.</p>
        <p style="margin-top:0.5rem;">Adicione peças no catálogo ao lado ou envie uma cotação direta pelo formulário de contato.</p>
      </div>
    `;
    return;
  }

  body.innerHTML = quoteCart
    .map(
      (item) => `
      <div class="drawer-item">
        <div class="drawer-item-info">
          <strong>${item.name}</strong>
          <span>${item.brand} • ${item.refCode}</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Diminuir quantidade">−</button>
          <span class="qty-val">${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Aumentar quantidade">+</button>
        </div>
      </div>
    `
    )
    .join('');
}

function buildQuoteMessage() {
  const vehicle = document.getElementById('drawerVehicleInput').value.trim() || 'Não informado';
  const plate = document.getElementById('drawerPlateInput').value.trim() || 'Não informada';
  const delivery = document.getElementById('drawerDeliveryInput').value;

  const lines = quoteCart.map(
    (item, idx) =>
      `${idx + 1}. ${item.qty}x ${item.name} (${item.brand} | ${item.refCode})`
  );

  return [
    `Olá, ${STORE_CONFIG.storeName}! Gostaria de um orçamento com conferência de aplicação:`,
    '',
    `*Veículo:* ${vehicle}`,
    `*Placa/Chassi:* ${plate}`,
    `*Modalidade:* ${delivery}`,
    '',
    '*Peças solicitadas:*',
    ...(lines.length ? lines : ['(Solicitar consulta avulsa no balcão)'])
  ].join('\n');
}

// Drawer open/close
function toggleDrawer(open) {
  const drawer = document.getElementById('quoteDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  drawer.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  backdrop.hidden = !open;
}

// Guide Tabs
function renderGuide(systemKey) {
  const data = GUIDE_DATA[systemKey];
  if (!data) return;

  const panel = document.getElementById('guidePanel');
  panel.innerHTML = `
    <div class="guide-col">
      <h4>Prazos de Revisão</h4>
      <ul>${data.intervals.map((i) => `<li>${i}</li>`).join('')}</ul>
    </div>
    <div class="guide-col">
      <h4>Sinais de Alerta</h4>
      <ul>${data.symptoms.map((s) => `<li>${s}</li>`).join('')}</ul>
    </div>
    <div class="guide-col">
      <h4>Recomendação Técnica</h4>
      <div class="guide-tip-box">${data.tip}</div>
    </div>
  `;
}

// Jump to catalog with filter
function jumpToCatalog(category, query = '') {
  activeCategory = category || 'all';
  searchQuery = query;

  document.querySelectorAll('.cat-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.category === activeCategory);
  });

  const input = document.getElementById('catalogSearchInput');
  if (input) input.value = searchQuery;

  renderCatalog();
  document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  applyStoreConfig();
  renderCatalog();
  updateQuoteUI();
  renderGuide('motor');

  // Mobile Menu
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('mainNav');
  mobileBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Catalog Tabs
  document.querySelectorAll('.cat-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCategory = tab.dataset.category;
      document.querySelectorAll('.cat-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderCatalog();
    });
  });

  // Catalog Search
  const searchInput = document.getElementById('catalogSearchInput');
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });

  document.getElementById('clearCatalogFilters').addEventListener('click', () => {
    jumpToCatalog('all', '');
  });

  // Add to cart delegation
  document.getElementById('catalogGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-id]');
    if (btn) {
      addToQuote(btn.dataset.addId);
    }
  });

  // Drawer qty delegation
  document.getElementById('drawerBody').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-qty-id]');
    if (btn) {
      changeQuoteQty(btn.dataset.qtyId, Number(btn.dataset.delta));
    }
  });

  // Jump buttons from Specialty cards and Footer
  document.querySelectorAll('.filter-jump-btn, [data-footer-filter]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetCat = btn.dataset.filter || btn.dataset.footerFilter;
      jumpToCatalog(targetCat, '');
    });
  });

  // Hero Quick Finder
  document.getElementById('heroQuickFinder').addEventListener('submit', (e) => {
    e.preventDefault();
    const sys = document.getElementById('finderSystem').value;
    const make = document.getElementById('finderMake').value;
    const part = document.getElementById('finderPart').value.trim();
    const query = [make, part].filter(Boolean).join(' ');
    jumpToCatalog(sys, query);
  });

  document.getElementById('finderWhatsAppBtn').addEventListener('click', () => {
    const sys = document.getElementById('finderSystem').selectedOptions[0].text;
    const make = document.getElementById('finderMake').value || 'Não informada';
    const plate = document.getElementById('finderPlate').value.trim() || 'Não informada';
    const part = document.getElementById('finderPart').value.trim() || 'Consulta de peças';

    const msg = [
      `Olá, ${STORE_CONFIG.storeName}! Quero cotar uma peça:`,
      `*Sistema:* ${sys}`,
      `*Montadora:* ${make}`,
      `*Placa/Chassi:* ${plate}`,
      `*Veículo/Peça:* ${part}`
    ].join('\n');

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener');
  });

  // Quote Drawer open/close & send
  document.getElementById('openQuoteDrawer').addEventListener('click', () => toggleDrawer(true));
  document.getElementById('closeQuoteDrawer').addEventListener('click', () => toggleDrawer(false));
  document.getElementById('drawerBackdrop').addEventListener('click', () => toggleDrawer(false));

  document.getElementById('sendDrawerWhatsApp').addEventListener('click', () => {
    if (quoteCart.length === 0) {
      showToast('Adicione pelo menos 1 item na lista antes de enviar.');
      return;
    }
    window.open(buildWhatsAppUrl(buildQuoteMessage()), '_blank', 'noopener');
  });

  document.getElementById('copyDrawerQuote').addEventListener('click', async () => {
    if (quoteCart.length === 0) {
      showToast('Sua lista de orçamento está vazia.');
      return;
    }
    try {
      await navigator.clipboard.writeText(buildQuoteMessage());
      showToast('Lista de orçamento copiada para a área de transferência!');
    } catch {
      showToast('Não foi possível copiar automaticamente. Use o botão WhatsApp.');
    }
  });

  // Guide tabs
  document.querySelectorAll('.guide-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.guide-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderGuide(tab.dataset.guide);
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('active');
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // B2B Partner WhatsApp button
  document.getElementById('b2bPartnerBtn').addEventListener('click', () => {
    const msg = `Olá, ${STORE_CONFIG.storeName}! Tenho interesse no *Cadastro de Oficina Parceira (Tabela Oficina + Entrega Prioritária)*. Como faço para ativar?`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener');
  });

  // Empty state WhatsApp button
  document.getElementById('emptyStateWhatsAppBtn').addEventListener('click', () => {
    const q = document.getElementById('catalogSearchInput').value.trim();
    const msg = `Olá, ${STORE_CONFIG.storeName}! Procurei por "${q || 'uma peça específica'}" e gostaria de consultar aplicação pelo chassi.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener');
  });

  // Floating WhatsApp button
  document.getElementById('floatingWhatsAppBtn').addEventListener('click', () => {
    const msg = `Olá, ${STORE_CONFIG.storeName}! Preciso de um orçamento de peças (Motor / Suspensão / Câmbio / Freios).`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener');
  });

  // Contact Quote Form
  document.getElementById('contactQuoteForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('qName').value.trim();
    const phone = document.getElementById('qPhone').value.trim();
    const type = document.getElementById('qCustomerType').value;
    const system = document.getElementById('qSystem').value;
    const vehicle = document.getElementById('qVehicle').value.trim();
    const plate = document.getElementById('qPlate').value.trim() || 'Não informada';
    const parts = document.getElementById('qMessage').value.trim();

    const msg = [
      `Olá, ${STORE_CONFIG.storeName}! Novo pedido de orçamento pelo site:`,
      '',
      `*Nome/Oficina:* ${name}`,
      `*WhatsApp:* ${phone}`,
      `*Perfil:* ${type}`,
      `*Sistema:* ${system}`,
      `*Veículo:* ${vehicle}`,
      `*Placa/Chassi:* ${plate}`,
      `*Peças:* ${parts}`
    ].join('\n');

    showToast('Orçamento gerado! Abrindo WhatsApp do balcão...');
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener');
  });
});
