// ============================================================
// DONNÉES — extraites du fichier ToysMaker_sales.csv
// ============================================================
const D = {
  ca_year:    { "2003": 2898149.94, "2004": 3913700.87, "2005": 1479035.98 },
  orders_year:{ "2003": 104,        "2004": 144,         "2005": 59 },
  panier_year:{ "2003": 27866.83,   "2004": 27178.48,    "2005": 25068.41 },

  ca_yq: {
    "2003-Q1": 372018.99,  "2003-Q2": 472627.99,  "2003-Q3": 526941.91,  "2003-Q4": 1526561.05,
    "2004-Q1": 693363.48,  "2004-Q2": 638941.69,  "2004-Q3": 921064.46,  "2004-Q4": 1660331.24,
    "2005-Q1": 888714.7,   "2005-Q2": 590321.28
  },
  orders_yq: {
    "2003-Q1": 14, "2003-Q2": 19, "2003-Q3": 19, "2003-Q4": 52,
    "2004-Q1": 25, "2004-Q2": 28, "2004-Q3": 34, "2004-Q4": 57,
    "2005-Q1": 36, "2005-Q2": 23
  },
  panier_yq: {
    "2003-Q1": 26572.78, "2003-Q2": 24875.16, "2003-Q3": 27733.78, "2003-Q4": 29356.94,
    "2004-Q1": 27734.54, "2004-Q2": 22819.35, "2004-Q3": 27090.13, "2004-Q4": 29128.62,
    "2005-Q1": 24686.52, "2005-Q2": 25666.14
  },

  top_comp_2003: [["Euro Shopping Channel",175552.36],["Mini Gifts Distributors Ltd.",153578.0],["Dragon Souveniers, Ltd.",124304.35],["Muscle Machine Inc",99039.19],["Technics Stores Inc.",89184.52],["Rovelli Gifts",87074.84],["Mini Creations Ltd.",86460.41],["Corporate Gift Ideas Co.",76731.77],["Herkku Gifts",74716.33],["Anna's Decorations, Ltd",73719.12]],
  top_comp_2004: [["Euro Shopping Channel",324185.2],["Mini Gifts Distributors Ltd.",203848.69],["Land of Toys Inc.",117662.31],["Australian Collectors, Co.",114457.88],["Handji Gifts& Co",94303.61],["AV Stores, Co.",93358.18],["Vida Sport, Ltd",93344.91],["Diecast Classics Inc.",90211.47],["Saveley & Henriot, Co.",84856.15],["Marta's Replicas Co.",82219.39]],
  top_comp_2005: [["Euro Shopping Channel",266457.49],["Mini Gifts Distributors Ltd.",173160.5],["La Rochelle Gifts",84115.58],["The Sharp Gifts Warehouse",77690.15],["Reims Collectables",48728.82],["Anna's Decorations, Ltd",47541.29],["Oulu Toy Supplies, Inc.",47182.82],["Salzburg Collectables",46475.4],["Tekni Collectables Inc.",46391.08],["Gifts4AllAges.com",44166.21]],

  top_comp_2003_Q1: [["Rovelli Gifts",52286.77],["Baane Mini Imports",47886.21],["Cruz & Sons Co.",47185.22],["Danish Wholesale Imports",46614.17],["AV Stores, Co.",43515.07]],
  top_comp_2003_Q2: [["Corrida Auto Replicas, Ltd",52927.75],["Australian Collectors, Co.",50117.99],["Muscle Machine Inc",46314.64],["Marseille Mini Autos",42888.13],["Euro Shopping Channel",37092.61]],
  top_comp_2003_Q3: [["Mini Gifts Distributors Ltd.",98547.77],["Toys4GrownUps.com",47663.05],["Mini Creations Ltd.",42578.43],["Euro Shopping Channel",39290.72],["Anna's Decorations, Ltd",38062.52]],
  top_comp_2003_Q4: [["Corporate Gift Ideas Co.",76731.77],["Herkku Gifts",74716.33],["Euro Shopping Channel",64084.23],["Dragon Souveniers, Ltd.",57334.56],["Technics Stores Inc.",55176.87]],
  top_comp_2004_Q1: [["Saveley & Henriot, Co.",84856.15],["Collectable Mini Designs Co.",78462.07],["Euro Shopping Channel",54145.94],["Osaka Souveniers Co.",44120.65],["Auto Canal Petit",43134.62]],
  top_comp_2004_Q2: [["Euro Shopping Channel",104371.61],["The Sharp Gifts Warehouse",58692.89],["Land of Toys Inc.",40345.5],["UK Collectables, Ltd.",38855.28],["Handji Gifts& Co",37451.74]],
  top_comp_2004_Q3: [["Mini Gifts Distributors Ltd.",72655.16],["Amica Models & Co.",72645.01],["Diecast Classics Inc.",55582.45],["Vida Sport, Ltd",52926.07],["La Rochelle Gifts",49791.54]],
  top_comp_2004_Q4: [["Euro Shopping Channel",145830.34],["AV Stores, Co.",93358.18],["Mini Gifts Distributors Ltd.",91135.61],["Australian Collectors, Co.",71625.94],["Volvo Model Replicas, Co",53174.21]],
  top_comp_2005_Q1: [["Euro Shopping Channel",178950.42],["Mini Gifts Distributors Ltd.",167832.5],["Reims Collectables",48728.82],["La Rochelle Gifts",48561.27],["Anna's Decorations, Ltd",47541.29]],
  top_comp_2005_Q2: [["Euro Shopping Channel",87507.07],["The Sharp Gifts Warehouse",77690.15],["Salzburg Collectables",46475.4],["Tekni Collectables Inc.",46391.08],["Gifts4AllAges.com",44166.21]],

  top_prod_2003: [["Classic Cars",1104942.24],["Vintage Cars",575626.41],["Trucks and Buses",359819.43],["Motorcycles",310176.51],["Planes",242883.3],["Ships",233746.81],["Trains",70955.24]],
  top_prod_2004: [["Classic Cars",1335951.93],["Vintage Cars",782195.0],["Motorcycles",468423.82],["Planes",459210.25],["Trucks and Buses",440763.39],["Ships",324998.78],["Trains",102157.7]],
  top_prod_2005: [["Classic Cars",527652.23],["Vintage Cars",286390.64],["Motorcycles",192485.96],["Planes",175848.66],["Trucks and Buses",146772.36],["Ships",119194.81],["Trains",30691.32]],

  top_prod_2003_Q1: [["Classic Cars",123144.4],["Vintage Cars",104661.21],["Trucks and Buses",41635.99],["Planes",36162.92],["Motorcycles",33205.23],["Ships",24475.69],["Trains",8733.55]],
  top_prod_2003_Q2: [["Classic Cars",153866.34],["Vintage Cars",87545.18],["Planes",63000.16],["Trucks and Buses",61255.73],["Ships",53207.54],["Motorcycles",39662.69],["Trains",14090.35]],
  top_prod_2003_Q3: [["Classic Cars",202648.74],["Vintage Cars",91826.67],["Motorcycles",72641.3],["Trucks and Buses",71427.17],["Ships",44196.8],["Planes",30791.77],["Trains",13409.46]],
  top_prod_2003_Q4: [["Classic Cars",625282.76],["Vintage Cars",291593.35],["Trucks and Buses",185500.54],["Motorcycles",164667.29],["Planes",112928.45],["Ships",111866.78],["Trains",34721.88]],
  top_prod_2004_Q1: [["Classic Cars",251630.19],["Vintage Cars",135349.39],["Ships",76697.06],["Motorcycles",76352.07],["Planes",67553.61],["Trucks and Buses",64403.03],["Trains",21378.13]],
  top_prod_2004_Q2: [["Classic Cars",192308.24],["Vintage Cars",117826.39],["Motorcycles",110008.17],["Planes",92100.78],["Trucks and Buses",67205.74],["Ships",50175.32],["Trains",9317.05]],
  top_prod_2004_Q3: [["Classic Cars",348167.9],["Vintage Cars",169702.0],["Motorcycles",107767.75],["Trucks and Buses",101457.66],["Planes",98448.16],["Ships",71024.04],["Trains",24496.95]],
  top_prod_2004_Q4: [["Classic Cars",543845.6],["Vintage Cars",359317.22],["Trucks and Buses",207696.96],["Planes",201107.7],["Motorcycles",174295.83],["Ships",127102.36],["Trains",46965.57]],
  top_prod_2005_Q1: [["Classic Cars",305662.55],["Vintage Cars",187294.32],["Motorcycles",110991.37],["Planes",104633.52],["Ships",87573.69],["Trucks and Buses",71117.32],["Trains",21441.93]],
  top_prod_2005_Q2: [["Classic Cars",221989.68],["Vintage Cars",99096.32],["Motorcycles",81494.59],["Trucks and Buses",75655.04],["Planes",71215.14],["Ships",31621.12],["Trains",9249.39]],

  country_2003: [["USA",1071630.77],["Spain",348420.74],["France",252654.51],["Australia",209027.3],["Norway",155920.2],["UK",155011.77],["Singapore",124304.35],["Italy",116588.62],["Finland",92044.87],["Denmark",79387.38]],
  country_2004: [["USA",1393102.17],["France",460819.18],["Spain",406827.74],["UK",226135.66],["Australia",191590.75],["Italy",155321.08],["Canada",123743.04],["Japan",122336.58],["Germany",121874.98],["Singapore",97103.61]],
  country_2005: [["USA",521692.27],["Spain",266457.49],["France",205784.16],["Australia",120980.41],["Finland",110781.32],["Austria",54814.6],["Italy",37493.17],["UK",32055.91],["Japan",30740.11],["Sweden",27884.28]],

  prod_year_evolution: {
    "Motorcycles":     { "2003": 310176.51, "2004": 468423.82, "2005": 192485.96 },
    "Classic Cars":    { "2003": 1104942.24,"2004": 1335951.93,"2005": 527652.23 },
    "Trucks and Buses":{ "2003": 359819.43, "2004": 440763.39, "2005": 146772.36 },
    "Vintage Cars":    { "2003": 575626.41, "2004": 782195.0,  "2005": 286390.64 },
    "Planes":          { "2003": 242883.3,  "2004": 459210.25, "2005": 175848.66 },
    "Ships":           { "2003": 233746.81, "2004": 324998.78, "2005": 119194.81 },
    "Trains":          { "2003": 70955.24,  "2004": 102157.7,  "2005": 30691.32  }
  }
};

