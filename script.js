// Script principal para Baterias 1

// Dados carregados do arquivo JSON
let data = [];
let vehiclesList = [];
let selectedCity = null;
// Variável global para armazenar a localização do usuário (latitude e longitude)
let userLocation = null;
let selectedVehicle = null;

// === Ícones estáticos ===
// Para evitar problemas de caminho em ambientes distintos (file://, GitHub Pages, Vercel),
// utilizamos caminhos relativos simples para as imagens SVG presentes em assets/icons.
// Embed SVG icons as data URIs tinted with the brand colour (#1E5CBF).
// Using data URIs avoids path issues across different hosting environments
// and ensures the icons display with the correct colour on every page.
const ICONS = {
  pin: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiA+CiAgPHBhdGggZmlsbD0iIzFFNUNCRiIgZD0iTTEyIDJDOC4xMyAyIDUgNS4xMyA1IDljMCA1LjI1IDcgMTMgNyAxM3M3LTcuNzUgNy0xM2MwLTMuODctMy4xMy03LTctN3ptMCA5LjVjLTEuMzggMC0yLjUtMS4xMi0yLjUtMi41czEuMTItMi41IDIuNS0yLjUgMi41IDEuMTIgMi41IDIuNS0xLjEyIDIuNS0yLjUgMi41eiIvPgo8L3N2Zz4=',
  battery: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZmlsbD0iIzFFNUNCRiIgZD0iTTgwIDk2YzAtMTcuNyAxNC4zLTMyIDMyLTMybDY0IDBjMTcuNyAwIDMyIDE0LjMgMzIgMzJsOTYgMGMwLTE3LjcgMTQuMy0zMiAzMi0zMmw2NCAwYzE3LjcgMCAzMiAxNC4zIDMyIDMybDE2IDBjMzUuMyAwIDY0IDI4LjcgNjQgNjRsMCAyMjRjMCAzNS4zLTI4LjcgNjQtNjQgNjRMNjQgNDQ4Yy0zNS4zIDAtNjQtMjguNy02NC02NEwwIDE2MGMwLTM1LjMgMjguNy02NCA2NC02NGwxNiAwem0zMDQgOTZjMC04LjgtNy4yLTE2LTE2LTE2cy0xNiA3LjItMTYgMTZsMCAzMi0zMiAwYy04LjggMC0xNiA3LjItMTYgMTZzNy4yIDE2IDE2IDE2bDMyIDAgMCAzMmMwIDguOCA3LjIgMTYgMTYgMTZzMTYtNy4yIDE2LTE2bDAtMzIgMzIgMGM4LjggMCAxNi03LjIgMTYtMTZzLTcuMi0xNi0xNi0xNmwtMzIgMCAwLTMyek04MCAyNDBjMCA4LjggNy4yIDE2IDE2IDE2bDk2IDBjOC44IDAgMTYtNy4yIDE2LTE2cy03LjItMTYtMTYtMTZsLTk2IDBjLTguOCAwLTE2IDcuMi0xNiAxNnoiLz48L3N2Zz4=',
  card: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgPgogIDwhLS0gQSBzdHlsaXplZCBjcmVkaXQvZGViaXQgY2FyZCBpY29uIGluIGJyYW5kIGJsdWUgd2l0aCB3aGl0ZSBzdHJpcGVzIC0tPgogIDxyZWN0IGZpbGw9IiMxRTVDQkYiIHg9IjQiIHk9IjE2IiB3aWR0aD0iNTYiIGhlaWdodD0iMzIiIHJ4PSI0IiAgLz4KICA8cmVjdCB4PSI4IiB5PSIyNCIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjYiICAvPgogIDxyZWN0IHg9IjgiIHk9IjM0IiB3aWR0aD0iMjQiIGhlaWdodD0iNiIgIC8+Cjwvc3ZnPg==',
  shield: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgPgogIDwhLS0gQSBzaW1wbGUgc2hpZWxkIGljb24gcmVwcmVzZW50aW5nIHdhcnJhbnR5LiBUaGUgb3V0ZXIgc2hpZWxkIGlzIGJsdWU7IGlubmVyIHNoYXBlIGlzIHdoaXRlLiAtLT4KICA8cGF0aCBmaWxsPSIjMUU1Q0JGIiBkPSJNMzIgNEwxMiAxMnYyMGMwIDE0IDEwIDI3IDIwIDMwIDEwLTMgMjAtMTYgMjAtMzBWMTJMMzIgNHoiICAvPgogIDxwYXRoIGQ9Ik0zMiAxMEwxNiAxNnYxNmMwIDEwIDcgMjAgMTYgMjIgOS0yIDE2LTEyIDE2LTIyVjE2TDMyIDEweiIgIC8+Cjwvc3ZnPg==',
  discount: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgPgogIDwhLS0gQSBibHVlIHJvdW5kZWQgc3F1YXJlIGNvbnRhaW5pbmcgYSBwZXJjZW50IHN5bWJvbCAtLT4KICA8cmVjdCBmaWxsPSIjMUU1Q0JGIiB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHJ4PSI4IiAgLz4KICA8IS0tIFBlcmNlbnQgc3ltYm9sIGNvbXBvc2VkIG9mIHR3byBjaXJjbGVzIGFuZCBhIGRpYWdvbmFsIGxpbmUgLS0+CiAgPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iNiIgIC8+CiAgPGNpcmNsZSBjeD0iNDQiIGN5PSI0NCIgcj0iNiIgIC8+CiAgPGxpbmUgeDE9IjI0IiB5MT0iMjQiIHgyPSI0MCIgeTI9IjQwIiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iNiIgLz4KPC9zdmc+'
};

// === Novas variáveis globais ===
// Armazena a bateria atualmente escolhida pelo usuário. Enquanto o usuário
// não selecionar uma opção de bateria (Moura, Heliar ou Econômica), este
// valor permanece null. Cada opção contém preço, desconto calculado e
// outras informações derivadas da bateria selecionada no fluxo 1.
let selectedBattery = null;
// Lista com as três opções de bateria geradas para o veículo
// selecionado. Cada item terá as propriedades brand, price, discount,
// image e outros dados necessários para exibir o cartão.
let batteryOptionsList = [];

