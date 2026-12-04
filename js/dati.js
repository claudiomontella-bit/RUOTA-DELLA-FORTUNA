const FRASI_MANCHE = [
  { categoria: "PROVERBI ITALIANI", testo: "CHI DORME NON PIGLIA PESCI" },
  { categoria: "CUCINA ITALIANA", testo: "SPAGHETTI ALLA CARBONARA CON GUANCIALE" },
  { categoria: "MODI DI DIRE", testo: "TUTTE LE STRADE PORTANO A ROMA" }
];

const FRASE_FINALE = {
  categoria: "LA RUOTA DELLE MERAVIGLIE",
  testo: "LA FORTUNA AIUTA GLI AUDACI"
};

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