// ============================================================
// CONSTANTES
// ============================================================
const PROD_COLORS = {
  "Classic Cars":     "#185FA5",
  "Vintage Cars":     "#1D9E75",
  "Motorcycles":      "#D85A30",
  "Trucks and Buses": "#BA7517",
  "Planes":           "#7F77DD",
  "Ships":            "#D4537E",
  "Trains":           "#888780"
};

// état des onglets actifs pour chaque section
const tabs = { ca: 'ann', panier: 'ann' };

// stockage des instances Chart.js pour pouvoir les détruire avant recréation
let charts = {};

// ============================================================
// UTILITAIRES
// ============================================================

/** Formate un nombre en K€ ou M€ */
function fmt(v) {
  if (v >= 1e6) return (v / 1e6).toFixed(2) + 'M€';
  if (v >= 1e3) return Math.round(v / 1e3) + 'K€';
  return Math.round(v) + '€';
}

/** Calcule la variation en % entre deux valeurs */
function pct(a, b) {
  return b ? Math.round((a - b) / b * 100) : null;
}

/** Retourne les valeurs des filtres sélectionnés */
function getFilters() {
  return {
    y: document.getElementById('selYear').value,
    q: document.getElementById('selQ').value
  };
}

// ============================================================
// MISE À JOUR DES KPIs
// ============================================================
function updateKPIs() {
  const { y, q } = getFilters();
  let ca, orders, panier, prevCA, prevOrders, prevPanier;

  if (y === 'all' && q === 'all') {
    // toutes les années confondues
    ca     = Object.values(D.ca_year).reduce((a, b) => a + b, 0);
    orders = Object.values(D.orders_year).reduce((a, b) => a + b, 0);
    panier = ca / orders;

  } else if (y !== 'all' && q === 'all') {
    // une année entière → on peut calculer la variation vs l'année précédente
    ca = D.ca_year[y]; orders = D.orders_year[y]; panier = D.panier_year[y];
    const yrs = ['2003', '2004', '2005'];
    const pi = yrs.indexOf(y);
    if (pi > 0) {
      prevCA     = D.ca_year[yrs[pi - 1]];
      prevOrders = D.orders_year[yrs[pi - 1]];
      prevPanier = D.panier_year[yrs[pi - 1]];
    }

  } else {
    // filtre par trimestre (une ou toutes les années)
    const keys = y === 'all'
      ? ['2003', '2004', '2005'].map(yr => `${yr}-${q}`)
      : [`${y}-${q}`];
    ca     = keys.reduce((s, k) => s + (D.ca_yq[k] || 0), 0);
    orders = keys.reduce((s, k) => s + (D.orders_yq[k] || 0), 0);
    panier = ca / orders;
  }

  document.getElementById('kpiCA').textContent     = fmt(ca);
  document.getElementById('kpiOrders').textContent  = orders;
  document.getElementById('kpiPanier').textContent  = fmt(panier);

  // affiche la variation si disponible
  const showEvol = (elId, cur, prev) => {
    const el = document.getElementById(elId);
    if (prev) {
      const p = pct(cur, prev);
      el.innerHTML = `<span class="${p >= 0 ? 'kpi-pos' : 'kpi-neg'}">${p >= 0 ? '+' : ''}${p}% vs année précédente</span>`;
    } else {
      el.textContent = '';
    }
  };
  showEvol('kpiCAEvol',     ca,     prevCA);
  showEvol('kpiOrdersEvol', orders, prevOrders);
  showEvol('kpiPanierEvol', panier, prevPanier);
}