// Lista de capitais brasileiras + Campina Grande
const cities = [
  'Rio Branco, AC',
  'Maceió, AL',
  'Macapá, AP',
  'Manaus, AM',
  'Salvador, BA',
  'Fortaleza, CE',
  'Brasília, DF',
  'Vitória, ES',
  'Goiânia, GO',
  'São Luís, MA',
  'Cuiabá, MT',
  'Campo Grande, MS',
  'Belo Horizonte, MG',
  'Belém, PA',
  'João Pessoa, PB',
  'Curitiba, PR',
  'Recife, PE',
  'Teresina, PI',
  'Rio de Janeiro, RJ',
  'Natal, RN',
  'Porto Velho, RO',
  'Boa Vista, RR',
  'Porto Alegre, RS',
  'Florianópolis, SC',
  'São Paulo, SP',
  'Aracaju, SE',
  'Palmas, TO',
  'Campina Grande, PB'
];

// Elementos da UI
const selectionModal = document.getElementById('selectionModal');
const cityListEl = document.getElementById('cityList');
const cityInput = document.getElementById('cityInput');
const vehicleInput = document.getElementById('vehicleInput');
const vehicleListEl = document.getElementById('vehicleList');
const selectVehicleBtn = document.getElementById('selectVehicle');
const useLocationBtn = document.getElementById('useLocation');
const batteryCard = document.getElementById('batteryCard');
const orderSection = document.getElementById('orderSection');
const orderForm = document.getElementById('orderForm');
const progressSteps = document.querySelectorAll('.progress-step');
const formSteps = document.querySelectorAll('.form-step');
const orderSummary = document.getElementById('orderSummary');

// Carrega dados a partir de uma variável global definida em bateriasData.js
async function loadData() {
  // Se a variável não estiver definida, aborta
  if (!window.bateriasData) {
    console.error('Dados de baterias não encontrados. Certifique-se de incluir bateriasData.js.');
    return;
  }
  data = window.bateriasData;
  // Construir lista de veículos únicos (marca + modelo + ano)
  const seen = new Set();
  vehiclesList = data.map((item) => {
    // Inclui a motorização/versão no identificador único para permitir pesquisa mais detalhada.
    const key = `${item.marca} ${item.modelo} ${item.ano} ${item.versao}`;
    if (!seen.has(key)) {
      seen.add(key);
      return {
        key,
        marca: item.marca,
        modelo: item.modelo,
        ano: item.ano,
        versao: item.versao,
        bateria: item.bateria,
        tecnologia: item.tecnologia,
        preco: item.preco,
        garantia: item.garantia,
        cca: item.cca,
        peso: item.peso,
      };
    }
    return null;
  }).filter(Boolean);
  // Popular datalist de veículos
  populateVehicleList();
}

// Preenche o datalist de cidades
function populateCityList() {
  cityListEl.innerHTML = '';
  cities.sort().forEach((city) => {
    const option = document.createElement('option');
    option.value = city;
    cityListEl.appendChild(option);
  });
}

// Abre o modal de seleção
function openSelectionModal() {
  selectionModal.classList.remove('hidden');
  cityInput.focus();
}

// Fecha o modal de seleção
function closeSelectionModal() {
  selectionModal.classList.add('hidden');
}

// Usa geolocalização para preencher cidade (simples)
function useLocation() {
  if (!navigator.geolocation) {
    alert('Geolocalização não suportada');
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      // Salva a posição para uso posterior
      userLocation = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      };
      // Marca como localização atual (pode ser substituída manualmente)
      cityInput.value = 'Minha localização';
    },
    (err) => {
      alert('Não foi possível obter localização');
    }
  );
}

// Filtra sugestões de veículos conforme digitação
// Popula datalist de veículos
function populateVehicleList() {
  if (!vehicleListEl) return;
  vehicleListEl.innerHTML = '';
  vehiclesList.forEach((item) => {
    const option = document.createElement('option');
    option.value = item.key;
    vehicleListEl.appendChild(option);
  });
}

// Selecionar veículo via botão
function selectVehicle() {
  const city = cityInput.value.trim();
  if (!city) {
    alert('Selecione uma cidade.');
    return;
  }
  const vehicleKey = vehicleInput.value.trim();
  if (!vehicleKey) {
    alert('Digite e selecione um veículo válido.');
    return;
  }
  // Encontrar veículo na lista (ignora diferenças de maiúsculas e acentos)
  // Função de normalização: ignora diferenças de caixa, acentos e tipos de hífen
  const normalize = (str) => {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[-–—]/g, '') // remove hífens e travessões
      .replace(/\s+/g, ' ') // normaliza espaços consecutivos
      .trim();
  };
  const vKeyNorm = normalize(vehicleKey);
  // Tenta encontrar correspondência exata pelo valor normalizado
  selectedVehicle = vehiclesList.find((v) => normalize(v.key) === vKeyNorm);
  if (!selectedVehicle) {
    // Se não encontrar exato, tenta localizar por correspondência parcial (fuzzy)
    selectedVehicle = vehiclesList.find((v) => normalize(v.key).includes(vKeyNorm));
    if (!selectedVehicle) {
      alert('Veículo não encontrado.');
      return;
    }
  }
  selectedCity = city;
  closeSelectionModal();
  // Exibe as opções de bateria ao invés de apenas um cartão. O formulário
  // de pedido ficará oculto até que o usuário selecione uma bateria.
  showBatteryOptions();
}

