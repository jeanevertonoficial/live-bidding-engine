// Dictionary translations
const i18n = {
  en: {
    title: "LIVE BIDDING ENGINE",
    subtitle: "Real-Time Auction Dashboard",
    connStatus: "Connecting WebSockets...",
    connAs: "Connected as",
    disconnected: "Disconnected from Server",
    productTitle: "Retro-Neon Cyber Jacket",
    productDesc: "One-of-a-kind wearable NFT collectible featuring responsive neon mesh lining, embedded LED panels, and atomic design system compatibility. Strict concurrency checks apply.",
    currentBidLabel: "Current Highest Bid",
    noBids: "No bids placed yet",
    highestBidder: "Highest Bidder:",
    you: "(You)",
    auto: "Auto",
    quickBidsLabel: "Quick Bids",
    customBidLabel: "Or Place Custom Bid",
    customBidPlaceholder: "Enter bid amount",
    placeBidBtn: "PLACE BID",
    autoBidTitle: "Auto-Bid Settings",
    autoBidLimitLabel: "Auto-Bid Max Limit ($)",
    autoBidLimitPlaceholder: "Max bid limit",
    setAutoBidBtn: "SET AUTO-BID LIMIT",
    sysBotTitle: "System Bot Competition",
    sysBotToggleLabel: "Enable System Bot",
    sysBotPreferenceLabel: "Winner Target",
    prefNone: "No Preference (Fair Fight)",
    prefUser: "User Wins",
    prefSystem: "System Bot Wins",
    adminTitle: "Auction Manager Controls",
    durationLabel: "Duration (Seconds)",
    startBtn: "START AUCTION",
    resetBtn: "RESET AUCTION",
    bidsFeedTitle: "Bid History",
    sysFeedTitle: "System Event Log",
    configModalTitle: "Settings & Configurations",
    saveBtn: "Save & Close",
    updatesCount: "updates",
    statusWaiting: "Waiting for Start",
    statusOpen: "Auction Open",
    statusGoingOnce: "Going Once! (Dou-lhe uma!)",
    statusGoingTwice: "Going Twice! (Dou-lhe duas!)",
    statusClosed: "Auction Closed (Vendido!)",
    timeRemaining: "Time Remaining",
    minBid: "Min",
    perfTitle: "System Performance",
    cpuUsageLabel: "CPU Usage",
    memUsageLabel: "Memory RSS",
    wsClientsLabel: "WS Active Sessions",
    redisStatusLabel: "Redis Status",
    stressTitle: "High-Concurrency Load Test",
    stressDesc: "Simulate hundreds of parallel bids to test the atomic integrity of the Redis Lua script under concurrent race conditions.",
    stressBidsLabel: "Bids Count",
    stressUsersLabel: "V-Users",
    stressStrategyLabel: "Bidding Strategy",
    stressDelayLabel: "Stagger Delay (ms)",
    strategyRace: "Race (Pure Concurrency)",
    strategyDispute: "Dispute (Realistic Bidding War)",
    stressMultiLotLabel: "Simulate All Lots (Multi-Lot Mode)",
    selectLotLabel: "LOT / ITEM:",
    runStressBtn: "RUN LOAD TEST",
    stressResultsHeader: "LOAD TEST RESULTS:",
    stressTotal: "Total Bids",
    stressSuccess: "Bids Succeeded",
    stressBlocked: "Races Blocked",
    stressThroughput: "Throughput",
    stressLatency: "Avg Latency",
    stressDuration: "Duration",
    previewPanelTitle: "ALL LOTS PREVIEW (REAL-TIME)",
    previewPanelSubtitle: "All active competing items",
    btnFocusLot: "FOCUS LOT"
  },
  pt: {
    title: "MOTOR DE LANCES REAL-TIME",
    subtitle: "Painel de Leilão em Tempo Real",
    connStatus: "Conectando WebSockets...",
    connAs: "Conectado como",
    disconnected: "Desconectado do Servidor",
    productTitle: "Jaqueta Cyber Retro-Neon",
    productDesc: "Item colecionável NFT exclusivo com forro de malha neon responsivo, painéis de LED integrados e compatibilidade atômica. Controles rígidos de concorrência aplicados.",
    currentBidLabel: "Lance Atual Mais Alto",
    noBids: "Nenhum lance feito ainda",
    highestBidder: "Arrematante Atual:",
    you: "(Você)",
    auto: "Auto",
    quickBidsLabel: "Lances Rápidos",
    customBidLabel: "Ou Faça um Lance Personalizado",
    customBidPlaceholder: "Valor do lance",
    placeBidBtn: "DAR LANCE",
    autoBidTitle: "Configurações de Lance Automático",
    autoBidLimitLabel: "Limite Máximo do Lance Automático ($)",
    autoBidLimitPlaceholder: "Limite máximo",
    setAutoBidBtn: "DEFINIR LIMITE",
    sysBotTitle: "Disputa do Bot do Sistema",
    sysBotToggleLabel: "Ativar Bot do Sistema",
    sysBotPreferenceLabel: "Quem deve vencer?",
    prefNone: "Sem Preferência (Disputa Justa)",
    prefUser: "Usuário Ganha",
    prefSystem: "Bot do Sistema Ganha",
    adminTitle: "Controles do Painel Administrativo",
    durationLabel: "Duração (Segundos)",
    startBtn: "INICIAR LEILÃO",
    resetBtn: "REINICIAR LEILÃO",
    bidsFeedTitle: "Histórico de Lances",
    sysFeedTitle: "Logs de Eventos",
    configModalTitle: "Configurações e Controles",
    saveBtn: "Salvar e Fechar",
    updatesCount: "atualizações",
    statusWaiting: "Aguardando Início",
    statusOpen: "Leilão Aberto",
    statusGoingOnce: "Dou-lhe uma!",
    statusGoingTwice: "Dou-lhe duas!",
    statusClosed: "Leilão Encerrado (Vendido!)",
    timeRemaining: "Tempo Restante",
    minBid: "Mín",
    perfTitle: "Desempenho do Sistema",
    cpuUsageLabel: "Uso de CPU",
    memUsageLabel: "Memória RSS",
    wsClientsLabel: "Sessões Ativas WS",
    redisStatusLabel: "Status do Redis",
    stressTitle: "Teste de Carga e Concorrência",
    stressDesc: "Simule centenas de lances paralelos para testar a integridade atômica do script Lua do Redis contra condições de corrida.",
    stressBidsLabel: "Total de Lances",
    stressUsersLabel: "Usuários Virtuais",
    stressStrategyLabel: "Estratégia de Teste",
    stressDelayLabel: "Intervalo/Atraso (ms)",
    strategyRace: "Corrida (Concorrência Pura)",
    strategyDispute: "Disputa (Disputa Realista)",
    stressMultiLotLabel: "Simular Todos os Lotes (Multi-Lotes)",
    selectLotLabel: "LOTE / ITEM:",
    runStressBtn: "TESTAR CARGA",
    stressResultsHeader: "RESULTADO DO TESTE:",
    stressTotal: "Total Lances",
    stressSuccess: "Lances Aceitos",
    stressBlocked: "Races Bloqueados",
    stressThroughput: "Vazão",
    stressLatency: "Latência Média",
    stressDuration: "Duração",
    previewPanelTitle: "PAINEL GERAL DE LOTES (TEMPO REAL)",
    previewPanelSubtitle: "Todos os lotes ativos concorrentes",
    btnFocusLot: "FOCAR LOTE"
  }
};