// ============================================================
// GESTION DES GRAPHIQUES (Chart.js)
// ============================================================

/** Détruit l'ancien graphique si existant, puis en crée un nouveau */
function makeOrUpdateChart(id, config) {
  if (charts[id]) charts[id].destroy();
  charts[id] = new Chart(document.getElementById(id), config);
}

/** Graphique CA + Commandes (barres + courbe) */
function updateCAChart() {
  const mode = tabs.ca;
  const { y, q } = getFilters();
  let labels, dataCA, dataOrders;

  if (mode === 'ann') {
    labels      = ['2003', '2004', '2005'];
    dataCA      = labels.map(k => D.ca_year[k]);
    dataOrders  = labels.map(k => D.orders_year[k]);
  } else {
    const allQ = ['2003-Q1','2003-Q2','2003-Q3','2003-Q4','2004-Q1','2004-Q2','2004-Q3','2004-Q4','2005-Q1','2005-Q2'];
    const filtered = allQ.filter(k => {
      const [yr, qu] = k.split('-');
      return (y === 'all' || yr === y) && (q === 'all' || qu === q) && D.ca_yq[k] !== undefined;
    });
    labels     = filtered;
    dataCA     = filtered.map(k => D.ca_yq[k]);
    dataOrders = filtered.map(k => D.orders_yq[k]);
  }

  makeOrUpdateChart('chartCA', {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'CA (€)', data: dataCA, backgroundColor: '#378ADD', borderRadius: 5, yAxisID: 'y' },
        { label: 'Commandes', data: dataOrders, type: 'line', borderColor: '#D85A30', backgroundColor: '#D85A30', pointRadius: 5, yAxisID: 'y1', tension: .35 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y:  { ticks: { callback: v => fmt(v) }, grid: { color: 'rgba(0,0,0,.06)' } },
        y1: { position: 'right', grid: { display: false }, ticks: { color: '#D85A30', font: { size: 11 } } }
      }
    }
  });
}