// Exibe cartão com informações da bateria recomendada
function showBatteryCard() {
  // Limpa cartão atual
  batteryCard.innerHTML = '';
  if (!selectedVehicle) return;
  // Seleciona imagem conforme tecnologia
  const tech = selectedVehicle.tecnologia.toUpperCase();
  // Seleciona a imagem da bateria de acordo com a marca/tecnologia para o cartão final.
  // Reutiliza a imagem da bateria selecionada, caso exista; caso contrário,
  // utiliza imagens tratadas conforme a tecnologia.
  let imgSrc = '';
  if (selectedBattery && selectedBattery.image) {
    imgSrc = selectedBattery.image;
  } else {
    const t = tech.toUpperCase();
    if (selectedVehicle.marca && selectedVehicle.marca.toUpperCase() === 'HELIAR') {
      // Usa imagens específicas para Heliar
      if (t.includes('AGM')) imgSrc = 'assets/baterias/heliar-agm.png';
      else if (t.includes('EFB')) imgSrc = 'assets/baterias/heliar-efb.png';
      else imgSrc = 'assets/baterias/heliar-sli.png';
    } else if (selectedVehicle.marca && selectedVehicle.marca.toUpperCase().includes('ECON')) {
      imgSrc = 'assets/baterias/economica-sli.png';
    } else {
      // Para Moura ou outras, usa imagem padrão de Moura
      imgSrc = 'assets/baterias/moura-sli.png';
    }
  }
  const price = selectedVehicle.preco;
  const monthly = (price / 10).toFixed(2);
  const discount = (price * 0.97).toFixed(2);
  // Calcular amperagem a partir do código da bateria
  let amperagem = '';
  const match = selectedVehicle.bateria.match(/(\d+)/);
  if (match) {
    amperagem = match[1];
  }
  // Texto da garantia (se numérico, acrescenta "meses de garantia")
  // Usa função utilitária para formatar a garantia em meses
  let garantiaText = '';
  if (selectedVehicle.garantia) {
    garantiaText = formatGarantia(selectedVehicle.garantia);
  }
  // Gera HTML do cartão seguindo o layout de referência
  const priceStr = price.toFixed(2).replace('.', ',');
  const monthlyStr = monthly.replace('.', ',');
  const discountStr = discount.replace('.', ',');
  const cardHTML = `
    <div class="battery-card-single">
      <div class="battery-card-header">
        <img class="battery-image" src="${imgSrc.startsWith('./') ? imgSrc : ('./' + imgSrc)}" alt="Bateria" />
        <div class="battery-pricing">
          <div class="installments">Em <span class="highlight-orange">10×</span> sem juros de</div>
          <div class="battery-price">R$ ${monthlyStr}</div>
          <div class="battery-cash"><span class="cash-label">valor à vista</span><br/><span class="cash-price">R$ ${priceStr}</span></div>
        </div>
      </div>
      <div class="battery-discount-row">
        <!-- Removido o ícone de desconto conforme solicitação do cliente -->
        <span><strong>DESCONTO</strong> via PIX ou Dinheiro: R$ ${discountStr}</span>
      </div>
      <div class="battery-specs-row">
        <span><strong>Modelo:</strong> <strong>${selectedVehicle.bateria}</strong></span>
        <span> / </span>
        <span><strong>Amperagem:</strong> <strong>${amperagem ? amperagem + ' Ah' : 'N/A'}</strong></span>
      </div>
      <div class="info-row">
        <div class="info-left">
          <img class="info-icon" src="${ICONS.pin}" alt="Localização" />
          <span>${selectedCity}</span>
        </div>
        <button type="button" class="edit-btn edit-city">Editar</button>
      </div>
      <div class="info-row">
        <div class="info-left">
          <!-- Logo da montadora com fallback genérico -->
        <img class="info-icon" src="assets/logos/${(selectedVehicle.marca || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '')}.svg" alt="${selectedVehicle.marca}" onerror="this.src='assets/logos/generic-car.svg'" />
          <span>${selectedVehicle.modelo} – ${selectedVehicle.ano}</span>
        </div>
        <button type="button" class="edit-btn edit-vehicle">Editar</button>
      </div>
        <div class="battery-features-list">
        <div class="feature-row">
          <img src="${ICONS.battery}" alt="Entrega" />
          <span><span class="highlight-orange">GRÁTIS</span> entrega, teste e instalação</span>
        </div>
        <div class="feature-row">
          <img src="${ICONS.card}" alt="Pagamento" />
          <span>Pagamento na entrega: <span class="highlight-orange">aceitamos cartão, PIX ou dinheiro</span></span>
        </div>
        <div class="feature-row">
          <img src="${ICONS.shield}" alt="Garantia" />
          <span><span class="highlight-orange">${garantiaText}</span></span>
        </div>
      </div>
      <button type="button" class="btn-order-battery">Peça agora sua bateria!</button>
      <div class="footnote">Venda condicionada à devolução da bateria inservível.</div>
    </div>
  `;
  batteryCard.innerHTML = cardHTML;
  batteryCard.style.display = 'block';
  // Preencher opções de parcelas
  populateInstallments(price);
  // Adiciona eventos de edição
  const editCityBtn = batteryCard.querySelector('.edit-city');
  const editVehicleBtn = batteryCard.querySelector('.edit-vehicle');
  if (editCityBtn) {
    editCityBtn.addEventListener('click', () => {
      // Permite editar somente a cidade
      cityInput.value = selectedCity;
      vehicleInput.value = '';
      openSelectionModal();
    });
  }
  if (editVehicleBtn) {
    editVehicleBtn.addEventListener('click', () => {
      // Permite editar o veículo (mantém cidade pré-selecionada)
      cityInput.value = selectedCity;
      vehicleInput.value = '';
      openSelectionModal();
    });
  }
  // Botão para avançar no formulário
  const orderBtn = batteryCard.querySelector('.btn-order-battery');
  if (orderBtn) {
    orderBtn.addEventListener('click', () => {
      showOrderSection();
      setActiveStep(1);
      // Rolagem suave para a seção do pedido
      orderSection.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

// === Função utilitária para obter a imagem correta de acordo com a tecnologia ===
// Retorna o caminho relativo para a imagem da bateria sem fundo, baseado
// na tecnologia da bateria (AGM, EFB ou SLI). Caso a tecnologia não
// corresponda a uma das opções conhecidas, usa a imagem SLI como
// fallback.
function getTechImage(tech) {
  // Para a marca Moura utilizamos sempre a imagem tratada da bateria SLI.
  // Se desejar diferenciar por tecnologia, substitua os caminhos abaixo
  // pelas imagens correspondentes. Caso contrário, a mesma imagem serve
  // para todas as tecnologias.
  return 'assets/baterias/moura-sli.png';
}

// === Imagem específica para a bateria Heliar ===
// Recebe a tecnologia da bateria (AGM, EFB ou SLI) e retorna o
// caminho da imagem correspondente com leve tonalidade verde. Os
// arquivos são gerados a partir das imagens sem fundo e são
// nomeados como bateria_<tech>_heliar.png.
function getHeliarImage(tech) {
  // Seleciona a imagem correspondente à tecnologia: AGM, EFB ou SLI.
  const t = (tech || '').toUpperCase();
  if (t.includes('AGM')) return 'assets/baterias/heliar-agm.png';
  if (t.includes('EFB')) return 'assets/baterias/heliar-efb.png';
  return 'assets/baterias/heliar-sli.png';
}

// === Imagem específica para a opção econômica ===
// Assim como getHeliarImage, esta função retorna a imagem
// correspondente para a bateria econômica. As imagens recebem um
// tratamento mais sóbrio (tom acinzentado) e são nomeadas como
// bateria_<tech>_eco.png.
function getEcoImage(tech) {
  // Para a opção econômica utilizamos a imagem da bateria Zetta (econômica)
  // fornecida pelo usuário. Esta imagem foi tratada para remoção de fundo.
  return 'assets/baterias/economica-sli.png';
}

// === Formata a garantia para meses ===
// Recebe um valor de garantia (número ou string). Se for apenas
// numérico, adiciona "meses de garantia". Se contiver a palavra
// "ano", converte o valor em anos para meses (ex.: "2 Anos" → "24 meses de garantia").
// Para expressões com fração de ano (ex.: "1.5 anos" ou "1,5"), calcula
// apropriadamente. Caso contrário, retorna o texto original sem
// modificação.
function formatGarantia(garantia) {
  if (!garantia && garantia !== 0) return '';
  const str = garantia.toString().trim();
  // Caso seja um número simples (ex.: "24"), trata como meses
  if (/^\d+$/.test(str)) {
    return `${str} meses de garantia`;
  }
  const lower = str.toLowerCase();
  // Se contiver "ano", converte para meses
  if (lower.includes('ano')) {
    // Procura número com possível separador decimal (ponto ou vírgula)
    const match = str.match(/\d+(?:[\.,]\d+)?/);
    if (match) {
      let years = parseFloat(match[0].replace(',', '.'));
      let months = Math.round(years * 12);
      return `${months} meses de garantia`;
    }
  }
  // Caso contrário, retorna o texto original
  return str;
}

// === Cria o elemento do cartão de opção de bateria (Moura, Heliar, Econômica) ===
// Esta função monta um card baseado no layout de referência com imagem da bateria,
// preço parcelado, preço à vista, barra de desconto, modelo e amperagem e uma lista
// de benefícios. Para opções Heliar e Econômica, o modelo exibido é “Compatível”.
function createOptionCard(opt, idx) {
  // Calcula valores para parcelamento e formata números no padrão brasileiro
  const monthly = (opt.price / 10).toFixed(2);
  const monthlyStr = monthly.replace('.', ',');
  const priceStr = opt.price.toFixed(2).replace('.', ',');
  const discountStr = opt.discount.toFixed(2).replace('.', ',');
  // Ajusta modelo: para marcas diferentes de Moura exibe "Compatível"
  let modelLabel = opt.model;
  if (opt.brand !== 'Moura') {
    modelLabel = 'Compatível';
  }
  // Amperagem (Ah) se fornecida
  const ampLabel = opt.amperagem ? `${opt.amperagem} Ah` : 'N/A';
  // Cria elemento de card
  const card = document.createElement('div');
  card.className = 'battery-card';
  // Determina rótulo e classe da tarja de marca
  let brandLabel = 'Bateria ' + opt.brand;
  if (opt.brand === 'Econômica') brandLabel = 'Bateria Econômica';
  const brandClass = 'brand-' + opt.brand.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
  // Informações de cidade e veículo (podem ser indefinidas caso o usuário não tenha selecionado)
  const city = selectedCity || '';
  // Exibe apenas o modelo e ano do veículo, já que a marca é representada pelo ícone
  const vehicleName = selectedVehicle ? `${selectedVehicle.modelo} – ${selectedVehicle.ano}` : '';
  // Normaliza a marca do veículo para formar o caminho da logo. Caso a logo não exista, o atributo onerror garante o uso do ícone genérico
  const normalizeBrand = (str) => (str || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
  // Define o caminho da logo com prefixo relativo para garantir carregamento correto
  // Caminho da logo da montadora; removemos o prefixo './' para evitar problemas com
  // caminhos relativos em diferentes ambientes (file:// ou hospedado). A função
  // normalizeBrand() garante que caracteres especiais sejam removidos.
  const logoPath = 'assets/logos/' + normalizeBrand(selectedVehicle ? selectedVehicle.marca : '') + '.svg';
  // Monta HTML do cartão
  card.innerHTML = `
    <div class="brand-ribbon ${brandClass}">${brandLabel}</div>
    <div class="battery-card-header">
      <img class="battery-image" src="${opt.image.startsWith('./') ? opt.image : ('./' + opt.image)}" alt="Bateria ${opt.brand}" />
      <div class="battery-pricing">
        <div class="installments">Em <span class="highlight-orange">10×</span> sem juros de</div>
        <div class="battery-price">R$ ${monthlyStr}</div>
        <div class="battery-cash"><span class="cash-label">valor à vista</span><br/><span class="cash-price">R$ ${priceStr}</span></div>
      </div>
    </div>
    <div class="battery-discount-row">
      <!-- Removido o ícone de desconto conforme solicitação do cliente -->
      <span><strong>DESCONTO</strong> via PIX ou Dinheiro: R$ ${discountStr}</span>
    </div>
    <div class="battery-specs-row">
      <span><strong>Modelo:</strong> <strong>${modelLabel}</strong></span>
      <span> / </span>
      <span><strong>Amperagem:</strong> <strong>${ampLabel}</strong></span>
    </div>
    <div class="info-row">
      <div class="info-left">
        <img class="info-icon" src="${ICONS.pin}" alt="Localização" />
        <span>${city}</span>
      </div>
      <button type="button" class="edit-btn edit-city">Editar</button>
    </div>
    <div class="info-row">
      <div class="info-left">
        <img class="info-icon" src="${logoPath}" alt="${selectedVehicle ? selectedVehicle.marca : ''}" onerror="this.src='assets/logos/generic-car.svg'" />
        <span>${vehicleName}</span>
      </div>
      <button type="button" class="edit-btn edit-vehicle">Editar</button>
    </div>
    <ul class="battery-features-list">
      <li class="feature-row">
        <img src="${ICONS.battery}" alt="Entrega" />
        <span><span class="highlight-orange">GRÁTIS</span> entrega, teste e instalação</span>
      </li>
      <li class="feature-row">
        <img src="${ICONS.card}" alt="Pagamento" />
        <span>Pagamento na entrega: <span class="highlight-orange">aceitamos cartão, PIX ou dinheiro</span></span>
      </li>
      <li class="feature-row">
        <img src="${ICONS.shield}" alt="Garantia" />
        <span><span class="highlight-orange">${opt.garantia}</span></span>
      </li>
    </ul>
    <button type="button" class="btn-order-battery">Peça agora sua bateria!</button>
  `;
  // Função para selecionar esta opção
  const selectFn = () => {
    chooseBattery(idx);
  };
  // Permite selecionar ao clicar no card inteiro
  card.addEventListener('click', selectFn);
  // Impede que o clique no botão propague para o card (mas seleciona igualmente)
  const btn = card.querySelector('.btn-order-battery');
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectFn();
    });
  }
  // Adiciona ações para editar cidade e veículo diretamente no card
  const editCityBtn = card.querySelector('.edit-city');
  if (editCityBtn) {
    editCityBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      // Preenche o campo de cidade e limpa veículo para permitir nova seleção
      cityInput.value = selectedCity || '';
      vehicleInput.value = '';
      openSelectionModal();
    });
  }
  const editVehicleBtn = card.querySelector('.edit-vehicle');
  if (editVehicleBtn) {
    editVehicleBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      cityInput.value = selectedCity || '';
      vehicleInput.value = '';
      openSelectionModal();
    });
  }
  return card;
}

