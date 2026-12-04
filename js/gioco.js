const frasiPartita = estraiFrasiPartita();
let mancheCorrente = 0;
let lettereIndovinate = [];
let giocatori = [
  { nome: "Giocatore 1", manche: 0, totale: 0, haAuto: false },
  { nome: "Giocatore 2", manche: 0, totale: 0, haAuto: false },
  { nome: "Giocatore 3", manche: 0, totale: 0, haAuto: false }
];
let turno = 0;
let statoTurno = "GIRA";
let premioSpicchio = null;
let angolo = 0;
let isSpinning = false;
let finaleConsScelte = 0;
let finaleVocScelta = false;
let timerInterval = null;
let tempoRimasto = 15;

const canvas = document.getElementById("ruotaCanvas");
const ctx = canvas.getContext("2d");

function iniziaPartita() {
  initAudio();
  giocatori[0].nome = document.getElementById("name1").value.trim() || "Concorrente 1";
  giocatori[1].nome = document.getElementById("name2").value.trim() || "Concorrente 2";
  giocatori[2].nome = document.getElementById("name3").value.trim() || "Concorrente 3";
  document.getElementById("lobby").style.display = "none";
  document.getElementById("gameScreen").style.display = "flex";
  setMsg(`Benvenuti! Tocca a ${giocatori[0].nome}: gira la ruota!`);
  disegnaRuota();
  aggiornaUI();
}