/** Graphique panier moyen (courbe) */
function updatePanierChart() {
  const mode = tabs.panier;
  const { y, q } = getFilters();
  let labels, vals;

  if (mode === 'ann') {
    labels = ['2003', '2004', '2005'];
    vals   = labels.map(k => D.panier_year[k]);
  } else {
    const allQ = ['2003-Q1','2003-Q2','2003-Q3','2003-Q4','2004-Q1','2004-Q2','2004-Q3','2004-Q4','2005-Q1','2005-Q2'];
    const filtered = allQ.filter(k => {
      const [yr, qu] = k.split('-');
      return (y === 'all' || yr === y) && (q === 'all' || qu === q) && D.panier_yq[k] !== undefined;
    });
    labels = filtered;
    vals   = filtered.map(k => D.panier_yq[k]);
  }

  makeOrUpdateChart('chartPanier', {
    type: 'line',
    data: {
      labels,
      datasets: [{ label: 'Panier moyen', data: vals, borderColor: '#1D9E75', backgroundColor: 'rgba(29,158,117,.1)', fill: true, pointRadius: 5, tension: .35 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { ticks: { callback: v => fmt(v) }, grid: { color: 'rgba(0,0,0,.06)' } },
        x: { grid: { display: false } }
      }
    }
  });
}

/** Graphique répartition géographique (barres horizontales) */
function updateGeoChart() {
  const { y, q } = getFilters();
  let combined = {};
  (y === 'all' ? ['2003', '2004', '2005'] : [y]).forEach(yr => {
    (D[`country_${yr}`] || []).forEach(([c, v]) => { combined[c] = (combined[c] || 0) + v; });
  });
  const sorted = Object.entries(combined).sort((a, b) => b[1] - a[1]).slice(0, 10);

  document.getElementById('geoTitle').textContent =
    `Top 10 pays — ${y === 'all' ? 'toutes années' : y}${q !== 'all' ? ' ' + q : ''}`;

  makeOrUpdateChart('chartGeo', {
    type: 'bar',
    data: {
      labels: sorted.map(x => x[0]),
      datasets: [{ label: 'CA', data: sorted.map(x => x[1]), backgroundColor: '#7F77DD', borderRadius: 4 }]
    },
    options: {
      indexAxis: 'y', responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { callback: v => fmt(v) }, grid: { color: 'rgba(0,0,0,.06)' } },
        y: { grid: { display: false }, ticks: { font: { size: 11 } } }
      }
    }
  });
}