// === Reinicia o fluxo do pedido ===
// Esta função limpa as seleções atuais (cidade, veículo e bateria),
// oculta cartões e formulários e restaura a página para o estado
// inicial. É utilizada quando o usuário clica na logomarca ou no
// botão "Peça agora" do cabeçalho.
function resetUI() {
  // Zera seleção de veículo e bateria
  selectedVehicle = null;
  selectedBattery = null;
  batteryOptionsList = [];
  // Limpa campos de cidade e veículo
  if (cityInput) cityInput.value = '';
  if (vehicleInput) vehicleInput.value = '';
  // Oculta o sumário do pedido
  orderSummary.classList.add('hidden');
  orderSummary.textContent = '';
  // Oculta cartão de bateria e limpa conteúdo
  batteryCard.innerHTML = '';
  batteryCard.style.display = 'none';
  // Remove classe de opções de bateria, caso tenha sido adicionada no fluxo anterior
  batteryCard.classList.remove('battery-options');
  // Oculta seção de pedido
  orderSection.classList.add('hidden');
  // Exibe o hero novamente rolando ao topo
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Reexibe painel de formulário se estiver oculto
  const formPanel = document.querySelector('.order-form-panel');
  if (formPanel) formPanel.classList.remove('hidden');
  // Restaura passos do formulário
  setActiveStep(1);
  // Reseta formulário
  if (orderForm) orderForm.reset();
}

