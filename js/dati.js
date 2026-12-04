const FRASI_MANCHE = [
  { categoria: "PROVERBI", testo: "CHI DORME NON PIGLIA PESCI" },
  { categoria: "CUCINA", testo: "SPAGHETTI ALLA CARBONARA CON GUANCIALE" },
  { categoria: "MODI DI DIRE", testo: "TUTTE LE STRADE PORTANO A ROMA" },
  { categoria: "PROVERBI", testo: "TRA I DUE LITIGANTI IL TERZO GODE" },
  { categoria: "CINEMA", testo: "LA VITA E BELLA DI ROBERTO BENIGNI" },
  { categoria: "GEOGRAFIA", testo: "IL COLOSSEO E IL SIMBOLO DI ROMA" },
  { categoria: "CUCINA", testo: "PIZZA MARGHERITA CON MOZZARELLA DI BUFALA" },
  { categoria: "PROVERBI", testo: "NON TUTTO IL MALE VIENE PER NUOCERE" },
  { categoria: "MUSICA", testo: "NEL BLU DIPINTO DI BLU DI MODUGNO" },
  { categoria: "MODI DI DIRE", testo: "PRENDERE DUE PICCIONI CON UNA FAVA" },
  { categoria: "SPORT", testo: "LA NAZIONALE ITALIANA DI CALCIO AZZURRA" },
  { categoria: "PROVERBI", testo: "IL MATTINO HA L ORO IN BOCCA" },
  { categoria: "VIAGGI", testo: "GONDOLA SUL CANAL GRANDE A VENEZIA" },
  { categoria: "CUCINA", testo: "TIRAMISU FATTO IN CASA CON MASCARPONE" },
  { categoria: "MODI DI DIRE", testo: "AVERE LA BOTTE PIENA E LA MOGLIE UBRIACA" },
  { categoria: "NATURA", testo: "IL SOLE SORGE AD EST E TRAMONTA AD OVEST" },
  { categoria: "PROVERBI", testo: "CHI TROVA UN AMICO TROVA UN TESORO" },
  { categoria: "CULTURA", testo: "LA DIVINA COMMEDIA DI DANTE ALIGHIERI" },
  { categoria: "CUCINA", testo: "LASAGNE AL FORNO CON RAGU ALLA BOLOGNESE" },
  { categoria: "MODI DI DIRE", testo: "ESSERE AL SETTIMO CIELO DALLA GIOIA" },
  { categoria: "GEOGRAFIA", testo: "LA TORRE PENDENTE IN PIAZZA DEI MIRACOLI" },
  { categoria: "PROVERBI", testo: "RIDE BENE CHI RIDE ULTIMO" },
  { categoria: "ANIMALI", testo: "IL CANE E IL MIGLIORE AMICO DELL UOMO" },
  { categoria: "CINEMA", testo: "NUOVO CINEMA PARADISO DI TORNATORE" },
  { categoria: "MODI DI DIRE", testo: "ROMPERE IL GHIACCIO IN COMPAGNIA" },
  { categoria: "PROVERBI", testo: "L ABITO NON FA IL MONACO" },
  { categoria: "CUCINA", testo: "RISOTTO ALLA MILANESE CON ZAFFERANO" },
  { categoria: "SPORT", testo: "IL GIRO D ITALIA IN BICICLETTA" },
  { categoria: "MODI DI DIRE", testo: "TAGLIARE LA TESTA AL TORO" },
  { categoria: "ARTE", testo: "LA GIOCONDA DI LEONARDO DA VINCI" },
  { categoria: "PROVERBI", testo: "OGNI LASCIATA E PERSA" },
  { categoria: "CUCINA", testo: "PARMIGIANA DI MELANZANE AL FORNO" },
  { categoria: "VIAGGI", testo: "LE SPIAGGE CRISTALLINE DELLA SARDEGNA" },
  { categoria: "MODI DI DIRE", testo: "METTERE I PUNTINI SULLE I" },
  { categoria: "PROVERBI", testo: "A CAVAL DONATO NON SI GUARDA IN BOCCA" },
  { categoria: "MUSICA", testo: "IL FESTIVAL DELLA CANZONE DI SANREMO" },
  { categoria: "CUCINA", testo: "GELATO ARTIGIANALE AL PISTACCHIO" },
  { categoria: "MODI DI DIRE", testo: "NON VEDERE L ORA DI PARTIRE" },
  { categoria: "PROVERBI", testo: "CHI VA PIANO VA SANO E VA LONTANO" },
  { categoria: "GEOGRAFIA", testo: "IL VULCANO ETNA IN SICILIA" },
  { categoria: "MODI DI DIRE", testo: "CADERE DALLA PADELLA ALLA BRACE" },
  { categoria: "CUCINA", testo: "TROFIE AL PESTO ALLA GENOVESE" },
  { categoria: "PROVERBI", testo: "OCCHIO NON VEDE CUORE NON DUOLE" },
  { categoria: "SPORT", testo: "LA FERRARI ROSSA DI FORMULA UNO" },
  { categoria: "MODI DI DIRE", testo: "FARE DI TUTTA L ERBA UN FASCIO" }
];