let currentLang = 'pt'; // default Portuguese

// Generate random User ID
const userId = 'user_' + Math.random().toString(36).substring(2, 8);
let itemId = 'item1';
let currentBidValue = 0;
let auctionStatus = 'WAITING';

const itemsMetadata = {
  item1: {
    namePt: "Jaqueta Cyber Retro-Neon",
    nameEn: "Cyber Retro-Neon Jacket",
    descPt: "Item colecionável NFT exclusivo com forro de malha neon responsivo, painéis de LED integrados e compatibilidade atômica.",
    descEn: "Exclusive collectible NFT item with responsive neon mesh lining, integrated LED panels, and atomic compatibility."
  },
  item2: {
    namePt: "Tênis Neon Runner",
    nameEn: "Neon Runner Sneakers",
    descPt: "Tênis esportivo inteligente com amortecimento eletromagnético, fitas emissoras de luz integradas e ajuste automático de tamanho.",
    descEn: "Smart athletic sneakers with electromagnetic cushioning, integrated light-emitting strips, and self-lacing fit."
  },
  item3: {
    namePt: "Óculos Cyber HUD",
    nameEn: "Cyber HUD Visor",
    descPt: "Óculos de realidade aumentada com visor holográfico micro-LED, mapeamento térmico em tempo real e interface neural direta.",
    descEn: "Augmented reality visor with micro-LED holographic display, real-time thermal mapping, and direct neural interface."
  },
  item4: {
    namePt: "Implante Neural v2",
    nameEn: "Neural Chipset v2",
    descPt: "Processador cognitivo de segunda geração com barramento de dados quânticos de 1.800 lances/s e dissipação térmica aprimorada.",
    descEn: "Second-generation cognitive processor with 1,800 bids/s quantum data bus and enhanced thermal dissipation."
  },
  item5: {
    namePt: "Moto Cyber Rider",
    nameEn: "Cyber Rider Moto",
    descPt: "Supermoto elétrica com chassi de fibra de carbono reforçada, propulsor de fusão de estado sólido e estabilização giroscópica.",
    descEn: "Electric superbike with reinforced carbon fiber chassis, solid-state fusion engine, and gyroscopic stabilization."
  }
};

// Logs counts
let bidsCount = 0;
let sysCount = 0;

// Elements
const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const bidDisplay = document.getElementById('bidDisplay');
const bidAmount = document.getElementById('bidAmount');
const bidderInfo = document.getElementById('bidderInfo');
const customBidInput = document.getElementById('customBid');
const btnSubmit = document.getElementById('btnSubmit');
const btnQuick10 = document.getElementById('btnQuick10');
const btnQuick50 = document.getElementById('btnQuick50');
const bidsLog = document.getElementById('bidsLog');
const sysLog = document.getElementById('sysLog');
const bidsCountEl = document.getElementById('bidsCount');
const sysCountEl = document.getElementById('sysCount');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Timer Elements
const timerStatus = document.getElementById('timerStatus');
const timerClock = document.getElementById('timerClock');
const timerBar = document.getElementById('timerBar');

// Modal & Trigger Elements
const settingsModal = document.getElementById('settingsModal');
const btnOpenSettings = document.getElementById('btnOpenSettings');
const btnCloseSettings = document.getElementById('btnCloseSettings');
const btnSaveModal = document.getElementById('btnSaveModal');

const previewsModal = document.getElementById('previewsModal');
const btnOpenPreviews = document.getElementById('btnOpenPreviews');
const btnClosePreviews = document.getElementById('btnClosePreviews');
const btnSavePreviews = document.getElementById('btnSavePreviews');

// Config Elements inside Modal
const autoBidLimit = document.getElementById('autoBidLimit');
const btnSetAutoBid = document.getElementById('btnSetAutoBid');
const chkSysBot = document.getElementById('chkSysBot');
const selWinnerPref = document.getElementById('selWinnerPref');