// === Exibe três opções de bateria (Moura, Heliar e Econômica) ===
// Ao selecionar o veículo (fluxo 1), são geradas três opções de
// bateria: a recomendada (Moura), a alternativa Heliar (3% de
// desconto) e a opção econômica (10% adicional de desconto em cima do
// preço da Heliar). Cada cartão apresenta preço parcelado, preço à
// vista com desconto via PIX/dinheiro e demais especificações da
// bateria. O usuário pode selecionar apenas uma opção.
function showBatteryOptions() {
  if (!selectedVehicle) return;
  // Remove qualquer resumo existente
  orderSummary.classList.add('hidden');
  orderSummary.textContent = '';
  // Calcula preços
  const basePrice = Number(selectedVehicle.preco) || 0;
  const heliarPrice = +(basePrice * 0.97).toFixed(2);
  const ecoPrice = +(heliarPrice * 0.90).toFixed(2);
  // Calcula desconto via PIX (3% de desconto sobre o preço de cada opção)
  const calcDiscount = (price) => +(price * 0.97).toFixed(2);
  // Amperagem a partir do código da bateria
  let amperagem = '';
  const match = selectedVehicle.bateria.match(/(\d+)/);
  if (match) amperagem = match[1];
  // Texto da garantia (converte para meses se necessário)
  let garantiaText = '';
  if (selectedVehicle.garantia) {
    garantiaText = formatGarantia(selectedVehicle.garantia);
  }
  // Define lista de opções
  batteryOptionsList = [
    {
      brand: 'Moura',
      price: basePrice,
      discount: calcDiscount(basePrice),
      technology: selectedVehicle.tecnologia,
      model: selectedVehicle.bateria,
      amperagem: amperagem,
      cca: selectedVehicle.cca,
      garantia: garantiaText,
      // Moura utiliza a imagem correspondente à tecnologia original
      image: getTechImage(selectedVehicle.tecnologia),
    },
    {
      brand: 'Heliar',
      price: heliarPrice,
      discount: calcDiscount(heliarPrice),
      technology: selectedVehicle.tecnologia,
      model: selectedVehicle.bateria,
      amperagem: amperagem,
      cca: selectedVehicle.cca,
      garantia: garantiaText,
      // Heliar utiliza a imagem com tonalidade verde
      image: getHeliarImage(selectedVehicle.tecnologia),
    },
    {
      brand: 'Econômica',
      price: ecoPrice,
      discount: calcDiscount(ecoPrice),
      technology: selectedVehicle.tecnologia,
      model: selectedVehicle.bateria,
      amperagem: amperagem,
      cca: selectedVehicle.cca,
      garantia: garantiaText,
      // Econômica utiliza a imagem com tonalidade acinzentada
      image: getEcoImage(selectedVehicle.tecnologia),
    },
  ];
  // Prepara UI: mostrar a seção de pedido e ocultar painel do formulário
  orderSection.classList.remove('hidden');
  const formPanel = document.querySelector('.order-form-panel');
  if (formPanel) formPanel.classList.add('hidden');
  // Limpa cartão e exibe as opções
  batteryCard.innerHTML = '';
  batteryCard.classList.add('battery-options');
  batteryCard.style.display = 'flex';
  batteryOptionsList.forEach((opt, idx) => {
    // Cria o card utilizando a função utilitária
    const card = createOptionCard(opt, idx);
    batteryCard.appendChild(card);
  });
  // Rola a página até a seção de pedidos para exibir as opções
  orderSection.scrollIntoView({ behavior: 'smooth' });
}

