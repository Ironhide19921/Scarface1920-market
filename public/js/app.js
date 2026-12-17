(() => {
  "use strict";

  const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I to avoid confusion
  const LANG_STORAGE_KEY = "scarface-lang";

  const STRINGS = {
    es: {
      pageTitle: "Mercado de Asociados — Scarface 1920",
      subtitle: "Mercado de Asociados",
      createRoom: "Crear sala nueva",
      or: "o",
      roomCodePlaceholder: "CÓDIGO DE SALA",
      join: "Unirse",
      invalidCode: "Ingresa un código válido (4 a 8 letras/números).",
      roomLabel: "Sala",
      backToHomeTitle: "Volver al inicio",
      copyLinkTitle: "Toca para copiar el enlace de la sala",
      connTitle: "Estado de conexión",
      viewersTitle: "Jugadores conectados",
      resetMarket: "Reiniciar mercado",
      cancel: "Cancelar",
      marketTitle: "Mercado",
      levelLow: "Nivel 1–3",
      levelHigh: "Nivel 4–5",
      discard: "Descarte",
      returnAll: "↩ Devolver todas",
      returnAllTitle: "Devuelve todas las cartas del Descarte a Todas las demás cartas",
      poolTitle: "Todas las demás cartas",
      searchPlaceholder: "Buscar por nombre…",
      empty: "Vacío",
      closeAria: "Cerrar",
      prevCardAria: "Carta anterior",
      nextCardAria: "Carta siguiente",
      viewDetailAria: "Ver detalle",
      selectToMove: "Seleccionar para mover",
      cancelSelection: "Cancelar selección",
      moveHere: "Mover aquí",
      confirm: "Confirmar",
      resetConfirmText: "¿Reiniciar el mercado? Las 6 cartas actuales pasarán al descarte.",
      chooseCardSet: "Elegí qué cartas usará esta sala:",
      cardSetCommon: "Cartas Comunes",
      cardSetNightDeck: "Cartas Night Deck",
      cardSetBoth: "Ambas",
      invalidMove: "Ese movimiento no es válido.",
      invalidMoveServer: "Movimiento no válido.",
      linkCopied: "Enlace de la sala copiado.",
      roomCodeToast: (code) => `Código de sala: ${code}`,
      selectedCard: (name) => `Seleccionado: ${name} — toca el destino (otra carta o un espacio).`,
      selectedEmpty: "Espacio seleccionado — toca una carta para colocarla ahí.",

      soloNewGame: "Nueva partida solitario",
      soloResumeGame: "Reanudar partida solitario",
      soloTitle: "Partida Solitario",
      soloDecksTitle: "Mazos del Enforcer",
      soloDeckA: "Mazo A",
      soloDeckB: "Mazo B",
      soloEnforcerDeck: "Mazo del Enforcer",
      soloAddToTop: "Agregar al mazo del Enforcer",
      soloReshuffleBack: "Mezclar descarte en el mazo",
      soloTurnSetup: "Turno del Enforcer",
      soloCardsLabel: "Cartas del plan",
      soloActionsLabel: "Acciones",
      soloConfirmTurn: "Confirmar turno",
      soloRevealTitle: "Turno actual",
      soloPrev: "◀ Atrás",
      soloNext: "Siguiente ▶",
      soloMark: "Gastar acción",
      soloUndo: "Deshacer",
      soloDiscardTurn: "Descartar turno",
      soloEmptyHint: "Elegí la cantidad de cartas y acciones, y confirmá el turno.",
      soloRestart: "Reiniciar",
      soloRestartConfirmText: "¿Reiniciar la partida solitario? Todos los mazos y el progreso volverán al comienzo.",
      soloFinish: "Finalizar",
      soloFinishConfirmText: "¿Finalizar la partida solitario? El progreso se borrará y la próxima vez empezarás una partida nueva.",
      soloActionsRemainingText: (n, total) => `Acciones restantes: ${n}/${total}`,
      soloDeckEmptyToast: "No quedan cartas en ese mazo.",
      soloNoActionsToast: "No quedan acciones disponibles.",
      soloNoCardsToast: "No quedan cartas para formar el turno del Enforcer.",

      donateBtn: "❤ Donar",
      donateIntro: "Si te gusta Scarface Market, podés invitarnos un café ☕",
      donateAmountLabelMp: "Monto (ARS)",
      donateAmountLabelPaypal: "Monto (USD)",
      donateMp: "Donar con Mercado Pago",
      donatePaypal: "Donar con PayPal",
      donateContinue: "Continuar",
      back: "Atrás",
      donateInvalidAmount: "Ingresá un monto válido.",
      donateError: "No se pudo iniciar el pago. Probá de nuevo en un momento.",

      spentLabel: "Dinero gastado",
      spentResetTitle: "Poner en cero",
      spentResetConfirmText: "¿Poner en cero tu contador de dinero gastado?",
    },
    en: {
      pageTitle: "Associate Market — Scarface 1920",
      subtitle: "Associate Market",
      createRoom: "Create new room",
      or: "or",
      roomCodePlaceholder: "ROOM CODE",
      join: "Join",
      invalidCode: "Enter a valid code (4 to 8 letters/numbers).",
      roomLabel: "Room",
      backToHomeTitle: "Back to home",
      copyLinkTitle: "Tap to copy the room link",
      connTitle: "Connection status",
      viewersTitle: "Connected players",
      resetMarket: "Reset market",
      cancel: "Cancel",
      marketTitle: "Market",
      levelLow: "Level 1–3",
      levelHigh: "Level 4–5",
      discard: "Discard",
      returnAll: "↩ Return all",
      returnAllTitle: "Returns every card from the Discard pile to All other cards",
      poolTitle: "All other cards",
      searchPlaceholder: "Search by name…",
      empty: "Empty",
      closeAria: "Close",
      prevCardAria: "Previous card",
      nextCardAria: "Next card",
      viewDetailAria: "View detail",
      selectToMove: "Select to move",
      cancelSelection: "Cancel selection",
      moveHere: "Move here",
      confirm: "Confirm",
      resetConfirmText: "Reset the market? The 6 current cards will go to the discard pile.",
      chooseCardSet: "Choose which cards this room will use:",
      cardSetCommon: "Common cards",
      cardSetNightDeck: "Night Deck cards",
      cardSetBoth: "Both",
      invalidMove: "That move isn't valid.",
      invalidMoveServer: "Invalid move.",
      linkCopied: "Room link copied.",
      roomCodeToast: (code) => `Room code: ${code}`,
      selectedCard: (name) => `Selected: ${name} — tap the destination (another card or a slot).`,
      selectedEmpty: "Slot selected — tap a card to place it there.",

      soloNewGame: "New solo game",
      soloResumeGame: "Resume solo game",
      soloTitle: "Solo Game",
      soloDecksTitle: "Enforcer Decks",
      soloDeckA: "Deck A",
      soloDeckB: "Deck B",
      soloEnforcerDeck: "Enforcer Deck",
      soloAddToTop: "Add to Enforcer deck",
      soloReshuffleBack: "Reshuffle into deck",
      soloTurnSetup: "Enforcer Turn",
      soloCardsLabel: "Plan cards",
      soloActionsLabel: "Actions",
      soloConfirmTurn: "Confirm turn",
      soloRevealTitle: "Current Turn",
      soloPrev: "◀ Back",
      soloNext: "Next ▶",
      soloMark: "Spend action",
      soloUndo: "Undo",
      soloDiscardTurn: "Discard turn",
      soloEmptyHint: "Choose how many cards and actions, then confirm the turn.",
      soloRestart: "Restart",
      soloRestartConfirmText: "Restart the solo game? All decks and progress will be shuffled back to the start.",
      soloFinish: "Finish",
      soloFinishConfirmText: "Finish the solo game? Progress will be cleared and you'll start a new game next time.",
      soloActionsRemainingText: (n, total) => `Actions remaining: ${n}/${total}`,
      soloDeckEmptyToast: "No cards left in that deck.",
      soloNoActionsToast: "No actions remaining.",
      soloNoCardsToast: "No cards left to form the Enforcer's turn.",

      donateBtn: "❤ Donate",
      donateIntro: "If you enjoy Scarface Market, you can buy us a coffee ☕",
      donateAmountLabelMp: "Amount (ARS)",
      donateAmountLabelPaypal: "Amount (USD)",
      donateMp: "Donate with Mercado Pago",
      donatePaypal: "Donate with PayPal",
      donateContinue: "Continue",
      back: "Back",
      donateInvalidAmount: "Enter a valid amount.",
      donateError: "Couldn't start the payment. Please try again in a moment.",

      spentLabel: "Money spent",
      spentResetTitle: "Reset to zero",
      spentResetConfirmText: "Reset your money spent counter to zero?",
    },
  };

  let lang = localStorage.getItem(LANG_STORAGE_KEY) === "en" ? "en" : "es";

  function t(key) {
    return STRINGS[lang][key];
  }

  function cardName(c) {
    return (c.name && c.name[lang]) || c.name.es;
  }

  function cardImageSrc(c) {
    if (c.set === "ND") return `assets/cards/nd/${c.id}.jpg`;
    if (lang === "en") return `assets/cards/en/${c.id}.jpg`;
    return `assets/cards/${c.id}.jpg`;
  }

  function idsForCardSet(cardSet) {
    const ids = Object.keys(cardsById);
    if (cardSet === "nightdeck") return ids.filter((id) => cardsById[id].set === "ND");
    if (cardSet === "both") return ids;
    return ids.filter((id) => cardsById[id].set !== "ND");
  }

  function applyI18n() {
    const dict = STRINGS[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.dataset.i18nTitle;
      if (dict[key] !== undefined) el.title = dict[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    els.btnSoloNewGame.hidden = lang !== "en";
    updateSoloButtonLabel();
  }

  function setLang(next) {
    if (next !== "es" && next !== "en") return;
    lang = next;
    localStorage.setItem(LANG_STORAGE_KEY, lang);
    applyI18n();
  }

  const els = {
    landing: document.getElementById("landing"),
    roomScreen: document.getElementById("roomScreen"),
    btnCreate: document.getElementById("btnCreate"),
    btnSoloNewGame: document.getElementById("btnSoloNewGame"),
    formJoin: document.getElementById("formJoin"),
    inputCode: document.getElementById("inputCode"),
    landingError: document.getElementById("landingError"),

    btnBrandHome: document.getElementById("btnBrandHome"),
    roomCodeLabel: document.getElementById("roomCodeLabel"),
    btnShowCode: document.getElementById("btnShowCode"),
    connStatus: document.getElementById("connStatus"),
    viewerCount: document.getElementById("viewerCount"),
    btnReset: document.getElementById("btnReset"),

    selectionBanner: document.getElementById("selectionBanner"),
    selectionText: document.getElementById("selectionText"),
    btnCancelSelection: document.getElementById("btnCancelSelection"),

    marketLow: document.getElementById("marketLow"),
    marketHigh: document.getElementById("marketHigh"),

    discardPile: document.getElementById("discardPile"),
    discardCount: document.getElementById("discardCount"),
    discardGrid: document.getElementById("discardGrid"),
    btnReturnDiscard: document.getElementById("btnReturnDiscard"),

    poolGridLow: document.getElementById("poolGridLow"),
    poolGridHigh: document.getElementById("poolGridHigh"),
    poolSearch: document.getElementById("poolSearch"),

    zoomModal: document.getElementById("zoomModal"),
    zoomClose: document.getElementById("zoomClose"),
    zoomCardHost: document.getElementById("zoomCardHost"),
    zoomPrev: document.getElementById("zoomPrev"),
    zoomNext: document.getElementById("zoomNext"),

    confirmModal: document.getElementById("confirmModal"),
    confirmText: document.getElementById("confirmText"),
    confirmOk: document.getElementById("confirmOk"),
    confirmCancel: document.getElementById("confirmCancel"),

    cardSetModal: document.getElementById("cardSetModal"),
    cardSetCancel: document.getElementById("cardSetCancel"),

    btnDonate: document.getElementById("btnDonate"),
    donateModal: document.getElementById("donateModal"),
    donateMethodStep: document.getElementById("donateMethodStep"),
    donateAmountStep: document.getElementById("donateAmountStep"),
    btnChooseMp: document.getElementById("btnChooseMp"),
    btnChoosePaypal: document.getElementById("btnChoosePaypal"),
    donateAmountLabelEl: document.getElementById("donateAmountLabelEl"),
    donateAmount: document.getElementById("donateAmount"),
    btnDonateConfirm: document.getElementById("btnDonateConfirm"),
    donateError: document.getElementById("donateError"),
    donateCancel: document.getElementById("donateCancel"),
    donateBack: document.getElementById("donateBack"),

    soloScreen: document.getElementById("soloScreen"),
    btnSoloHome: document.getElementById("btnSoloHome"),
    btnSoloFinish: document.getElementById("btnSoloFinish"),
    btnSoloRestart: document.getElementById("btnSoloRestart"),
    soloCountA: document.getElementById("soloCountA"),
    soloCountB: document.getElementById("soloCountB"),
    soloCountEnforcer: document.getElementById("soloCountEnforcer"),
    soloCountDiscard: document.getElementById("soloCountDiscard"),
    btnSoloAddA: document.getElementById("btnSoloAddA"),
    btnSoloAddB: document.getElementById("btnSoloAddB"),
    btnSoloReshuffleDiscard: document.getElementById("btnSoloReshuffleDiscard"),
    soloCardsValue: document.getElementById("soloCardsValue"),
    soloActionsValue: document.getElementById("soloActionsValue"),
    soloCardsMinus: document.getElementById("soloCardsMinus"),
    soloCardsPlus: document.getElementById("soloCardsPlus"),
    soloActionsMinus: document.getElementById("soloActionsMinus"),
    soloActionsPlus: document.getElementById("soloActionsPlus"),
    btnSoloConfirmTurn: document.getElementById("btnSoloConfirmTurn"),
    soloActionsRemaining: document.getElementById("soloActionsRemaining"),
    soloRevealToolbar: document.getElementById("soloRevealToolbar"),
    btnSoloPrev: document.getElementById("btnSoloPrev"),
    btnSoloNext: document.getElementById("btnSoloNext"),
    btnSoloMark: document.getElementById("btnSoloMark"),
    btnSoloUndo: document.getElementById("btnSoloUndo"),
    btnSoloDiscardTurn: document.getElementById("btnSoloDiscardTurn"),
    soloRevealGrid: document.getElementById("soloRevealGrid"),
    soloEmptyHint: document.getElementById("soloEmptyHint"),
  };

  let cardsById = {};     // id -> card data (bilingual)
  let marketState = { marketLow: [null, null, null, null], marketHigh: [null, null], discard: [] };
  let selected = null;    // {kind:'card'|'empty', zone, index, cardId?}
  let ws = null;
  let reconnectDelay = 1000;
  let roomCode = null;
  let activeCardSet = "common"; // "common" | "nightdeck" | "both" - fixed per room

  // ---------- Utilities ----------

  function normalize(str) {
    return str.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  function randomCode(len = 4) {
    let s = "";
    for (let i = 0; i < len; i++) s += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    return s;
  }

  function starString(level) {
    return "★".repeat(level);
  }

  function tierOfLevel(level) {
    return level >= 4 ? "high" : "low";
  }

  function flashToast(message) {
    els.selectionText.textContent = message;
    els.selectionBanner.hidden = false;
    els.btnCancelSelection.hidden = true;
    clearTimeout(flashToast._t);
    flashToast._t = setTimeout(() => {
      els.btnCancelSelection.hidden = false;
      renderSelectionBanner();
    }, 1800);
  }

  // ---------- Card data ----------

  async function loadCards() {
    const res = await fetch("data/cards.json");
    const list = await res.json();
    cardsById = {};
    for (const c of list) cardsById[c.id] = c;
  }

  // ---------- Routing ----------

  function getRoomFromUrl() {
    const params = new URLSearchParams(location.search);
    const code = (params.get("room") || "").toUpperCase();
    return /^[A-Z0-9]{4,8}$/.test(code) ? code : null;
  }

  function goToRoom(code) {
    const url = new URL(location.href);
    url.searchParams.set("room", code);
    history.replaceState(null, "", url);
    enterRoom(code);
  }

  // ---------- Landing ----------

  els.btnCreate.addEventListener("click", () => {
    if (lang === "en") {
      openCardSetModal((set) => {
        activeCardSet = set;
        goToRoom(randomCode());
      });
    } else {
      activeCardSet = "common";
      goToRoom(randomCode());
    }
  });

  els.formJoin.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = els.inputCode.value.trim().toUpperCase();
    if (!/^[A-Z0-9]{4,8}$/.test(code)) {
      els.landingError.textContent = t("invalidCode");
      els.landingError.hidden = false;
      return;
    }
    els.landingError.hidden = true;
    goToRoom(code);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });

  // ---------- Donations ----------

  const PAYPAL_DONATE_BASE =
    "https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=" +
    encodeURIComponent("gera_lps@hotmail.com.ar") +
    "&currency_code=USD&item_name=" +
    encodeURIComponent("Donación Scarface Market");

  let donateMethod = null; // "mp" | "paypal"

  function openDonateModal() {
    donateMethod = null;
    els.donateError.hidden = true;
    els.donateAmount.value = "";
    els.donateMethodStep.hidden = false;
    els.donateAmountStep.hidden = true;
    els.donateModal.hidden = false;
  }

  function closeDonateModal() {
    els.donateModal.hidden = true;
  }

  function openDonateAmountStep(method) {
    donateMethod = method;
    els.donateError.hidden = true;
    els.donateAmount.value = "";
    if (method === "mp") {
      els.donateAmountLabelEl.textContent = t("donateAmountLabelMp");
      els.donateAmount.min = "100";
      els.donateAmount.step = "50";
    } else {
      els.donateAmountLabelEl.textContent = t("donateAmountLabelPaypal");
      els.donateAmount.min = "1";
      els.donateAmount.step = "1";
    }
    els.donateMethodStep.hidden = true;
    els.donateAmountStep.hidden = false;
    els.donateAmount.focus();
  }

  els.btnDonate.addEventListener("click", openDonateModal);
  els.donateCancel.addEventListener("click", closeDonateModal);
  els.donateModal.querySelector(".zoom-backdrop").addEventListener("click", closeDonateModal);

  els.btnChooseMp.addEventListener("click", () => openDonateAmountStep("mp"));
  els.btnChoosePaypal.addEventListener("click", () => openDonateAmountStep("paypal"));

  els.donateBack.addEventListener("click", () => {
    els.donateError.hidden = true;
    els.donateAmountStep.hidden = true;
    els.donateMethodStep.hidden = false;
  });

  els.btnDonateConfirm.addEventListener("click", async () => {
    const amount = Number(els.donateAmount.value);
    const min = donateMethod === "mp" ? 100 : 1;
    if (!Number.isFinite(amount) || amount < min) {
      els.donateError.textContent = t("donateInvalidAmount");
      els.donateError.hidden = false;
      return;
    }
    els.donateError.hidden = true;

    if (donateMethod === "paypal") {
      window.open(`${PAYPAL_DONATE_BASE}&amount=${encodeURIComponent(amount)}`, "_blank", "noopener");
      closeDonateModal();
      return;
    }

    els.btnDonateConfirm.disabled = true;
    try {
      const res = await fetch("/api/donate/mercadopago", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });
      const data = await res.json();
      if (!res.ok || !data.init_point) throw new Error(data.error || "donation_failed");
      location.href = data.init_point;
    } catch (err) {
      els.donateError.textContent = t("donateError");
      els.donateError.hidden = false;
      els.btnDonateConfirm.disabled = false;
    }
  });

  els.btnSoloNewGame.addEventListener("click", () => {
    soloState.started = true;
    saveSoloState();
    updateSoloButtonLabel();
    els.landing.hidden = true;
    els.soloScreen.hidden = false;
    renderSolo();
  });

  els.btnSoloHome.addEventListener("click", () => {
    els.soloScreen.hidden = true;
    els.landing.hidden = false;
  });

  // ---------- Room entry ----------

  function enterRoom(code) {
    roomCode = code;
    els.landing.hidden = true;
    els.roomScreen.hidden = false;
    els.roomCodeLabel.textContent = code;
    renderSpent("room");
    connectWS();
  }

  function connectWS() {
    const proto = location.protocol === "https:" ? "wss:" : "ws:";
    ws = new WebSocket(`${proto}//${location.host}/api/room/${roomCode}/ws?lang=${lang}&set=${activeCardSet}`);
    setConnStatus("off");

    ws.addEventListener("open", () => {
      setConnStatus("on");
      reconnectDelay = 1000;
    });

    ws.addEventListener("message", (evt) => {
      let msg;
      try { msg = JSON.parse(evt.data); } catch { return; }
      handleServerMessage(msg);
    });

    ws.addEventListener("close", scheduleReconnect);
    ws.addEventListener("error", () => setConnStatus("err"));
  }

  let reconnectTimer = null;

  function scheduleReconnect() {
    setConnStatus("off");
    reconnectTimer = setTimeout(connectWS, reconnectDelay);
    reconnectDelay = Math.min(reconnectDelay * 1.6, 10000);
  }

  function leaveRoom() {
    clearTimeout(reconnectTimer);
    if (ws) {
      ws.removeEventListener("close", scheduleReconnect);
      ws.close();
      ws = null;
    }
    closeZoom();
    els.confirmModal.hidden = true;
    selected = null;
    marketState = { marketLow: [null, null, null, null], marketHigh: [null, null], discard: [] };
    roomCode = null;
    activeCardSet = "common";
    els.discardGrid.hidden = true;
    els.poolSearch.value = "";
    els.roomScreen.hidden = true;
    els.landing.hidden = false;
    renderSelectionBanner();
    const url = new URL(location.href);
    url.searchParams.delete("room");
    history.replaceState(null, "", url);
  }

  els.btnBrandHome.addEventListener("click", leaveRoom);

  function setConnStatus(state) {
    els.connStatus.classList.remove("conn-on", "conn-off", "conn-err");
    els.connStatus.classList.add(`conn-${state}`);
  }

  function handleServerMessage(msg) {
    if (msg.type === "state") {
      marketState = msg.market;
      // The room's language is decided once by whoever created it; if it
      // differs from this client's preference, follow the room's for this
      // session so everyone sees a consistent card set.
      if ((msg.lang === "en" || msg.lang === "es") && msg.lang !== lang) {
        lang = msg.lang;
        applyI18n();
      }
      if (["common", "nightdeck", "both"].includes(msg.cardSet)) {
        activeCardSet = msg.cardSet;
      }
      if (typeof msg.viewers === "number") setViewers(msg.viewers);
      renderAll();
    } else if (msg.type === "viewers") {
      setViewers(msg.viewers);
    } else if (msg.type === "error") {
      flashToast(msg.message || t("invalidMoveServer"));
    }
  }

  function setViewers(n) {
    els.viewerCount.textContent = `👥 ${n}`;
  }

  function sendMove(cardId, to) {
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    ws.send(JSON.stringify({ type: "move", cardId, targetZone: to.zone, targetIndex: to.index }));
  }

  function sendReset() {
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    ws.send(JSON.stringify({ type: "reset" }));
  }

  // ---------- Rendering ----------

  function currentPoolIds() {
    const used = new Set([
      ...marketState.marketLow.filter(Boolean),
      ...marketState.marketHigh.filter(Boolean),
      ...marketState.discard,
    ]);
    return idsForCardSet(activeCardSet).filter((id) => !used.has(id));
  }

  function cardThumbEl(cardId, zone, index) {
    const c = cardsById[cardId];
    const tier = tierOfLevel(c.level);
    const div = document.createElement("div");
    div.className = `card-el tier-${tier} selectable`;
    div.dataset.cardid = cardId;
    div.dataset.zone = zone;
    if (index !== undefined) div.dataset.index = index;
    if (isSelectedCard(cardId, zone, index)) div.classList.add("selected");
    const name = cardName(c);
    div.title = `${name} (${starString(c.level)})`;
    div.innerHTML = `
      <div class="card-art-wrap"><img src="${cardImageSrc(c)}" alt="${name}" loading="lazy" /></div>
      <button class="card-zoom-btn" data-zoomid="${cardId}" aria-label="${t("viewDetailAria")}">🔍</button>
    `;
    return div;
  }

  function emptySlotEl(zone, index) {
    const tier = zone === "marketHigh" ? "high" : "low";
    const div = document.createElement("div");
    div.className = `card-slot-empty tier-${tier}`;
    div.dataset.emptyzone = zone;
    div.dataset.emptyindex = index;
    if (isSelectedEmpty(zone, index)) div.classList.add("selected");
    div.textContent = t("empty");
    return div;
  }

  function isSelectedCard(cardId, zone, index) {
    if (!selected || selected.kind !== "card") return false;
    if (selected.cardId !== cardId) return false;
    if (selected.zone !== zone) return false;
    if (zone === "marketLow" || zone === "marketHigh") return selected.index === index;
    return true;
  }

  function isSelectedEmpty(zone, index) {
    return !!selected && selected.kind === "empty" && selected.zone === zone && selected.index === index;
  }

  function renderMarket() {
    els.marketLow.innerHTML = "";
    marketState.marketLow.forEach((cardId, i) => {
      els.marketLow.appendChild(cardId ? cardThumbEl(cardId, "marketLow", i) : emptySlotEl("marketLow", i));
    });
    els.marketHigh.innerHTML = "";
    marketState.marketHigh.forEach((cardId, i) => {
      els.marketHigh.appendChild(cardId ? cardThumbEl(cardId, "marketHigh", i) : emptySlotEl("marketHigh", i));
    });
  }

  function renderDiscard() {
    els.discardCount.textContent = marketState.discard.length;
    els.btnReturnDiscard.disabled = marketState.discard.length === 0;
    els.discardGrid.innerHTML = "";
    // show most recently discarded first
    discardIds().forEach((cardId) => {
      els.discardGrid.appendChild(cardThumbEl(cardId, "discard"));
    });
  }

  function sortedPoolIds() {
    const query = normalize(els.poolSearch.value.trim());
    let ids = currentPoolIds();
    ids.sort((a, b) => {
      const ca = cardsById[a], cb = cardsById[b];
      if (ca.level !== cb.level) return ca.level - cb.level;
      return cardName(ca).localeCompare(cardName(cb), lang);
    });
    if (query) ids = ids.filter((id) => normalize(cardName(cardsById[id])).includes(query));
    return ids;
  }

  function discardIds() {
    return [...marketState.discard].reverse();
  }

  function renderPool() {
    const ids = sortedPoolIds();
    const low = ids.filter((id) => tierOfLevel(cardsById[id].level) === "low");
    const high = ids.filter((id) => tierOfLevel(cardsById[id].level) === "high");
    els.poolGridLow.innerHTML = "";
    for (const id of low) els.poolGridLow.appendChild(cardThumbEl(id, "pool"));
    els.poolGridHigh.innerHTML = "";
    for (const id of high) els.poolGridHigh.appendChild(cardThumbEl(id, "pool"));
  }

  function renderSelectionBanner() {
    if (!selected) {
      els.selectionBanner.hidden = true;
      return;
    }
    els.selectionBanner.hidden = false;
    els.btnCancelSelection.hidden = false;
    if (selected.kind === "card") {
      const c = cardsById[selected.cardId];
      els.selectionText.textContent = t("selectedCard")(cardName(c));
    } else {
      els.selectionText.textContent = t("selectedEmpty");
    }
  }

  function renderAll() {
    renderMarket();
    renderDiscard();
    renderPool();
    renderSelectionBanner();
  }

  els.poolSearch.addEventListener("input", renderPool);

  // ---------- Selection resolution ----------

  function clearSelection() {
    selected = null;
    renderSelectionBanner();
    renderAll();
  }

  els.btnCancelSelection.addEventListener("click", clearSelection);

  function isMarketZone(z) {
    return z === "marketLow" || z === "marketHigh";
  }

  function resolvePair(first, second) {
    if (first.kind === "card" && second.kind === "card" && first.cardId === second.cardId) {
      return { deselect: true };
    }
    if (first.kind === "empty" && second.kind === "empty" && first.zone === second.zone && first.index === second.index) {
      return { deselect: true };
    }

    const unslotted = (z) => z === "pool" || z === "discard";
    if (first.kind === "card" && second.kind === "card" && unslotted(first.zone) && unslotted(second.zone)) {
      return { reselect: second };
    }
    if (first.kind === "empty" && second.kind === "empty") {
      return { reselect: second };
    }

    if (first.kind === "empty" && second.kind === "card") {
      return { move: second.cardId, to: { zone: first.zone, index: first.index } };
    }
    if (second.kind === "empty" && first.kind === "card") {
      return { move: first.cardId, to: { zone: second.zone, index: second.index } };
    }

    // zone-button target (discard pile clicked while something selected)
    if (second.kind === "zonebtn" && second.zone === "discard") {
      if (first.kind === "card") return { move: first.cardId, to: { zone: "discard" } };
      return { invalid: true };
    }

    if (isMarketZone(first.zone) && isMarketZone(second.zone)) {
      return { move: first.cardId, to: { zone: second.zone, index: second.index } };
    }
    if (isMarketZone(first.zone) && second.zone === "discard") {
      return { move: first.cardId, to: { zone: "discard" } };
    }
    if (isMarketZone(second.zone) && first.zone === "discard") {
      return { move: first.cardId, to: { zone: second.zone, index: second.index } };
    }
    if (isMarketZone(first.zone) && second.zone === "pool") {
      return { move: second.cardId, to: { zone: first.zone, index: first.index } };
    }
    if (isMarketZone(second.zone) && first.zone === "pool") {
      return { move: first.cardId, to: { zone: second.zone, index: second.index } };
    }
    if (first.zone === "pool" && second.zone === "discard") {
      return { move: first.cardId, to: { zone: "discard" } };
    }
    if (first.zone === "discard" && second.zone === "pool") {
      return { move: first.cardId, to: { zone: "pool" } };
    }

    return { invalid: true };
  }

  function onTargetChosen(target) {
    if (!selected) {
      selected = target;
      renderSelectionBanner();
      renderAll();
      return;
    }
    const result = resolvePair(selected, target);
    if (result.deselect) {
      clearSelection();
    } else if (result.reselect) {
      selected = result.reselect;
      renderSelectionBanner();
      renderAll();
    } else if (result.move) {
      sendMove(result.move, result.to);
      selected = null;
      renderSelectionBanner();
    } else {
      flashToast(t("invalidMove"));
    }
  }

  // ---------- Global click delegation ----------

  document.addEventListener("click", (e) => {
    const zoomBtn = e.target.closest(".card-zoom-btn");
    if (zoomBtn) {
      const hostCard = zoomBtn.closest("[data-cardid]");
      const zone = hostCard ? hostCard.dataset.zone : undefined;
      const index = hostCard && hostCard.dataset.index !== undefined ? parseInt(hostCard.dataset.index, 10) : undefined;
      openZoom(zoomBtn.dataset.zoomid, zone, index);
      return;
    }

    const zoomActionBtn = e.target.closest(".zoom-action-btn");
    if (zoomActionBtn) {
      if (!zoomState) return;
      const entry = zoomState.entries[zoomState.index];
      onTargetChosen({ kind: "card", cardId: entry.id, zone: entry.zone, index: entry.index });
      closeZoom();
      return;
    }

    const discardBtn = e.target.closest("#discardPile");
    if (discardBtn) {
      if (selected) {
        onTargetChosen({ kind: "zonebtn", zone: "discard" });
      } else {
        els.discardGrid.hidden = !els.discardGrid.hidden;
      }
      return;
    }

    const cardEl = e.target.closest("[data-cardid]");
    if (cardEl) {
      const target = {
        kind: "card",
        cardId: cardEl.dataset.cardid,
        zone: cardEl.dataset.zone,
        index: cardEl.dataset.index !== undefined ? parseInt(cardEl.dataset.index, 10) : undefined,
      };
      onTargetChosen(target);
      return;
    }

    const emptyEl = e.target.closest("[data-emptyzone]");
    if (emptyEl) {
      const target = { kind: "empty", zone: emptyEl.dataset.emptyzone, index: parseInt(emptyEl.dataset.emptyindex, 10) };
      onTargetChosen(target);
    }
  });

  // ---------- Zoom modal ----------

  let zoomState = null; // { entries: [{id, zone, index}], index: n, carousel: bool }

  function marketCardEntries() {
    const entries = [];
    marketState.marketLow.forEach((id, i) => { if (id) entries.push({ id, zone: "marketLow", index: i }); });
    marketState.marketHigh.forEach((id, i) => { if (id) entries.push({ id, zone: "marketHigh", index: i }); });
    return entries;
  }

  function zoneEntries(zone, cardId) {
    if (zone === "marketLow" || zone === "marketHigh") return marketCardEntries();
    if (zone === "discard") return discardIds().map((id) => ({ id, zone: "discard", index: undefined }));
    if (zone === "pool") {
      const tier = cardId ? tierOfLevel(cardsById[cardId].level) : null;
      return sortedPoolIds()
        .filter((id) => !tier || tierOfLevel(cardsById[id].level) === tier)
        .map((id) => ({ id, zone: "pool", index: undefined }));
    }
    return [];
  }

  function openZoom(cardId, zone, index) {
    const entries = zoneEntries(zone, cardId);
    const idx = entries.findIndex((e) => e.id === cardId);
    zoomState = idx >= 0
      ? { entries, index: idx, carousel: true }
      : { entries: [{ id: cardId, zone, index }], index: 0, carousel: false };
    renderZoomCard();
    els.zoomModal.hidden = false;
  }

  function renderZoomCard() {
    const entry = zoomState.entries[zoomState.index];
    const c = cardsById[entry.id];
    if (!c) return;
    const alreadySelected = isSelectedCard(entry.id, entry.zone, entry.index);
    const label = !selected ? t("selectToMove") : (alreadySelected ? t("cancelSelection") : t("moveHere"));
    const btnClass = alreadySelected ? "btn-secondary" : "btn-primary";
    els.zoomCardHost.innerHTML = `
      <div class="zoom-card">
        <img src="${cardImageSrc(c)}" alt="${cardName(c)}" />
      </div>
      <div class="zoom-actions">
        <button type="button" class="btn ${btnClass} zoom-action-btn">${label}</button>
      </div>
    `;
    const hasCarousel = zoomState.carousel && zoomState.entries.length > 1;
    els.zoomPrev.hidden = !hasCarousel;
    els.zoomNext.hidden = !hasCarousel;
  }

  function zoomStep(delta) {
    if (!zoomState || !zoomState.carousel) return;
    const n = zoomState.entries.length;
    zoomState.index = (zoomState.index + delta + n) % n;
    renderZoomCard();
  }

  function closeZoom() {
    els.zoomModal.hidden = true;
    els.zoomCardHost.innerHTML = "";
    zoomState = null;
  }

  els.zoomClose.addEventListener("click", closeZoom);
  els.zoomModal.querySelector(".zoom-backdrop").addEventListener("click", closeZoom);
  els.zoomPrev.addEventListener("click", () => zoomStep(-1));
  els.zoomNext.addEventListener("click", () => zoomStep(1));

  document.addEventListener("keydown", (e) => {
    if (els.zoomModal.hidden) return;
    if (e.key === "ArrowLeft") zoomStep(-1);
    else if (e.key === "ArrowRight") zoomStep(1);
    else if (e.key === "Escape") closeZoom();
  });

  // ---------- Reset / confirm modal ----------

  function openConfirm(text, onOk) {
    els.confirmText.textContent = text;
    els.confirmModal.hidden = false;
    const cleanup = () => {
      els.confirmModal.hidden = true;
      els.confirmOk.removeEventListener("click", okHandler);
      els.confirmCancel.removeEventListener("click", cancelHandler);
    };
    const okHandler = () => { cleanup(); onOk(); };
    const cancelHandler = () => cleanup();
    els.confirmOk.addEventListener("click", okHandler);
    els.confirmCancel.addEventListener("click", cancelHandler);
  }

  function openCardSetModal(onChoose) {
    els.cardSetModal.hidden = false;
    const buttons = els.cardSetModal.querySelectorAll("[data-set]");
    const backdrop = els.cardSetModal.querySelector(".zoom-backdrop");
    const cleanup = () => {
      els.cardSetModal.hidden = true;
      buttons.forEach((btn) => btn.removeEventListener("click", choiceHandler));
      els.cardSetCancel.removeEventListener("click", cancelHandler);
      backdrop.removeEventListener("click", cancelHandler);
    };
    const choiceHandler = (e) => {
      const set = e.currentTarget.dataset.set;
      cleanup();
      onChoose(set);
    };
    const cancelHandler = () => cleanup();
    buttons.forEach((btn) => btn.addEventListener("click", choiceHandler));
    els.cardSetCancel.addEventListener("click", cancelHandler);
    backdrop.addEventListener("click", cancelHandler);
  }

  els.btnReturnDiscard.addEventListener("click", () => {
    const ids = [...marketState.discard];
    for (const id of ids) sendMove(id, { zone: "pool" });
    clearSelection();
  });

  els.btnReset.addEventListener("click", () => {
    openConfirm(t("resetConfirmText"), () => {
      sendReset();
      clearSelection();
    });
  });

  els.confirmModal.querySelector(".zoom-backdrop").addEventListener("click", () => {
    els.confirmModal.hidden = true;
  });

  // ---------- Room code sharing ----------

  els.btnShowCode.addEventListener("click", async () => {
    const url = new URL(location.href);
    url.searchParams.set("room", roomCode);
    try {
      await navigator.clipboard.writeText(url.toString());
      flashToast(t("linkCopied"));
    } catch {
      flashToast(t("roomCodeToast")(roomCode));
    }
  });

  // ---------- Solo game ----------

  const SOLO_STORAGE_KEY = "scarface-solo-v1";
  const SOLO_ROWS = 4;

  function buildSoloCards() {
    const cards = [];
    for (let n = 1; n <= 36; n++) {
      const letter = n <= 6 ? "C" : n <= 24 ? "B" : "A";
      cards.push({ id: `solo-${String(n).padStart(2, "0")}`, letter });
    }
    return cards;
  }

  const SOLO_CARDS = buildSoloCards();
  const SOLO_IDS_BY_LETTER = {
    A: SOLO_CARDS.filter((c) => c.letter === "A").map((c) => c.id),
    B: SOLO_CARDS.filter((c) => c.letter === "B").map((c) => c.id),
    C: SOLO_CARDS.filter((c) => c.letter === "C").map((c) => c.id),
  };

  function soloShuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function soloImageSrc(id) {
    return `assets/cards/solo/${id}.jpg`;
  }

  function freshSoloState() {
    return {
      deckA: soloShuffle(SOLO_IDS_BY_LETTER.A),
      deckB: soloShuffle(SOLO_IDS_BY_LETTER.B),
      enforcerDeck: soloShuffle(SOLO_IDS_BY_LETTER.C),
      enforcerDiscard: [],
      cardsCount: 1,
      actionsCount: 2,
      turn: null, // { cards:[id,...], actionsTotal, actionsRemaining, row, col, marks:["row-col",...] }
      started: false,
    };
  }

  function loadSoloState() {
    try {
      const raw = localStorage.getItem(SOLO_STORAGE_KEY);
      if (!raw) return freshSoloState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.deckA) || !Array.isArray(parsed.enforcerDeck)) return freshSoloState();
      // Saves from before the "started" flag existed always represent a game
      // already in progress.
      if (typeof parsed.started !== "boolean") parsed.started = true;
      return parsed;
    } catch {
      return freshSoloState();
    }
  }

  let soloState = loadSoloState();

  function saveSoloState() {
    try {
      localStorage.setItem(SOLO_STORAGE_KEY, JSON.stringify(soloState));
    } catch {
      /* storage may be unavailable (private mode, quota) */
    }
  }

  function soloCombinedRemaining() {
    return soloState.enforcerDeck.length + soloState.enforcerDiscard.length;
  }

  function updateSoloButtonLabel() {
    els.btnSoloNewGame.textContent = soloState.started ? t("soloResumeGame") : t("soloNewGame");
  }

  function soloDrawTurn() {
    if (soloState.enforcerDeck.length < soloState.cardsCount && soloState.enforcerDiscard.length > 0) {
      soloState.enforcerDeck = soloState.enforcerDeck.concat(soloShuffle(soloState.enforcerDiscard));
      soloState.enforcerDiscard = [];
    }
    const n = Math.min(soloState.cardsCount, soloState.enforcerDeck.length);
    if (n === 0) {
      flashToast(t("soloNoCardsToast"));
      return;
    }
    const drawn = soloState.enforcerDeck.splice(0, n);
    soloState.turn = {
      cards: drawn,
      actionsTotal: soloState.actionsCount,
      actionsRemaining: soloState.actionsCount,
      row: 0,
      col: 0,
      marks: [],
    };
    saveSoloState();
    renderSolo();
  }

  function soloCursorIndex() {
    if (!soloState.turn) return 0;
    return soloState.turn.row * soloState.turn.cards.length + soloState.turn.col;
  }

  function soloSetCursorIndex(index) {
    const turn = soloState.turn;
    if (!turn) return;
    const n = turn.cards.length;
    const max = SOLO_ROWS * n - 1;
    const clamped = Math.max(0, Math.min(max, index));
    turn.row = Math.floor(clamped / n);
    turn.col = clamped % n;
  }

  function soloAddFromDeck(letter) {
    const key = letter === "A" ? "deckA" : "deckB";
    if (soloState[key].length === 0) {
      flashToast(t("soloDeckEmptyToast"));
      return;
    }
    const [card] = soloState[key].splice(0, 1);
    soloState.enforcerDeck.unshift(card);
    saveSoloState();
    renderSolo();
  }

  function soloReshuffleDiscard() {
    if (soloState.enforcerDiscard.length === 0) return;
    soloState.enforcerDeck = soloState.enforcerDeck.concat(soloShuffle(soloState.enforcerDiscard));
    soloState.enforcerDiscard = [];
    saveSoloState();
    renderSolo();
  }

  function soloDiscardTurn() {
    if (!soloState.turn) return;
    soloState.enforcerDiscard.push(...soloState.turn.cards);
    soloState.turn = null;
    saveSoloState();
    renderSolo();
  }

  function soloSpendAction() {
    const turn = soloState.turn;
    if (!turn) return;
    const key = `${turn.row}-${turn.col}`;
    if (turn.marks.includes(key)) return; // already marked - use Undo instead
    if (turn.actionsRemaining <= 0) {
      flashToast(t("soloNoActionsToast"));
      return;
    }
    turn.marks.push(key);
    turn.actionsRemaining--;
    saveSoloState();
    renderSolo();
  }

  function soloUndoAction() {
    const turn = soloState.turn;
    if (!turn) return;
    const key = `${turn.row}-${turn.col}`;
    const idx = turn.marks.indexOf(key);
    if (idx === -1) return; // the selected cell isn't marked - nothing to undo
    turn.marks.splice(idx, 1);
    turn.actionsRemaining++;
    saveSoloState();
    renderSolo();
  }

  function soloCardEl(id, col) {
    const div = document.createElement("div");
    div.className = "solo-card";
    div.innerHTML = `<img src="${soloImageSrc(id)}" alt="${id}" loading="lazy" />`;
    const turn = soloState.turn;
    for (let row = 0; row < SOLO_ROWS; row++) {
      const band = document.createElement("div");
      band.className = "solo-row-band";
      band.dataset.row = row;
      if (turn) {
        if (turn.marks.includes(`${row}-${col}`)) band.classList.add("marked");
        if (turn.row === row && turn.col === col) band.classList.add("cursor");
      }
      div.appendChild(band);
    }
    return div;
  }

  function renderSolo() {
    els.soloCountA.textContent = soloState.deckA.length;
    els.soloCountB.textContent = soloState.deckB.length;
    els.soloCountEnforcer.textContent = soloState.enforcerDeck.length;
    els.soloCountDiscard.textContent = soloState.enforcerDiscard.length;
    els.btnSoloAddA.disabled = soloState.deckA.length === 0;
    els.btnSoloAddB.disabled = soloState.deckB.length === 0;
    els.btnSoloReshuffleDiscard.disabled = soloState.enforcerDiscard.length === 0;

    const turn = soloState.turn;

    els.soloCardsValue.textContent = soloState.cardsCount;
    els.soloCardsMinus.disabled = soloState.cardsCount <= 1;
    els.soloCardsPlus.disabled = soloState.cardsCount >= 10;

    // While a turn is active, this counter tracks the actions still left to
    // spend on it (and locks, since the budget for an in-progress turn
    // shouldn't change); once discarded it goes back to being the editable
    // setting for the next turn.
    if (turn) {
      els.soloActionsValue.textContent = turn.actionsRemaining;
      els.soloActionsMinus.disabled = true;
      els.soloActionsPlus.disabled = true;
    } else {
      els.soloActionsValue.textContent = soloState.actionsCount;
      els.soloActionsMinus.disabled = soloState.actionsCount <= 1;
      els.soloActionsPlus.disabled = soloState.actionsCount >= 20;
    }
    els.btnSoloConfirmTurn.disabled = soloCombinedRemaining() === 0;
    els.soloEmptyHint.hidden = !!turn;
    els.soloRevealToolbar.hidden = !turn;
    els.soloRevealGrid.innerHTML = "";

    if (turn) {
      els.soloActionsRemaining.hidden = false;
      els.soloActionsRemaining.textContent = t("soloActionsRemainingText")(turn.actionsRemaining, turn.actionsTotal);
      turn.cards.forEach((id, col) => els.soloRevealGrid.appendChild(soloCardEl(id, col)));

      const idx = soloCursorIndex();
      const max = SOLO_ROWS * turn.cards.length - 1;
      els.btnSoloPrev.disabled = idx <= 0;
      els.btnSoloNext.disabled = idx >= max;
      const marked = turn.marks.includes(`${turn.row}-${turn.col}`);
      els.btnSoloMark.disabled = marked || turn.actionsRemaining <= 0;
      els.btnSoloUndo.disabled = !marked;
    } else {
      els.soloActionsRemaining.hidden = true;
    }
  }

  els.btnSoloAddA.addEventListener("click", () => soloAddFromDeck("A"));
  els.btnSoloAddB.addEventListener("click", () => soloAddFromDeck("B"));
  els.btnSoloReshuffleDiscard.addEventListener("click", soloReshuffleDiscard);

  els.soloCardsMinus.addEventListener("click", () => {
    soloState.cardsCount = Math.max(1, soloState.cardsCount - 1);
    saveSoloState();
    renderSolo();
  });
  els.soloCardsPlus.addEventListener("click", () => {
    soloState.cardsCount = Math.min(10, soloState.cardsCount + 1);
    saveSoloState();
    renderSolo();
  });
  els.soloActionsMinus.addEventListener("click", () => {
    soloState.actionsCount = Math.max(1, soloState.actionsCount - 1);
    saveSoloState();
    renderSolo();
  });
  els.soloActionsPlus.addEventListener("click", () => {
    soloState.actionsCount = Math.min(20, soloState.actionsCount + 1);
    saveSoloState();
    renderSolo();
  });

  els.btnSoloConfirmTurn.addEventListener("click", soloDrawTurn);
  els.btnSoloDiscardTurn.addEventListener("click", soloDiscardTurn);
  els.btnSoloMark.addEventListener("click", soloSpendAction);
  els.btnSoloUndo.addEventListener("click", soloUndoAction);
  els.btnSoloPrev.addEventListener("click", () => {
    soloSetCursorIndex(soloCursorIndex() - 1);
    saveSoloState();
    renderSolo();
  });
  els.btnSoloNext.addEventListener("click", () => {
    soloSetCursorIndex(soloCursorIndex() + 1);
    saveSoloState();
    renderSolo();
  });

  els.btnSoloRestart.addEventListener("click", () => {
    openConfirm(t("soloRestartConfirmText"), () => {
      soloState = freshSoloState();
      soloState.started = true; // still playing - just reset the decks
      saveSoloState();
      setSpent("solo", 0);
      updateSoloButtonLabel();
      renderSolo();
    });
  });

  els.btnSoloFinish.addEventListener("click", () => {
    openConfirm(t("soloFinishConfirmText"), () => {
      soloState = freshSoloState();
      saveSoloState();
      setSpent("solo", 0);
      updateSoloButtonLabel();
      els.soloScreen.hidden = true;
      els.landing.hidden = false;
    });
  });

  // ---------- Money spent counter ----------
  // Purely personal bookkeeping: each player tracks on their own device how
  // much they've spent, to subtract from their final money. Never synced.

  const SPENT_STORAGE_PREFIX = "scarface-spent-";

  function spentKey(scope) {
    if (scope === "room") return roomCode ? `${SPENT_STORAGE_PREFIX}room-${roomCode}` : null;
    return `${SPENT_STORAGE_PREFIX}solo`;
  }

  function getSpent(scope) {
    const key = spentKey(scope);
    const n = key ? parseInt(localStorage.getItem(key), 10) : 0;
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  function setSpent(scope, value) {
    const key = spentKey(scope);
    if (!key) return;
    localStorage.setItem(key, String(Math.max(0, value)));
    renderSpent(scope);
  }

  function renderSpent(scope) {
    document.querySelectorAll(`.spent-counter[data-spent-scope="${scope}"] .spent-value`).forEach((el) => {
      el.textContent = `$${getSpent(scope)}`;
    });
  }

  document.querySelectorAll(".spent-counter").forEach((widget) => {
    const scope = widget.dataset.spentScope;
    widget.addEventListener("click", (e) => {
      const deltaBtn = e.target.closest("[data-spent-delta]");
      if (deltaBtn) {
        setSpent(scope, getSpent(scope) + Number(deltaBtn.dataset.spentDelta));
        return;
      }
      if (e.target.closest("[data-spent-reset]")) {
        if (getSpent(scope) === 0) return;
        openConfirm(t("spentResetConfirmText"), () => setSpent(scope, 0));
      }
    });
  });

  // ---------- Boot ----------

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    });
  }

  (async function boot() {
    applyI18n();
    await loadCards();
    // Always show the landing screen (and its language picker) first, even
    // for a shared room link - just prefill the code so joining is one click.
    const code = getRoomFromUrl();
    if (code) els.inputCode.value = code;
  })();
})();