// Admin Elements
const adminDuration = document.getElementById('adminDuration');
const btnAdminStart = document.getElementById('btnAdminStart');
const btnAdminReset = document.getElementById('btnAdminReset');

// Lang buttons
const btnLangPt = document.getElementById('btnLangPt');
const btnLangEn = document.getElementById('btnLangEn');

// Initialize languages
btnLangPt.addEventListener('click', () => setLanguage('pt'));
btnLangEn.addEventListener('click', () => setLanguage('en'));

// Modal event handlers
btnOpenSettings.addEventListener('click', () => {
  settingsModal.style.display = 'flex';
});

const closeModal = () => {
  settingsModal.style.display = 'none';
  saveSystemConfig(); // save config automatically on closing
};

btnCloseSettings.addEventListener('click', closeModal);
btnSaveModal.addEventListener('click', closeModal);

// Close modal on background click
settingsModal.addEventListener('click', (e) => {
  if (e.target === settingsModal) {
    closeModal();
  }
});

btnOpenPreviews.addEventListener('click', () => {
  previewsModal.style.display = 'flex';
});

const closePreviewsModal = () => {
  previewsModal.style.display = 'none';
};

btnClosePreviews.addEventListener('click', closePreviewsModal);
btnSavePreviews.addEventListener('click', closePreviewsModal);

previewsModal.addEventListener('click', (e) => {
  if (e.target === previewsModal) {
    closePreviewsModal();
  }
});

// Auto-update config on changing bot settings immediately
chkSysBot.addEventListener('change', saveSystemConfig);
selWinnerPref.addEventListener('change', saveSystemConfig);

function setLanguage(lang) {
  currentLang = lang;

  if (lang === 'pt') {
    btnLangPt.classList.add('active');
    btnLangEn.classList.remove('active');
  } else {
    btnLangEn.classList.add('active');
    btnLangPt.classList.remove('active');
  }

  // Update static translations
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang][key]) {
      el.innerHTML = i18n[lang][key];
    }
  });

  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (i18n[lang][key]) {
      el.placeholder = i18n[lang][key];
    }
  });

  // Update specific messages
  updateNetworkStatusText();
  // Update dynamic item info
  const productTitleEl = document.getElementById('productTitle');
  const productDescEl = document.getElementById('productDesc');
  if (productTitleEl && productDescEl && itemsMetadata[itemId]) {
    productTitleEl.textContent = lang === 'pt' ? itemsMetadata[itemId].namePt : itemsMetadata[itemId].nameEn;
    productDescEl.textContent = lang === 'pt' ? itemsMetadata[itemId].descPt : itemsMetadata[itemId].descEn;
  }

  // Update preview card titles and bidder labels
  if (typeof itemsList !== 'undefined') {
    itemsList.forEach(itId => {
      const titleEl = document.getElementById(`previewTitle-${itId}`);
      if (titleEl && itemsMetadata[itId]) {
        titleEl.textContent = lang === 'pt' ? itemsMetadata[itId].namePt : itemsMetadata[itId].nameEn;
      }
      const bidderEl = document.getElementById(`previewBidder-${itId}`);
      if (bidderEl && (!bidderEl.classList.contains('user-tag') || bidderEl.textContent.includes('No bids') || bidderEl.textContent.includes('Sem lances'))) {
        bidderEl.textContent = lang === 'pt' ? 'Sem lances' : 'No bids';
      }
    });
  }

  updateAuctionStatusLabel();
  updateBidsDetails();
}

function updateNetworkStatusText() {
  if (socket.connected) {
    statusText.textContent = `${i18n[currentLang].connAs} ${userId}`;
  } else {
    statusText.textContent = i18n[currentLang].disconnected;
  }
}

function updateAuctionStatusLabel() {
  switch (auctionStatus) {
    case 'WAITING':
      timerStatus.textContent = i18n[currentLang].statusWaiting;
      timerStatus.style.color = 'var(--text-gray)';
      break;
    case 'OPEN':
      timerStatus.textContent = i18n[currentLang].statusOpen;
      timerStatus.style.color = 'var(--accent-green)';
      break;
    case 'GOING_ONCE':
      timerStatus.textContent = i18n[currentLang].statusGoingOnce;
      timerStatus.style.color = 'var(--accent-yellow)';
      break;
    case 'GOING_TWICE':
      timerStatus.textContent = i18n[currentLang].statusGoingTwice;
      timerStatus.style.color = 'var(--accent-red)';
      break;
    case 'CLOSED':
      timerStatus.textContent = i18n[currentLang].statusClosed;
      timerStatus.style.color = 'var(--text-gray)';
      break;
  }
}

function updateBidsDetails() {
  if (currentBidValue === 0) {
    bidderInfo.textContent = i18n[currentLang].noBids;
  } else {
    const bidderStr = bidderInfo.getAttribute('data-bidder');
    if (bidderStr) {
      const isMine = bidderStr === userId;
      bidderInfo.innerHTML = `${i18n[currentLang].highestBidder} <span class="user-tag">${bidderStr} ${isMine ? i18n[currentLang].you : ''}</span>`;
    }
  }
  customBidInput.placeholder = `${i18n[currentLang].minBid}: $${currentBidValue + 1}`;
}

// Connect to WebSockets
const socket = io(window.location.origin, {
  query: { itemId }
});

socket.on('connect', () => {
  statusDot.classList.add('connected');
  updateNetworkStatusText();
  addSystemLogItem(
    'System',
    {
      en: `WebSocket connection established. Logged in as ${userId}.`,
      pt: `Conexão WebSocket estabelecida. Logado como ${userId}.`
    },
    'sys-info'
  );
});