// === Seleciona uma das baterias oferecidas ===
// Define qual bateria foi escolhida, atualiza o layout para destacar o
// cartão selecionado e revela o formulário de pedido. O preço das
// parcelas é recalculado de acordo com a opção selecionada.
function chooseBattery(index) {
  const opt = batteryOptionsList[index];
  if (!opt) return;
  selectedBattery = opt;
  
  // Remove a classe battery-options do container para mudar o layout
  batteryCard.classList.remove('battery-options');
  
  // Atualiza visual de seleção
  const cards = batteryCard.querySelectorAll('.battery-card');
  cards.forEach((c, i) => {
    if (i === index) {
      c.classList.add('selected');
      c.classList.add('single-selected');
      // Mantém apenas o cartão selecionado visível
      c.style.display = 'flex';
    } else {
      c.classList.remove('selected');
      // Oculta cartões não selecionados
      c.style.display = 'none';
    }
  });
  
  // Adiciona classe para controlar layout via CSS
  const orderContainer = document.querySelector('.order-container');
  if (orderContainer) {
    orderContainer.classList.add('selected-battery');
  }
  
  // Exibe painel do formulário
  const formPanel = document.querySelector('.order-form-panel');
  if (formPanel) {
    formPanel.classList.remove('hidden');
  }
  
  // Garante que a seção de pedido esteja visível
  orderSection.classList.remove('hidden');
  // Ajusta passo ativo para o primeiro passo do formulário
  setActiveStep(1);
  // Preenche opções de parcelas conforme o preço da bateria escolhida
  populateInstallments(opt.price);
  // Rola a página até o início do formulário para facilitar o preenchimento
  setTimeout(() => {
    formPanel.scrollIntoView({ behavior: 'smooth' });
  }, 100);
}

// Preenche opções de parcelas no select
function populateInstallments(price) {
  const select = document.getElementById('installments');
  select.innerHTML = '';
  for (let i = 1; i <= 10; i++) {
    const total = price;
    const monthly = (price / i).toFixed(2);
    const option = document.createElement('option');
    option.value = `${i}x de R$ ${monthly.replace('.', ',')}`;
    option.textContent = `${i}x de R$ ${monthly.replace('.', ',')} sem juros`;
    select.appendChild(option);
  }
}

// Exibe a seção de pedido e ativa passo 1
function showOrderSection() {
  orderSection.classList.remove('hidden');
  setActiveStep(1);
}