/** Classement produits (barres HTML) */
function updateProdBars() {
  const { y, q } = getFilters();
  const key = y !== 'all' && q !== 'all' ? `top_prod_${y}_${q}` : y !== 'all' ? `top_prod_${y}` : null;

  let prods;
  if (!key || !D[key]) {
    // agrégation toutes années
    let combined = {};
    ['2003', '2004', '2005'].forEach(yr => {
      (D[`top_prod_${yr}`] || []).forEach(([p, v]) => { combined[p] = (combined[p] || 0) + v; });
    });
    prods = Object.entries(combined).sort((a, b) => b[1] - a[1]);
  } else {
    prods = [...D[key]];
  }

  const max = prods[0][1];
  document.getElementById('prodTitle').textContent =
    `Classement produits — ${y === 'all' ? 'toutes années' : y}${q !== 'all' ? ' ' + q : ''}`;

  document.getElementById('prodBars').innerHTML = prods.map(([p, v], i) => `
    <div class="rank-item">
      <span class="rank-num">${i + 1}</span>
      <span class="rank-name" title="${p}">${p}</span>
      <div class="rank-bar-wrap">
        <div class="rank-bar" style="width:${Math.round(v / max * 100)}%; background:${PROD_COLORS[p] || '#888'}"></div>
      </div>
      <span class="rank-val">${fmt(v)}</span>
    </div>`).join('');
}