socket.on('disconnect', () => {
  statusDot.classList.remove('connected');
  updateNetworkStatusText();
  addSystemLogItem(
    'System',
    {
      en: 'Disconnected from Server.',
      pt: 'Desconectado do Servidor.'
    },
    'fail-log'
  );
});

// Initial state sync
socket.on('current_state', (data) => {
  // Update preview card state regardless of whether it's active
  if (data.itemId && data.auction) {
    updatePreviewCardState(
      data.itemId,
      data.auction.status,
      data.auction.remainingSeconds,
      data.auction.durationSeconds,
      data.currentBid,
      data.currentUser
    );
  }

  if (data.itemId === itemId) {
    updateBidDisplay(data.currentBid, data.currentUser);

    // Sync auction countdown
    if (data.auction) {
      syncAuctionTimer(data.auction.status, data.auction.remainingSeconds, data.auction.durationSeconds);
    }

    // Sync config toggles
    if (data.config) {
      syncSystemConfigUI(data.config.systemBotEnabled, data.config.winnerPreference);
    }

    // Restore bids and event history visually
    bidsLog.innerHTML = '';
    sysLog.innerHTML = '';
    bidsCount = 0;
    sysCount = 0;
    bidsCountEl.textContent = bidsCount;
    sysCountEl.textContent = sysCount;

    if (data.bidsHistory) {
      const bids = [...data.bidsHistory].sort((a, b) => a.timestamp - b.timestamp);
      bids.forEach(b => {
        addBidHistoryItem(b.userId, b.amount, b.isAuto);
      });
    }

    if (data.eventHistory) {
      const events = [...data.eventHistory].sort((a, b) => a.timestamp - b.timestamp);
      events.forEach(ev => {
        let logType = 'sys-info';
        if (ev.type === 'GOING_ONCE' || ev.type === 'GOING_TWICE') {
          logType = 'sys-warn';
        } else if (ev.type === 'CLOSED') {
          logType = 'fail-log';
        } else if (ev.type === 'TIMER_EXTENDED' || ev.type === 'AUTO_BID_TRIGGERED') {
          logType = 'success-log';
        }
        addSystemLogItem(ev.type, ev.message, logType);
      });
    }

    addSystemLogItem(
      'Sync',
      {
        en: `Auction synchronized. State: ${data.auction?.status || 'WAITING'}. Current bid: $${data.currentBid}`,
        pt: `Sincronização realizada. Estado: ${data.auction?.status || 'WAITING'}. Lance atual: $${data.currentBid}`
      },
      'sys-info'
    );
  }
});

// New bid received
socket.on('new_bid', (data) => {
  // Update preview card price
  if (data.itemId) {
    updatePreviewCardPrice(data.itemId, data.bidAmount, data.userId);
  }

  if (data.itemId === itemId) {
    const isMine = data.userId === userId;
    updateBidDisplay(data.bidAmount, data.userId);

    // Add to Bids History Feed
    addBidHistoryItem(data.userId, data.bidAmount, data.isAuto || false);

    // Trigger visual toast
    const toastMsg = isMine
      ? (currentLang === 'pt' ? 'Seu lance foi aceito!' : 'Your bid was accepted!')
      : (currentLang === 'pt' ? `Novo lance mais alto de ${data.userId}!` : `New highest bid by ${data.userId}!`);
    showToast(toastMsg, isMine ? 'var(--accent-green)' : 'var(--accent-neon)');
  }
});

// System event logs
socket.on('system_event', (data) => {
  // Update preview card status if event changes status
  if (data.itemId) {
    if (data.type === 'GOING_ONCE' || data.type === 'GOING_TWICE' || data.type === 'CLOSED' || data.type === 'AUCTION_STARTED') {
      const previewStatus = data.type === 'AUCTION_STARTED' ? 'OPEN' : data.type;
      updatePreviewCardStatus(data.itemId, previewStatus);
    }
  }

  if (data.itemId === itemId) {
    let logType = 'sys-info';
    if (data.type === 'GOING_ONCE' || data.type === 'GOING_TWICE') {
      logType = 'sys-warn';
    } else if (data.type === 'CLOSED') {
      logType = 'fail-log'; // red accent
    } else if (data.type === 'TIMER_EXTENDED' || data.type === 'AUTO_BID_TRIGGERED') {
      logType = 'success-log';
    }

    addSystemLogItem(data.type, data.message, logType);
  }
});

// Timer tick update
socket.on('auction_tick', (data) => {
  // Update preview card timer
  if (data.itemId) {
    updatePreviewCardTimer(data.itemId, data.status, data.remainingSeconds);
  }

  if (data.itemId === itemId) {
    updateCountdownClock(data.status, data.remainingSeconds);
  }
});

// State change update
socket.on('auction_state_change', (data) => {
  // Update preview card state
  if (data.itemId) {
    updatePreviewCardStatus(data.itemId, data.status);
    updatePreviewCardTimer(data.itemId, data.status, data.remainingSeconds, data.durationSeconds);
  }

  if (data.itemId === itemId) {
    syncAuctionTimer(data.status, data.remainingSeconds, data.durationSeconds);
  }
});

// Config changed on server
socket.on('config_change', (data) => {
  if (data.itemId === itemId) {
    syncSystemConfigUI(data.systemBotEnabled, data.winnerPreference);
  }
});

// Reset received
socket.on('auction_reset', (data) => {
  if (data.itemId) {
    updatePreviewCardState(data.itemId, data.status, data.remainingSeconds, data.durationSeconds, 0, null);
  }

  if (data.itemId === itemId) {
    syncAuctionTimer(data.status, data.remainingSeconds, data.durationSeconds);
    updateBidDisplay(0, null);
    if (data.config) {
      syncSystemConfigUI(data.config.systemBotEnabled, data.config.winnerPreference);
    }

    // Clear logs visually
    bidsLog.innerHTML = '';
    sysLog.innerHTML = '';
    bidsCount = 0;
    sysCount = 0;
    bidsCountEl.textContent = bidsCount;
    sysCountEl.textContent = sysCount;
  }
});