// Atualiza passo ativo na UI
function setActiveStep(step) {
  progressSteps.forEach((el) => {
    if (parseInt(el.dataset.step) === step) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
  formSteps.forEach((el) => {
    if (parseInt(el.dataset.step) === step) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}

// Gera o resumo do pedido
function generateSummary() {
  const deliveryTime = document.querySelector('input[name="deliveryTime"]:checked').value;
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const address = document.getElementById('address').value.trim();
  const number = document.getElementById('number').value.trim();
  const neighborhood = document.getElementById('neighborhood').value.trim();
  const complement = document.getElementById('complement').value.trim();
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const cardFlag = document.getElementById('cardFlag').value;
  const installments = document.getElementById('installments').value;
  const documentID = document.getElementById('document').value.trim();
  const summaryLines = [];
  // Limpa linhas para reescrever a estrutura
  summaryLines.length = 0;
  // Gera um código de pedido baseado no timestamp (4 últimos dígitos) para identificação
  const orderCode = String(Date.now()).slice(-6);
  // Data e hora atuais
  const now = new Date();
  const dateOrder = now.toLocaleDateString('pt-BR');
  const timeOrder = now.toLocaleTimeString('pt-BR');
  // Extrai amperagem novamente
  let amp = '';
  const m = selectedVehicle.bateria.match(/(\d+)/);
  if (m) amp = m[1];
  // Cabeçalho e dados principais com formatação amigável para WhatsApp
  summaryLines.push(`*Pedido*: #${orderCode}`);
  // Linha em branco para separar seções
  summaryLines.push('');
  summaryLines.push(`*Dados do Pedido*`);
  summaryLines.push(`*Tipo de entrega:* ${deliveryTime === '45min' ? 'Entrega imediata' : 'Entrega agendada'}`);
  summaryLines.push(`*Data/Hora do pedido:* ${dateOrder} ${timeOrder}`);
  // Se agendado, incluir data e hora do agendamento
  if (deliveryTime !== '45min') {
    const date = document.getElementById('scheduleDate').value;
    const time = document.getElementById('scheduleTime').value;
    let dateStr = date;
    let timeStr = time;
    if (date) {
      const d = new Date(date);
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      dateStr = `${day}/${month}/${year}`;
    }
    if (time) {
      timeStr = time;
    }
    const locOpt = document.querySelector('input[name="scheduleLocation"]:checked').value;
    const locText = locOpt === 'same' ? 'Mesma do endereço informado' : 'A ser definida pelo cliente';
    summaryLines.push(`*Data/hora do agendamento:* ${dateStr} ${timeStr}`);
    summaryLines.push(`*Local da troca:* ${locText}`);
  }
  // Inclui a marca da bateria (opção escolhida) antes do modelo
  // Marca da bateria: prioriza a marca dentro do objeto selectedBattery (brand ou marca_bateria) ou utiliza a marca da bateria do veículo
  const batteryBrand =
    (selectedBattery && (selectedBattery.brand || selectedBattery.marca_bateria))
      ? (selectedBattery.brand || selectedBattery.marca_bateria)
      : selectedVehicle.marca_bateria;
  summaryLines.push(`*Marca da bateria:* ${batteryBrand}`);
  summaryLines.push(`*Modelo da bateria:* ${selectedVehicle.bateria} (${selectedVehicle.tecnologia})`);
  summaryLines.push(`*Amperagem:* ${amp ? amp + ' Ah' : 'N/A'}`);
  // Inclui a motorização/versão no resumo do veículo
  summaryLines.push(`*Veículo:* ${selectedVehicle.marca} ${selectedVehicle.modelo} ${selectedVehicle.ano} ${selectedVehicle.versao}`);
  // Utiliza o preço da bateria selecionada, caso exista; caso contrário
  // utiliza o preço da bateria recomendada (veículo). Isso garante que o
  // valor apresentado no resumo corresponda à escolha do usuário.
  const summaryPrice = (selectedBattery && selectedBattery.price) ? selectedBattery.price : selectedVehicle.preco;
  summaryLines.push(`*Preço:* R$ ${summaryPrice.toFixed(2).replace('.', ',')}`);
  // Forma de pagamento e parcelas
  const paymentDesc = payment === 'credito' ? 'Cartão de crédito' : payment === 'debito' ? 'Cartão de débito' : payment === 'dinheiro' ? 'Dinheiro' : 'PIX';
  let parcelamentoLine = '';
  if (payment === 'credito') {
    parcelamentoLine = installments;
  }
  summaryLines.push(`*Parcelamento:* ${parcelamentoLine || 'À vista'}`);
  summaryLines.push(`*Forma de pagamento:* ${paymentDesc}`);
  if (payment === 'credito') {
    summaryLines.push(`*Bandeira:* ${cardFlag}`);
  }
  // Linha em branco antes de iniciar os dados do cliente
  summaryLines.push('');
  // Dados do cliente
  summaryLines.push(`*Dados do Cliente*`);
  summaryLines.push(`*Nome:* ${name}`);
  summaryLines.push(`*CPF/CNPJ:* ${documentID}`);
  summaryLines.push(`*Telefone:* ${phone}`);
  summaryLines.push(`*E-mail:* ${email}`);
  summaryLines.push(`*Endereço:* ${address}, Nº ${number}, Bairro ${neighborhood}${complement ? ', ' + complement : ''}`);
  summaryLines.push(`*Cidade:* ${selectedCity}`);
  // Localização (latitude/longitude) se capturada
  if (userLocation) {
    summaryLines.push(`*Localização:* ${userLocation.lat.toFixed(5)}, ${userLocation.lng.toFixed(5)}`);
  }
  // Monta mensagem final usando quebras de linha
  const msg = summaryLines.join('\n');
  // Não exibe o resumo no site; mantém o elemento oculto
  // orderSummary.textContent = msg;
  // orderSummary.classList.remove('hidden');
  orderSummary.textContent = '';
  orderSummary.classList.add('hidden');
  return msg;
}

// Eventos
document.addEventListener('DOMContentLoaded', async () => {
  await loadData();
  populateCityList();
  // Eventos dos botões de CTA
  // O botão "Peça agora" do cabeçalho deve reiniciar o fluxo e abrir a seleção
  // de cidade/veículo. Removemos o evento padrão e adicionamos um novo
  // manipulador que chama resetUI antes de abrir o modal de seleção.
  const cta = document.getElementById('ctaStart');
  if (cta) {
    cta.addEventListener('click', (e) => {
      e.preventDefault();
      resetUI();
      openSelectionModal();
    });
  }
  document.getElementById('heroOrder').addEventListener('click', openSelectionModal);
  document.getElementById('heroPrices').addEventListener('click', openSelectionModal);
  document.getElementById('stepsOrder').addEventListener('click', openSelectionModal);
  document.getElementById('closeSelection').addEventListener('click', closeSelectionModal);
  useLocationBtn.addEventListener('click', useLocation);
  selectVehicleBtn.addEventListener('click', selectVehicle);

  // Clique na logomarca reinicia completamente a página. Segundo as
  // especificações, a logomarca deve resetar todo o fluxo (inclusive
  // recarregando a página). Caso o elemento exista, adiciona o evento.
  const logoEl = document.querySelector('.logo img');
  if (logoEl) {
    logoEl.style.cursor = 'pointer';
    logoEl.addEventListener('click', () => {
      location.reload();
    });
  }
  // Navegação entre passos
  document.getElementById('toStep2').addEventListener('click', () => {
    // Quando avançar para o passo 2, ajusta o título de acordo com o tipo de entrega selecionado
    const deliveryRadio = document.querySelector('input[name="deliveryTime"]:checked');
    const step2HeadingDynamic = document.querySelector('div.form-step[data-step="2"] h3');
    if (deliveryRadio && deliveryRadio.value === 'agendar') {
      if (step2HeadingDynamic) step2HeadingDynamic.textContent = 'Agendar entrega';
    } else {
      if (step2HeadingDynamic) step2HeadingDynamic.innerHTML = 'Receba em até 45\u00a0minutos.';
    }
    setActiveStep(2);
    // Rola até o início do passo 2 (endereço de entrega) para dispensar a
    // necessidade de rolagem manual. A rolagem suave melhora a
    // experiência do usuário.
    const step2El = document.querySelector('div.form-step[data-step="2"]');
    if (step2El) step2El.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('toStep3').addEventListener('click', () => {
    setActiveStep(3);
    // Rola até o início do passo 3 (pagamento) após avançar.
    const step3El = document.querySelector('div.form-step[data-step="3"]');
    if (step3El) step3El.scrollIntoView({ behavior: 'smooth' });
  });
  // Mudar exibição de parcelas conforme forma de pagamento
  const paymentInputs = document.querySelectorAll('input[name="payment"]');
  paymentInputs.forEach((inp) => {
    inp.addEventListener('change', () => {
      const cardFields = document.getElementById('cardFlag').parentElement;
      const instFields = document.getElementById('installments').parentElement;
      if (inp.value === 'credito' && inp.checked) {
        cardFields.style.display = 'block';
        instFields.style.display = 'block';
      } else {
        cardFields.style.display = 'none';
        instFields.style.display = 'none';
      }
    });
  });
  // Ajusta a visibilidade inicial dos campos de cartão e parcelas com base na opção
  // de pagamento selecionada. Se não for cartão de crédito, esconda os selects.
  (function initializePaymentFields() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked');
    const cardFields = document.getElementById('cardFlag').parentElement;
    const instFields = document.getElementById('installments').parentElement;
    if (selectedPayment && selectedPayment.value === 'credito') {
      cardFields.style.display = 'block';
      instFields.style.display = 'block';
    } else {
      cardFields.style.display = 'none';
      instFields.style.display = 'none';
    }
  })();

  // Mostrar/ocultar campos de agendamento
  const deliveryRadios = document.querySelectorAll('input[name="deliveryTime"]');
  const scheduleFields = document.getElementById('scheduleFields');
  const step2Heading = document.querySelector('div.form-step[data-step="2"] h3');
  deliveryRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (radio.value === 'agendar' && radio.checked) {
        // Exibe campos de agendamento e define como obrigatórios
        scheduleFields.classList.remove('hidden');
        document.getElementById('scheduleDate').setAttribute('required', '');
        document.getElementById('scheduleTime').setAttribute('required', '');
        // Atualiza o título do passo 2 para refletir agendamento
        if (step2Heading) {
          step2Heading.textContent = 'Agendar entrega';
        }
      } else if (radio.value === '45min' && radio.checked) {
        // Oculta campos de agendamento e remove obrigatoriedade
        scheduleFields.classList.add('hidden');
        document.getElementById('scheduleDate').removeAttribute('required');
        document.getElementById('scheduleTime').removeAttribute('required');
        if (step2Heading) {
          step2Heading.innerHTML = 'Receba em até 45\u00a0minutos.';
        }
      }
    });
  });
  // Form submission
  orderForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Gera a mensagem de pedido
    const message = generateSummary();
    // Copia o texto para a área de transferência para que o cliente possa
    // compartilhar ou salvar o resumo
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(message);
      } catch (err) {
        console.warn('Não foi possível copiar para a área de transferência', err);
      }
    }
    // Persiste o pedido no localStorage para uso posterior (painel e acompanhamento)
    try {
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      // Coleta dados do formulário
      const deliveryTime = document.querySelector('input[name="deliveryTime"]:checked').value;
      const nameVal = document.getElementById('name').value.trim();
      const phoneVal = document.getElementById('phone').value.trim();
      const emailVal = document.getElementById('email').value.trim();
      const addressVal = document.getElementById('address').value.trim();
      const numberVal = document.getElementById('number').value.trim();
      const neighborhoodVal = document.getElementById('neighborhood').value.trim();
      const complementVal = document.getElementById('complement').value.trim();
      const paymentVal = document.querySelector('input[name="payment"]:checked').value;
      const cardFlagVal = document.getElementById('cardFlag').value;
      const installmentsVal = document.getElementById('installments').value;
      const documentVal = document.getElementById('document').value.trim();
      // Calcula amperagem novamente
      let ampValue = '';
      const mVal = selectedVehicle.bateria.match(/(\d+)/);
      if (mVal) ampValue = mVal[1];
      // Dados de agendamento
      let sched = null;
      if (deliveryTime !== '45min') {
        const date = document.getElementById('scheduleDate').value;
        const time = document.getElementById('scheduleTime').value;
        const locOpt = document.querySelector('input[name="scheduleLocation"]:checked').value;
        let locText = locOpt === 'same' ? 'Mesma do endereço informado' : 'A ser definida pelo cliente';
        // Formata data e hora no padrão dd/mm/aaaa e hh:mm
        let dateStr = date;
        let timeStr = time;
        if (date) {
          const d = new Date(date);
          const day = String(d.getDate()).padStart(2, '0');
          const month = String(d.getMonth() + 1).padStart(2, '0');
          const year = d.getFullYear();
          dateStr = `${day}/${month}/${year}`;
        }
        if (time) {
          timeStr = time;
        }
        sched = {
          date: dateStr,
          time: timeStr,
          location: locText,
        };
      }
      // Cria novo objeto de pedido
      const nowISO = new Date().toISOString();
      // Calcula previsão de entrega (início e fim) baseado na escolha de entrega
      let predictedStart = null;
      let predictedEnd = null;
      if (deliveryTime === '45min') {
        const nowDate = new Date();
        const startDate = new Date(nowDate.getTime() + 45 * 60 * 1000);
        const endDate = new Date(nowDate.getTime() + 60 * 60 * 1000);
        predictedStart = startDate.toISOString();
        predictedEnd = endDate.toISOString();
      } else if (sched) {
        const [day, month, year] = sched.date.split('/');
        const [hour, minute] = sched.time.split(':');
        const scheduledDate = new Date(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute));
        predictedStart = scheduledDate.toISOString();
        predictedEnd = scheduledDate.toISOString();
      }
      const orderObj = {
        id: Date.now(),
        created_at: nowISO,
        city: selectedCity,
        vehicle: {
          marca: selectedVehicle.marca,
          modelo: selectedVehicle.modelo,
          ano: selectedVehicle.ano,
          versao: selectedVehicle.versao,
        },
        battery: {
          // Armazena o código/modelo da bateria
          code: selectedVehicle.bateria,
          // Armazena a marca da bateria a partir do dataset (ex.: Moura, Heliar, Econômica)
          brand:
            selectedVehicle.marca_bateria ||
            (selectedBattery && (selectedBattery.brand || selectedBattery.marca_bateria)) ||
            '',
          // Tecnologia da bateria (SLI/AGM/EFB etc.)
          technology: selectedVehicle.tecnologia,
          // Preço da bateria selecionada ou da bateria recomendada
          price: selectedBattery && selectedBattery.price ? selectedBattery.price : selectedVehicle.preco,
          // Amperagem retornada do seletor (Ah)
          amperagem: ampValue,
          // Cold Cranking Amps (CCA) se disponível
          cca: selectedVehicle.cca,
        },
        customer: {
          name: nameVal,
          phone: phoneVal,
          email: emailVal,
        },
        address: {
          street: addressVal,
          number: numberVal,
          neighborhood: neighborhoodVal,
          complement: complementVal,
        },
        delivery: {
          type: deliveryTime,
          schedule: sched,
        },
        payment: {
          type: paymentVal,
          cardFlag: paymentVal === 'credito' ? cardFlagVal : null,
          installments: paymentVal === 'credito' ? installmentsVal : null,
          document: documentVal,
        },
        status: 'Pendente',
        predicted_start: predictedStart,
        predicted_end: predictedEnd,
        summary: message,
      };
      orders.push(orderObj);
      localStorage.setItem('orders', JSON.stringify(orders));
      // Envia a mensagem via WhatsApp em background utilizando iframe invisível
      try {
        const waNumber = '5511970901461';
        const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = waUrl;
        document.body.appendChild(iframe);
      } catch (ex) {
        console.warn('Não foi possível enviar mensagem via WhatsApp', ex);
      }
      // Redireciona para a página de acompanhamento com o id do pedido como parâmetro
      window.location.href = `tracking.html?id=${orderObj.id}`;
    } catch (err) {
      console.warn('Erro ao armazenar pedido', err);
      // Mesmo em caso de erro, redireciona para acompanhamento
      window.location.href = 'tracking.html';
    }
  });

  // Inicializa a funcionalidade de FAQ (accordion)
  const faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (item) {
        item.classList.toggle('open');
      }
    });
  });

  // === Radio como botão (entrega e pagamento) ===
  // Aplica classe ativa ao label do input selecionado para estilizar como botão
  function initRadioButtons(name) {
    const radios = document.querySelectorAll(`input[name="${name}"]`);
    if (!radios) return;
    const updateActive = () => {
      radios.forEach((r) => {
        const lbl = r.parentElement;
        if (lbl && lbl.tagName === 'LABEL') {
          if (r.checked) lbl.classList.add('active');
          else lbl.classList.remove('active');
        }
      });
    };
    radios.forEach((radio) => {
      radio.addEventListener('change', updateActive);
    });
    // Inicializa classes
    updateActive();
  }
  initRadioButtons('deliveryTime');
  initRadioButtons('payment');
});