/** Top entreprises (barres HTML) */
function updateCompBars() {
  const { y, q } = getFilters();
  const key = y !== 'all' && q !== 'all' ? `top_comp_${y}_${q}` : y !== 'all' ? `top_comp_${y}` : null;

  let comps;
  if (!key || !D[key]) {
    let combined = {};
    ['2003', '2004', '2005'].forEach(yr => {
      (D[`top_comp_${yr}`] || []).forEach(([c, v]) => { combined[c] = (combined[c] || 0) + v; });
    });
    comps = Object.entries(combined).sort((a, b) => b[1] - a[1]).slice(0, 10);
  } else {
    comps = [...D[key]];
  }

  const max = comps[0][1];
  const showCount = key && key.includes('_Q') ? 5 : 10;
  document.getElementById('compTitle').textContent =
    `Top ${showCount} entreprises — ${y === 'all' ? 'toutes années' : y}${q !== 'all' ? ' ' + q : ''}`;

  document.getElementById('compBars').innerHTML = comps.slice(0, showCount).map(([c, v], i) => `
    <div class="rank-item">
      <span class="rank-num">${i + 1}</span>
      <span class="rank-name" title="${c}">${c}</span>
      <div class="rank-bar-wrap">
        <div class="rank-bar" style="width:${Math.round(v / max * 100)}%; background:#378ADD"></div>
      </div>
      <span class="rank-val">${fmt(v)}</span>
    </div>`).join('');
}

/** Graphique évolution par produit (courbes multi-lignes) */
function updateEvoChart() {
  const prods  = Object.keys(PROD_COLORS);
  const labels = ['2003', '2004', '2005'];
  const datasets = prods.map(p => ({
    label: p,
    data: labels.map(y => D.prod_year_evolution[p][y] || 0),
    borderColor: PROD_COLORS[p],
    backgroundColor: PROD_COLORS[p],
    pointRadius: 5,
    tension: .35,
    fill: false
  }));

  // légende manuelle
  document.getElementById('legEvo').innerHTML = prods
    .map(p => `<span><span class="legend-dot" style="background:${PROD_COLORS[p]}"></span>${p}</span>`)
    .join('');

  makeOrUpdateChart('chartEvo', {
    type: 'line',
    data: { labels, datasets },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { ticks: { callback: v => fmt(v) }, grid: { color: 'rgba(0,0,0,.06)' } },
        x: { grid: { display: false } }
      }
    }
  });
}

// ============================================================
// GESTION DES ONGLETS
// ============================================================
function switchTab(chart, mode) {
  tabs[chart] = mode;
  const id = `tabs${chart.charAt(0).toUpperCase() + chart.slice(1)}`;
  document.querySelectorAll(`#${id} .tab`).forEach((t, i) => {
    t.classList.toggle('active', (mode === 'ann' && i === 0) || (mode === 'trim' && i === 1));
  });
  if (chart === 'ca') updateCAChart();
  else updatePanierChart();
}

// ============================================================
// POINT D'ENTRÉE — appelé à chaque changement de filtre
// ============================================================
function update() {
  updateKPIs();
  updateCAChart();
  updatePanierChart();
  updateGeoChart();
  updateProdBars();
  updateCompBars();
}

// Initialisation au chargement de la page
update();
updateEvoChart();