// System performance telemetry
socket.on('system_stats', (data) => {
  const cpuVal = document.getElementById('cpuUsageVal');
  const cpuBar = document.getElementById('cpuUsageBar');
  const memVal = document.getElementById('memUsageVal');
  const memBar = document.getElementById('memUsageBar');
  const wsVal = document.getElementById('wsClientsVal');
  const redisBadge = document.getElementById('redisStatusBadge');

  if (cpuVal) cpuVal.textContent = data.cpu.toFixed(1);
  if (cpuBar) {
    const cpuPct = Math.min(data.cpu, 100);
    cpuBar.style.width = cpuPct + '%';
    if (cpuPct > 70) cpuBar.style.background = 'var(--accent-red)';
    else if (cpuPct > 40) cpuBar.style.background = 'var(--accent-yellow)';
    else cpuBar.style.background = 'var(--accent-neon)';
  }
  if (memVal) memVal.textContent = data.memory;
  if (memBar) {
    const memPct = Math.min((data.memory / 512) * 100, 100);
    memBar.style.width = memPct + '%';
    if (memPct > 70) memBar.style.background = 'var(--accent-red)';
    else if (memPct > 40) memBar.style.background = 'var(--accent-yellow)';
    else memBar.style.background = 'var(--text-muted)';
  }
  if (wsVal) {
    const sessions = data.clientsCount || 1;
    wsVal.textContent = sessions + (sessions === 1 ? ' session' : ' sessions');
  }
  if (redisBadge) {
    if (data.redisStatus === 'connected') {
      redisBadge.textContent = 'CONNECTED';
      redisBadge.style.color = 'var(--accent-green)';
      redisBadge.style.borderColor = 'var(--accent-green)';
    } else {
      redisBadge.textContent = 'DISCONNECTED';
      redisBadge.style.color = 'var(--accent-red)';
      redisBadge.style.borderColor = 'var(--accent-red)';
    }
  }
});

// Toggle delay group display based on strategy selection
const stressStrategy = document.getElementById('stressStrategy');
const delayGroup = document.getElementById('delayGroup');
if (stressStrategy && delayGroup) {
  stressStrategy.addEventListener('change', () => {
    if (stressStrategy.value === 'dispute') {
      delayGroup.style.display = 'flex';
    } else {
      delayGroup.style.display = 'none';
    }
  });
}

// Lot Selector event listener
const selectLot = document.getElementById('selectLot');
if (selectLot) {
  selectLot.addEventListener('change', () => {
    itemId = selectLot.value;

    // Clear logs
    bidsCount = 0;
    sysCount = 0;
    bidsCountEl.textContent = bidsCount;
    sysCountEl.textContent = sysCount;
    bidsLog.innerHTML = '';
    sysLog.innerHTML = '';

    // Emit join socket room
    socket.emit('join', itemId);

    // Update texts in active language
    setLanguage(currentLang);

    addSystemLogItem(
      'System',
      {
        en: `Switched to Lot: ${itemId}`,
        pt: `Mudou para o Lote: ${itemId}`
      },
      'sys-info'
    );
  });
}

// Load Test button handler
const btnRunStress = document.getElementById('btnRunStress');
if (btnRunStress) {
  btnRunStress.addEventListener('click', async () => {
    const bidsCount2 = parseInt(document.getElementById('stressBids').value) || 1000;
    const vUsers = parseInt(document.getElementById('stressUsers').value) || 20;
    const strategy = document.getElementById('stressStrategy')?.value || 'race';
    const delayMs = parseInt(document.getElementById('stressDelay')?.value) || 0;
    const multiLot = document.getElementById('stressMultiLot')?.checked || false;
    const resultBlock = document.getElementById('stressResultBlock');

    btnRunStress.disabled = true;
    btnRunStress.textContent = currentLang === 'pt' ? 'EXECUTANDO...' : 'RUNNING...';

    try {
      const res = await fetch('/api/auction/stress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemId,
          concurrency: bidsCount2,
          virtualUsers: vUsers,
          strategy,
          delayMs,
          multiLot
        })
      });
      const data = await res.json();

      if (data.success) {
        document.getElementById('resTotal').textContent = data.totalBids;
        document.getElementById('resSuccess').textContent = data.successCount;
        document.getElementById('resBlocked').textContent = data.blockedCount;
        document.getElementById('resThroughput').textContent = data.throughput;
        document.getElementById('resLatency').textContent = data.avgLatencyMs;
        document.getElementById('resDuration').textContent = (data.durationMs / 1000).toFixed(2);
        resultBlock.style.display = 'flex';

        addSystemLogItem('STRESS_TEST', {
          en: `Load test completed: ${data.totalBids} bids in ${(data.durationMs / 1000).toFixed(2)}s — ${data.successCount} accepted, ${data.blockedCount} blocked, ${data.throughput} bids/s.`,
          pt: `Teste de carga finalizado: ${data.totalBids} lances em ${(data.durationMs / 1000).toFixed(2)}s — ${data.successCount} aceitos, ${data.blockedCount} bloqueados, ${data.throughput} lances/s.`
        }, 'success-log');
      } else {
        showToast(data.ptMessage || data.message || 'Error', 'var(--accent-red)');
        addSystemLogItem('STRESS_TEST', {
          en: data.message || 'Stress test failed.',
          pt: data.ptMessage || 'Teste de carga falhou.'
        }, 'fail-log');
      }
    } catch (err) {
      showToast('Network error: ' + err.message, 'var(--accent-red)');
    } finally {
      btnRunStress.disabled = false;
      btnRunStress.textContent = currentLang === 'pt' ? 'TESTAR CARGA' : 'RUN LOAD TEST';
    }
  });
}