function disegnaRuota() {
  const size = canvas.width;
  const center = size / 2;
  const radius = center - 8;
  const arc = (2 * Math.PI) / SPICCHI.length;
  ctx.clearRect(0, 0, size, size);

  SPICCHI.forEach((s, i) => {
    const angle = angolo + i * arc;
    ctx.beginPath();
    ctx.fillStyle = s.color;
    ctx.moveTo(center, center);
    ctx.arc(center, center, radius, angle, angle + arc);
    ctx.lineTo(center, center);
    ctx.fill();
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(angle + arc / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = s.text;
    ctx.font = "bold 13px Arial, sans-serif";
    ctx.fillText(s.label, radius - 14, 5);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(center, center, 26, 0, 2 * Math.PI);
  ctx.fillStyle = "#fbbf24";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#fff";
  ctx.stroke();
}

function getFraseAttuale() {
  return mancheCorrente < 3 ? frasiPartita.manche[mancheCorrente] : frasiPartita.finale;
}
}
function aggiornaUI() {
  const frase = getFraseAttuale();
  document.getElementById("categoria").textContent = "CATEGORIA: " + frase.categoria;
  document.getElementById("roundBadge").textContent =
    mancheCorrente < 3 ? `MANCHE ${mancheCorrente + 1} / 3` : "ROUND FINALE";

  const parole = frase.testo.split(" ");
  const righe = [[], [], [], []];
  let rIdx = 0;
  parole.forEach(p => {
    if (righe[rIdx].length + p.length + (righe[rIdx].length > 0 ? 1 : 0) > 14) rIdx++;
    if (righe[rIdx].length > 0) righe[rIdx].push(" ");
    p.split("").forEach(c => righe[rIdx].push(c));
  });

  const tabEl = document.getElementById("tabellone");
  tabEl.innerHTML = "";
  righe.forEach(riga => {
    const padLeft = Math.floor((14 - riga.length) / 2);
    const rowDiv = document.createElement("div");
    rowDiv.className = "board-row";
    for (let c = 0; c < 14; c++) {
      const char = riga[c - padLeft] || " ";
      const isLettera = /[A-Z]/.test(char);
      const visibile = isLettera && lettereIndovinate.includes(char);
      const cell = document.createElement("div");
      cell.className = "tile " + (!isLettera ? "tile-empty" : visibile ? "tile-revealed" : "tile-hidden");
      cell.textContent = visibile ? char : "";
      rowDiv.appendChild(cell);
    }
    tabEl.appendChild(rowDiv);
  });

  document.getElementById("podio").innerHTML = giocatori.map((g, i) => `
    <div class="player-card ${turno === i ? "active" : ""}">
      <div class="p-name">${g.nome}</div>
      <div class="p-manche">${g.manche}€</div>
      <div class="p-totale">Totale: ${g.totale}€</div>
      ${g.haAuto ? `<div class="car-badge">🚗 CHIAVE AUTO</div>` : ""}
    </div>
  `).join("");

  const isFinale = mancheCorrente === 3;
  document.getElementById("btnGira").disabled = statoTurno !== "GIRA";
  document.getElementById("btnGira").style.display = isFinale ? "none" : "inline-block";
  document.getElementById("btnRisolvi").style.display =
    (statoTurno === "VITTORIA" || statoTurno === "FINALE_SCELTA") ? "none" : "inline-block";
  document.getElementById("btnProssima").style.display =
    (!isFinale && statoTurno === "VITTORIA") ? "inline-block" : "none";
  document.getElementById("btnProssima").textContent =
    mancheCorrente === 2 ? "VAI AL ROUND FINALE" : "PROSSIMA MANCHE";

  document.getElementById("labelCons").textContent =
    isFinale ? `Scegli 3 Consonanti (${finaleConsScelte}/3)` : "Consonanti";
  document.getElementById("labelVoc").textContent =
    isFinale ? `Scegli 1 Vocale Gratis (${finaleVocScelta ? 1 : 0}/1)` : "Vocali (Costo: 250€)";

  document.getElementById("consonanti").innerHTML = CONSONANTI.map(c => {
    const dis = isFinale
      ? (statoTurno !== "FINALE_SCELTA" || finaleConsScelte >= 3 || lettereIndovinate.includes(c))
      : (statoTurno !== "CONSONANTE" || lettereIndovinate.includes(c));
    return `<button class="key-btn key-cons" onclick="scegliConsonante('${c}')" ${dis ? "disabled" : ""}>${c}</button>`;
  }).join("");

  document.getElementById("vocali").innerHTML = VOCALI.map(v => {
    const dis = isFinale
      ? (statoTurno !== "FINALE_SCELTA" || finaleVocScelta || lettereIndovinate.includes(v))
      : (statoTurno !== "GIRA" || lettereIndovinate.includes(v) || giocatori[turno].manche < COSTO_VOCALE);
    return `<button class="key-btn key-voc" onclick="compraVocale('${v}')" ${dis ? "disabled" : ""}>${v}</button>`;
  }).join("");
}

function setMsg(txt) {
  document.getElementById("messaggio").textContent = txt;
}

function passaTurno() {
  turno = (turno + 1) % giocatori.length;
  statoTurno = "GIRA";
  premioSpicchio = null;
  setMsg(`Tocca a ${giocatori[turno].nome}: gira la ruota!`);
  aggiornaUI();
}

function giraRuota() {
  if (isSpinning || statoTurno !== "GIRA") return;
  initAudio();
  isSpinning = true;
  setMsg("La ruota gira...");
  let velocita = Math.random() * 0.25 + 0.38;
  const attrito = 0.985;
  let ultimoSpicchio = -1;

  function anima() {
    angolo += velocita;
    velocita *= attrito;
    disegnaRuota();

    const arc = (2 * Math.PI) / SPICCHI.length;
    const normAngle = (1.5 * Math.PI - (angolo % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    const idx = Math.floor(normAngle / arc);
    if (idx !== ultimoSpicchio) {
      playSound("tick");
      ultimoSpicchio = idx;
    }

    if (velocita > 0.002) {
      requestAnimationFrame(anima);
    } else {
      isSpinning = false;
      const res = SPICCHI[idx];
      if (res.value === "BANCAROTTA") {
        playSound("errore");
        setMsg(`BANCAROTTA! ${giocatori[turno].nome} perde soldi di manche e Auto!`);
        giocatori[turno].manche = 0;
        giocatori[turno].haAuto = false;
        aggiornaUI();
        setTimeout(passaTurno, 1600);
      } else if (res.value === "PASSA") {
        playSound("errore");
        setMsg("PASSA! Il turno passa al concorrente successivo.");
        setTimeout(passaTurno, 1400);
      } else {
        premioSpicchio = res.value;
        statoTurno = "CONSONANTE";
        setMsg(res.value === "AUTO"
          ? "🚗 SPICCHIO AUTO! Indovina una consonante per la chiave!"
          : `${res.label}! Scegli una consonante.`);
        aggiornaUI();
      }
    }
  }
  requestAnimationFrame(anima);
}
function scegliConsonante(lettera) {
  if (mancheCorrente === 3) {
    if (statoTurno !== "FINALE_SCELTA" || finaleConsScelte >= 3 || lettereIndovinate.includes(lettera)) return;
    lettereIndovinate.push(lettera);
    finaleConsScelte++;
    playSound("ding");
    controllaFineSceltaFinale();
    return;
  }

  if (statoTurno !== "CONSONANTE" || lettereIndovinate.includes(lettera)) return;
  lettereIndovinate.push(lettera);
  const occ = getFraseAttuale().testo.split("").filter(c => c === lettera).length;

  if (occ > 0) {
    playSound("ding");
    if (premioSpicchio === "AUTO") {
      giocatori[turno].haAuto = true;
      giocatori[turno].manche += 500 * occ;
      setMsg(`🚗 PRESA LA CHIAVE AUTO + ${500 * occ}€! Gira, compra vocale o risolvi.`);
    } else {
      const guadagno = occ * premioSpicchio;
      giocatori[turno].manche += guadagno;
      setMsg(`Ci sono ${occ} "${lettera}"! Hai guadagnato ${guadagno}€.`);
    }
    statoTurno = "GIRA";
    aggiornaUI();
  } else {
    playSound("errore");
    setMsg(`Nessuna "${lettera}" nel tabellone!`);
    aggiornaUI();
    setTimeout(passaTurno, 1200);
  }
}

function compraVocale(vocale) {
  if (mancheCorrente === 3) {
    if (statoTurno !== "FINALE_SCELTA" || finaleVocScelta || lettereIndovinate.includes(vocale)) return;
    lettereIndovinate.push(vocale);
    finaleVocScelta = true;
    playSound("ding");
    controllaFineSceltaFinale();
    return;
  }

  if (statoTurno !== "GIRA" || lettereIndovinate.includes(vocale) || giocatori[turno].manche < COSTO_VOCALE) return;
  giocatori[turno].manche -= COSTO_VOCALE;
  lettereIndovinate.push(vocale);
  const occ = getFraseAttuale().testo.split("").filter(c => c === vocale).length;

  if (occ > 0) {
    playSound("ding");
    setMsg(`Trovate ${occ} "${vocale}"!`);
    aggiornaUI();
  } else {
    playSound("errore");
    setMsg(`Nessuna "${vocale}"!`);
    aggiornaUI();
    setTimeout(passaTurno, 1200);
  }
}

function controllaFineSceltaFinale() {
  aggiornaUI();
  if (finaleConsScelte === 3 && finaleVocScelta) {
    statoTurno = "FINALE_TIMER";
    aggiornaUI();
    tempoRimasto = 15;
    setMsg(`⏱️ HAI 15 SECONDI PER RISOLVERE! Tempo: ${tempoRimasto}s`);
    timerInterval = setInterval(() => {
      tempoRimasto--;
      if (tempoRimasto > 0) {
        setMsg(`⏱️ CLICCA SU "RISOLVI" E SCRIVI LA FRASE! Tempo: ${tempoRimasto}s`);
      } else {
        clearInterval(timerInterval);
        chiudiModale();
        playSound("errore");
        lettereIndovinate = frasiPartita.finale.testo.split("");
        aggiornaUI();
        mostraFinale(false);
      }
    }, 1000);
  }
}

function apriModale() {
  document.getElementById("modale").style.display = "flex";
  document.getElementById("inputSoluzione").focus();
}

function chiudiModale() {
  document.getElementById("modale").style.display = "none";
}

function verificaSoluzione(e) {
  e.preventDefault();
  chiudiModale();
  const input = document.getElementById("inputSoluzione");
  const corretta = input.value.trim().toUpperCase() === getFraseAttuale().testo;
  input.value = "";

  if (mancheCorrente === 3) {
    clearInterval(timerInterval);
    lettereIndovinate = FRASE_FINALE.testo.split("");
    aggiornaUI();
    if (corretta) {
      playSound("vittoria");
      mostraFinale(true);
    } else {
      playSound("errore");
      mostraFinale(false);
    }
    return;
  }

  if (corretta) {
    playSound("vittoria");
    lettereIndovinate = getFraseAttuale().testo.split("");
    giocatori = giocatori.map((g, i) =>
      i === turno ? { ...g, totale: g.totale + Math.max(g.manche, 1000), manche: 0 } : { ...g, manche: 0 }
    );
    statoTurno = "VITTORIA";
    setMsg(`ESATTO! ${giocatori[turno].nome} vince la manche!`);
    aggiornaUI();
  } else {
    playSound("errore");
    setMsg("Soluzione errata! Passa il turno.");
    setTimeout(passaTurno, 1200);
  }
}

function prossimaManche() {
  mancheCorrente++;
  if (mancheCorrente < 3) {
    lettereIndovinate = [];
    statoTurno = "GIRA";
    setMsg(`Manche ${mancheCorrente + 1}! Tocca a ${giocatori[turno].nome}.`);
    aggiornaUI();
  } else {
    let maxTot = -1;
    giocatori.forEach((g, idx) => {
      if (g.totale > maxTot) { maxTot = g.totale; turno = idx; }
    });
    lettereIndovinate = ["R", "S", "T", "L", "N", "E"];
    statoTurno = "FINALE_SCELTA";
    setMsg(`🏆 CAMPIONE: ${giocatori[turno].nome}! Scegli 3 consonanti e 1 vocale!`);
    aggiornaUI();
  }
}

function mostraFinale(vinto) {
  const campione = giocatori[turno];
  document.getElementById("modaleBuste").style.display = "flex";
  if (!vinto) {
    document.getElementById("titoloFinale").textContent = "TEMPO SCADUTO / ERRORE!";
    document.getElementById("descFinale").textContent =
      `${campione.nome} non risolve il finale, ma vince i ${campione.totale}€ accumulati!`;
    document.getElementById("contenitoreBuste").style.display = "none";
    document.getElementById("btnNuovaPartita").style.display = "block";
  } else {
    document.getElementById("titoloFinale").textContent = `🎉 GRANDE ${campione.nome.toUpperCase()}!`;
    document.getElementById("descFinale").textContent = campione.haAuto
      ? "Hai già la 🚗 CHIAVE AUTO! Scegli una busta per il premio extra:"
      : "Scegli una delle 3 buste finali per scoprire cosa hai vinto!";
  }
}

function apriBusta(idx) {
  const premi = ["🚗 AUTOMOBILE NUOVA!", "💰 50.000 EURO!", "💰 100.000 EURO!"];
  premi.sort(() => Math.random() - 0.5);
  const campione = giocatori[turno];
  const premioBusta = campione.haAuto && premi[idx].includes("AUTO")
    ? "💰 50.000 EURO EXTRA!" : premi[idx];
  playSound("vittoria");
  document.getElementById("contenitoreBuste").style.display = "none";
  document.getElementById("descFinale").innerHTML =
    `Nella busta c'era:<br><br><strong style="font-size:1.4rem;color:#fbbf24;">${premioBusta}</strong><br><br>` +
    `Totale vinto: <strong>${campione.totale}€</strong> ${campione.haAuto ? "+ 🚗 AUTOMOBILE" : ""}`;
  document.getElementById("btnNuovaPartita").style.display = "block";
}