const FRASI_FINALI = [
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "LA FORTUNA AIUTA GLI AUDACI" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "VOLERE E POTERE" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "DOLCE FAR NIENTE" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "IN BOCCA AL LUPO" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "UN FULMINE A CIEL SERENO" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "TUTTO E BENE QUEL CHE FINISCE BENE" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "IL TEMPO E DENARO" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "COLPIRE NEL SEGNO" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "SOGNARE AD OCCHI APERTI" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "UNA GOCCIA NELL OCEANO" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "ALZARE IL GOMITO" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "ACQUA IN BOCCA" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "TOCCARE IL CIELO CON UN DITO" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "UN MONDO DI OPPORTUNITA" },
  { categoria: "RUOTA DELLE MERAVIGLIE", testo: "LA CILIEGINA SULLA TORTA" }
];
const SPICCHI = [
  { label: "500€", value: 500, color: "#dc2626", text: "#fff" },
  { label: "300€", value: 300, color: "#f59e0b", text: "#000" },
  { label: "BANCAROTTA", value: "BANCAROTTA", color: "#111827", text: "#fff" },
  { label: "🚗 AUTO", value: "AUTO", color: "#eab308", text: "#000" },
  { label: "1000€", value: 1000, color: "#059669", text: "#fff" },
  { label: "PASSA", value: "PASSA", color: "#f8fafc", text: "#000" },
  { label: "700€", value: 700, color: "#2563eb", text: "#fff" },
  { label: "400€", value: 400, color: "#38bdf8", text: "#000" },
  { label: "1500€", value: 1500, color: "#7c3aed", text: "#fff" },
  { label: "350€", value: 350, color: "#db2777", text: "#fff" },
  { label: "PASSA", value: "PASSA", color: "#f8fafc", text: "#000" },
  { label: "600€", value: 600, color: "#0d9488", text: "#fff" }
];

const CONSONANTI = "BCDFGLMNPQRSTVZ".split("");
const VOCALI = "AEIOU".split("");
const COSTO_VOCALE = 250;

function pescaSenzaRipetizioni(lista, chiaveStorage, quante) {
  let usate = JSON.parse(localStorage.getItem(chiaveStorage) || "[]");
  let disponibili = lista.map((_, i) => i).filter(i => !usate.includes(i));
  if (disponibili.length < quante) {
    usate = [];
    disponibili = lista.map((_, i) => i);
  }
  disponibili.sort(() => Math.random() - 0.5);
  const scelte = disponibili.slice(0, quante);
  localStorage.setItem(chiaveStorage, JSON.stringify([...usate, ...scelte]));
  return scelte.map(i => lista[i]);
}

function estraiFrasiPartita() {
  return {
    manche: pescaSenzaRipetizioni(FRASI_MANCHE, "ruota_usate_m", 3),
    finale: pescaSenzaRipetizioni(FRASI_FINALI, "ruota_usate_f", 1)[0]
  };
}

let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
}

function playSound(tipo) {
  try {
    initAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;

    if (tipo === "tick") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(750, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.035);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      osc.start(now);
      osc.stop(now + 0.035);
    } else if (tipo === "ding") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, now);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (tipo === "errore") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(140, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (tipo === "vittoria") {
      [523, 659, 784, 1046].forEach((freq, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(freq, now + idx * 0.12);
        g.gain.setValueAtTime(0.2, now + idx * 0.12);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.35);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(now + idx * 0.12);
        o.stop(now + idx * 0.12 + 0.35);
      });
    }
  } catch (e) {}
}
let puntataIniziata = false;
const siglaAudio = new Audio("audio/sigla.mp3");
siglaAudio.loop = true;

function avviaSigla() {
  if (typeof isPlayer !== "undefined" && isPlayer) return;
  siglaAudio.play().catch(() => {
    document.addEventListener("click", () => {
      if (!puntataIniziata) siglaAudio.play().catch(() => {});
    }, { once: true });
  });
}

function fermaSigla() {
  puntataIniziata = true;
  siglaAudio.pause();
  siglaAudio.currentTime = 0;
}

window.addEventListener("load", avviaSigla);