// Sync functions
function syncAuctionTimer(status, remaining, duration) {
  auctionStatus = status;
  updateAuctionStatusLabel();
  updateCountdownClock(status, remaining, duration);

  // Disable/enable bid controls based on status
  const disabled = (status === 'CLOSED' || status === 'WAITING');
  customBidInput.disabled = disabled;
  btnSubmit.disabled = disabled;
  btnQuick10.disabled = disabled;
  btnQuick50.disabled = disabled;
  autoBidLimit.disabled = disabled;
  btnSetAutoBid.disabled = disabled;
}

function updateCountdownClock(status, remaining, duration) {
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  timerClock.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  // Reset color classes
  timerClock.className = 'timer-clock';
  if (status === 'GOING_ONCE') {
    timerClock.classList.add('going-once');
  } else if (status === 'GOING_TWICE') {
    timerClock.classList.add('going-twice');
  } else if (status === 'CLOSED') {
    timerClock.classList.add('closed');
  }

  // Progress bar percentage
  if (duration && duration > 0) {
    const percent = (remaining / duration) * 100;
    timerBar.style.width = `${percent}%`;

    if (status === 'GOING_ONCE') {
      timerBar.style.backgroundColor = 'var(--accent-yellow)';
      timerBar.style.boxShadow = '0 0 10px var(--accent-yellow)';
    } else if (status === 'GOING_TWICE') {
      timerBar.style.backgroundColor = 'var(--accent-red)';
      timerBar.style.boxShadow = '0 0 15px var(--accent-red)';
    } else if (status === 'CLOSED') {
      timerBar.style.width = '0%';
    } else {
      timerBar.style.backgroundColor = 'var(--accent-neon)';
      timerBar.style.boxShadow = '0 0 10px var(--accent-neon)';
    }
  }
}

function syncSystemConfigUI(botEnabled, preference) {
  chkSysBot.checked = !!botEnabled;
  selWinnerPref.value = preference || 'none';
}

// Submit bid HTTP POST
async function submitBid(amount) {
  if (!amount || isNaN(amount) || amount <= 0) {
    showToast(currentLang === 'pt' ? 'Insira um valor válido.' : 'Please enter a valid bid amount.', 'var(--accent-red)');
    return;
  }

  if (amount <= currentBidValue) {
    showToast(
      currentLang === 'pt'
        ? `O lance deve ser maior do que o lance atual ($${currentBidValue})`
        : `Bid must be greater than current bid ($${currentBidValue})`,
      'var(--accent-red)'
    );
    return;
  }

  try {
    const response = await fetch('/api/bid', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId, userId, bidAmount: amount })
    });

    const result = await response.json();

    if (response.ok && result.success) {
      customBidInput.value = '';
    } else {
      const failMsg = currentLang === 'pt' ? (result.ptMessage || result.message) : result.message;
      showToast(failMsg || 'Bid rejected', 'var(--accent-red)');
    }
  } catch (err) {
    console.error('API Error:', err);
    showToast(currentLang === 'pt' ? 'Erro de rede ao dar lance.' : 'Network error placing bid.', 'var(--accent-red)');
  }
}

// Set Auto-Bid HTTP POST
async function submitAutoBid(amount) {
  if (!amount || isNaN(amount) || amount <= 0) {
    showToast(currentLang === 'pt' ? 'Insira um valor válido para limite.' : 'Please enter a valid limit.', 'var(--accent-red)');
    return;
  }

  const minRequired = currentBidValue + 10;
  if (amount < minRequired) {
    showToast(
      currentLang === 'pt'
        ? `Limite deve ser de no mínimo $${minRequired}.`
        : `Limit must be at least $${minRequired}.`,
      'var(--accent-red)'
    );
    return;
  }

  try {
    const response = await fetch('/api/auto-bid', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId, userId, maxAmount: amount })
    });

    const result = await response.json();

    if (response.ok && result.success) {
      showToast(
        currentLang === 'pt' ? 'Lance automático configurado!' : 'Auto-bid configured successfully!',
        'var(--accent-green)'
      );
      autoBidLimit.value = '';
    } else {
      const failMsg = currentLang === 'pt' ? (result.ptMessage || result.message) : result.message;
      showToast(failMsg || 'Failed', 'var(--accent-red)');
    }
  } catch (err) {
    console.error(err);
    showToast(currentLang === 'pt' ? 'Erro ao enviar limite automático.' : 'Error setting auto-bid.', 'var(--accent-red)');
  }
}

// Save System bot and winner configurations HTTP POST
async function saveSystemConfig() {
  try {
    const response = await fetch('/api/auction/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        itemId,
        systemBotEnabled: chkSysBot.checked,
        winnerPreference: selWinnerPref.value
      })
    });

    const result = await response.json();
    if (response.ok && result.success) {
      // Toast system changes saved
      showToast(
        currentLang === 'pt' ? 'Configurações de disputa atualizadas!' : 'Competition configs updated!',
        'var(--accent-neon)'
      );
    }
  } catch (err) {
    console.error('Error saving config:', err);
  }
}

// Admin Start HTTP POST
async function adminStart() {
  const duration = parseInt(adminDuration.value, 10) || 60;
  try {
    const response = await fetch('/api/auction/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId, durationSeconds: duration })
    });
    const result = await response.json();
    if (response.ok && result.success) {
      showToast(currentLang === 'pt' ? 'Leilão Iniciado!' : 'Auction Started!', 'var(--accent-green)');
    }
  } catch (err) {
    console.error(err);
  }
}

// Admin Reset HTTP POST
async function adminReset() {
  try {
    const response = await fetch('/api/auction/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId })
    });
    const result = await response.json();
    if (response.ok && result.success) {
      showToast(currentLang === 'pt' ? 'Leilão reiniciado!' : 'Auction reset!', 'var(--accent-red)');
    }
  } catch (err) {
    console.error(err);
  }
}

// Event Listeners for actions
btnSubmit.addEventListener('click', () => {
  const val = parseInt(customBidInput.value, 10);
  submitBid(val);
});

btnQuick10.addEventListener('click', () => {
  submitBid(currentBidValue + 10);
});

btnQuick50.addEventListener('click', () => {
  submitBid(currentBidValue + 50);
});

btnSetAutoBid.addEventListener('click', () => {
  const val = parseInt(autoBidLimit.value, 10);
  submitAutoBid(val);
});

btnAdminStart.addEventListener('click', adminStart);
btnAdminReset.addEventListener('click', adminReset);

// Dynamic Display Updates
function updateBidDisplay(amount, bidder) {
  currentBidValue = amount;

  // Trigger glows/animations
  bidAmount.classList.remove('pulse');
  bidDisplay.classList.remove('pulse');

  void bidAmount.offsetWidth;
  void bidDisplay.offsetWidth;

  bidAmount.classList.add('pulse');
  bidDisplay.classList.add('pulse');

  bidAmount.textContent = `$${amount}`;

  if (bidder) {
    bidderInfo.setAttribute('data-bidder', bidder);
  } else {
    bidderInfo.removeAttribute('data-bidder');
  }

  updateBidsDetails();
}

// Add logging to Bid History Feed
function addBidHistoryItem(bidder, amount, isAuto) {
  bidsCount++;
  bidsCountEl.textContent = bidsCount;

  const li = document.createElement('li');
  li.className = `log-item success-log`;

  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const tagStr = isAuto
    ? `<span class="user-tag" style="color:var(--accent-neon); border-color:var(--accent-neon)">${i18n[currentLang].auto}</span>`
    : '';

  li.innerHTML = `
    <div class="log-details">
      <strong>$${amount}</strong>
      <span>by <span class="user-tag">${bidder}</span> ${tagStr}</span>
    </div>
    <div class="log-time">${timeStr}</div>
  `;

  bidsLog.insertBefore(li, bidsLog.firstChild);
  while (bidsLog.children.length > 30) {
    bidsLog.removeChild(bidsLog.lastChild);
  }
}

// Add logging to System Event Logs
function addSystemLogItem(tag, messageObj, cssClass) {
  sysCount++;
  sysCountEl.textContent = sysCount;

  const li = document.createElement('li');
  li.className = `log-item ${cssClass || 'sys-info'}`;

  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  // Translate dynamically if an object with languages is passed
  const text = messageObj[currentLang] || messageObj.en || messageObj;

  li.innerHTML = `
    <div class="log-details">
      <strong style="color:inherit">${tag}</strong>
      <span>${text}</span>
    </div>
    <div class="log-time">${timeStr}</div>
  `;

  sysLog.insertBefore(li, sysLog.firstChild);
  while (sysLog.children.length > 35) {
    sysLog.removeChild(sysLog.lastChild);
  }
}

function showToast(message, color) {
  toastMessage.textContent = message;
  toast.style.borderColor = color || 'var(--accent-neon)';
  toast.style.boxShadow = `0 0 15px ${color || 'var(--accent-neon)'}`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Render the initial preview grid
const itemsList = ['item1', 'item2', 'item3', 'item4', 'item5'];

function renderPreviewGrid() {
  const container = document.getElementById('previewsGrid');
  if (!container) return;

  container.innerHTML = itemsList.map(itId => {
    const metadata = itemsMetadata[itId];
    const displayName = currentLang === 'pt' ? metadata.namePt : metadata.nameEn;

    return `
      <div id="previewCard-${itId}" class="preview-card" style="background:rgba(16, 18, 27, 0.7); border:1px solid rgba(255,255,255,0.05); border-radius:12px; padding:15px; display:flex; flex-direction:column; justify-content:space-between; position:relative; overflow:hidden; transition: all 0.3s ease;">
        <!-- Glow background overlay -->
        <div id="previewGlow-${itId}" style="position:absolute; top:-50%; left:-50%; width:200%; height:200%; background:radial-gradient(circle, rgba(0, 242, 254, 0.05) 0%, transparent 70%); pointer-events:none; transition: opacity 0.5s ease; opacity: 0;"></div>
        
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px; position:relative; z-index:1;">
          <span style="font-size:0.75rem; font-weight:800; color:var(--text-gray); letter-spacing:0.5px;">LOT ${itId.replace('item', '')}</span>
          <span id="previewStatus-${itId}" style="font-size:0.65rem; font-weight:800; padding:3px 8px; border-radius:20px; background:rgba(255,255,255,0.05); color:var(--text-gray); text-transform:uppercase;">WAITING</span>
        </div>
        
        <h4 id="previewTitle-${itId}" style="font-size:0.95rem; font-weight:700; color:var(--text-main); margin-bottom:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; position:relative; z-index:1;">${displayName}</h4>
        
        <div style="background:rgba(0,0,0,0.25); border-radius:8px; padding:8px 12px; margin-bottom:12px; position:relative; z-index:1;">
          <div style="display:flex; justify-content:space-between; font-size:0.7rem; color:var(--text-gray); font-weight:600; margin-bottom:4px;">
            <span data-i18n="currentBidLabel">Current Bid</span>
            <span id="previewBidder-${itId}">No bids</span>
          </div>
          <div id="previewAmount-${itId}" style="font-size:1.15rem; font-weight:800; color:var(--text-main);">$0</div>
        </div>
        
        <div style="position:relative; z-index:1; margin-bottom:10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; font-weight:700;">
            <span id="previewClock-${itId}" style="color:var(--text-gray);">00:00</span>
            <span id="previewTimerLabel-${itId}" style="color:var(--text-gray); font-size:0.65rem; text-transform:uppercase;">Aguardando</span>
          </div>
          <div style="background:rgba(255,255,255,0.05); height:4px; border-radius:2px; overflow:hidden; margin-top:6px;">
            <div id="previewBar-${itId}" style="width:0%; height:100%; background:var(--text-gray); transition:width 1s linear;"></div>
          </div>
        </div>
        
        <button onclick="focusLot('${itId}')" class="btn btn-quick" style="width:100%; padding:8px 0; font-size:0.75rem; font-weight:700; letter-spacing:0.5px; border-radius:8px; position:relative; z-index:1;" data-i18n="btnFocusLot">FOCAR LOTE</button>
      </div>
    `;
  }).join('');

  // Update dynamic elements translated keys in injected HTML
  container.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[currentLang][key]) {
      el.innerHTML = i18n[currentLang][key];
    }
  });
}

function updatePreviewCardState(itId, status, remaining, duration, currentBid, currentUser) {
  updatePreviewCardPrice(itId, currentBid, currentUser);
  updatePreviewCardStatus(itId, status);
  updatePreviewCardTimer(itId, status, remaining, duration);
}

function updatePreviewCardPrice(itId, amount, user) {
  const amtEl = document.getElementById(`previewAmount-${itId}`);
  const bidderEl = document.getElementById(`previewBidder-${itId}`);
  if (amtEl) amtEl.textContent = `$${amount}`;
  if (bidderEl) {
    if (user) {
      bidderEl.textContent = user;
      bidderEl.className = 'user-tag';
    } else {
      bidderEl.textContent = currentLang === 'pt' ? 'Sem lances' : 'No bids';
      bidderEl.className = '';
    }
  }

  // Cyber Flash effect!
  const glow = document.getElementById(`previewGlow-${itId}`);
  const card = document.getElementById(`previewCard-${itId}`);
  if (glow && card) {
    glow.style.opacity = '1';
    card.style.borderColor = 'var(--accent-neon)';
    card.style.boxShadow = '0 0 15px rgba(0, 242, 254, 0.25)';
    setTimeout(() => {
      glow.style.opacity = '0';
      card.style.borderColor = 'rgba(255,255,255,0.05)';
      card.style.boxShadow = 'none';
    }, 800);
  }
}

function updatePreviewCardStatus(itId, status) {
  const statusEl = document.getElementById(`previewStatus-${itId}`);
  if (statusEl) {
    const i18nKey = `status${status.charAt(0) + status.slice(1).toLowerCase().replace('_', '')}`;
    statusEl.textContent = i18n[currentLang][i18nKey] || status;

    // Color coding
    if (status === 'OPEN') {
      statusEl.style.background = 'rgba(0, 230, 118, 0.15)';
      statusEl.style.color = 'var(--accent-green)';
    } else if (status === 'GOING_ONCE') {
      statusEl.style.background = 'rgba(255, 235, 59, 0.15)';
      statusEl.style.color = 'var(--accent-yellow)';
    } else if (status === 'GOING_TWICE') {
      statusEl.style.background = 'rgba(255, 23, 68, 0.15)';
      statusEl.style.color = 'var(--accent-red)';
    } else if (status === 'CLOSED') {
      statusEl.style.background = 'rgba(255,255,255,0.05)';
      statusEl.style.color = 'var(--text-gray)';
    } else {
      statusEl.style.background = 'rgba(255,255,255,0.05)';
      statusEl.style.color = 'var(--text-gray)';
    }
  }
}

function updatePreviewCardTimer(itId, status, remaining, duration) {
  const clockEl = document.getElementById(`previewClock-${itId}`);
  const labelEl = document.getElementById(`previewTimerLabel-${itId}`);
  const barEl = document.getElementById(`previewBar-${itId}`);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const clockStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  if (clockEl) clockEl.textContent = clockStr;

  if (labelEl) {
    if (status === 'CLOSED') {
      labelEl.textContent = currentLang === 'pt' ? 'Encerrado' : 'Closed';
      labelEl.style.color = 'var(--text-gray)';
    } else if (status === 'WAITING') {
      labelEl.textContent = currentLang === 'pt' ? 'Aguardando' : 'Waiting';
      labelEl.style.color = 'var(--text-gray)';
    } else {
      labelEl.textContent = currentLang === 'pt' ? 'Restante' : 'Remaining';
      labelEl.style.color = 'var(--accent-green)';
    }
  }

  if (barEl) {
    if (status === 'CLOSED' || status === 'WAITING') {
      barEl.style.width = '0%';
      barEl.style.background = 'var(--text-gray)';
    } else {
      const total = duration || 60;
      const pct = (remaining / total) * 100;
      barEl.style.width = `${pct}%`;

      if (status === 'GOING_TWICE') {
        barEl.style.background = 'var(--accent-red)';
      } else if (status === 'GOING_ONCE') {
        barEl.style.background = 'var(--accent-yellow)';
      } else {
        barEl.style.background = 'var(--accent-neon)';
      }
    }
  }
}

// Set up global focusLot function
window.focusLot = function(itId) {
  const selectLotEl = document.getElementById('selectLot');
  if (selectLotEl) {
    selectLotEl.value = itId;
    selectLotEl.dispatchEvent(new Event('change'));
  }
  closePreviewsModal();
};

renderPreviewGrid();

// Trigger initial language setting (PT-BR)
setLanguage('pt');
