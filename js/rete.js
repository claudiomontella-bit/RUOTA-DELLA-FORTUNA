const urlParams = new URLSearchParams(window.location.search);
const roomParam = urlParams.get("room");
const isPlayer = Boolean(roomParam);

let peer = null;
let hostConn = null;
let richiesteInArrivo = [];
let connessioniGiocatori = [];
let mioSlot = -1;

function avviaRete() {
  if (typeof Peer === "undefined") {
    document.getElementById("roomCodeText").textContent =
      "Errore: libreria rete non caricata. Ricarica la pagina.";
    return;
  }

  if (!isPlayer) {
    const codice = "RUOTA-" + Math.random().toString(36).substring(2, 6).toUpperCase();
    peer = new Peer(codice, { debug: 1 });

    peer.on("open", (id) => {
      const linkIngresso = `${window.location.origin}${window.location.pathname}?room=${id}`;
      document.getElementById("qrImg").src =
      "https://" + "quickchart.io/qr?size=160&text=" + encodeURIComponent(linkIngresso);
      document.getElementById("roomCodeText").innerHTML =
        `STANZA: <strong>${id}</strong><br><small style="font-weight:400;">${linkIngresso}</small>`;
    });

    peer.on("error", (err) => {
      document.getElementById("roomCodeText").textContent =
        "Errore connessione: " + err.type + " (ricarica)";
    });

    peer.on("connection", (conn) => {
      conn.on("data", (data) => {
        if (data.type === "JOIN_REQUEST") {
          richiesteInArrivo.push({ conn, nome: data.nome });
          aggiornaListaRegia();
        } else if (data.type === "PLAYER_ACTION") {
          gestisciAzioneRemota(data.slot, data.action, data.payload);
        }
      });
    });
  } else {
    document.getElementById("lobbyHost").classList.add("hidden");
    document.getElementById("lobbyPlayer").classList.remove("hidden");
    peer = new Peer();
  }
}

function aggiornaListaRegia() {
  const reqBox = document.getElementById("listaRichieste");
  if (richiesteInArrivo.length === 0) {
    reqBox.innerHTML = "Nessuna richiesta in attesa...";
  } else {
    reqBox.innerHTML = richiesteInArrivo.map((r, i) => `
      <div class="req-item">
        <span>👤 ${r.nome}</span>
        <div class="req-btns">
          <button class="btn-mini btn-solve" onclick="accettaGiocatore(${i})">ACCETTA</button>
          <button class="btn-mini btn-gray" onclick="rifiutaGiocatore(${i})">NO</button>
        </div>
      </div>
    `).join("");
  }

  const accBox = document.getElementById("listaAccettati");
  if (connessioniGiocatori.length === 0) {
    accBox.innerHTML = "Nessun concorrente accettato";
  } else {
    accBox.innerHTML = connessioniGiocatori.map((g, i) => `
      <div class="req-item"><span>✅ Postazione ${i + 1}: ${g.nome}</span></div>
    `).join("");
  }

  const btn = document.getElementById("btnAvviaRegia");
  btn.disabled = connessioniGiocatori.length === 0;
  btn.textContent = `INIZIA LA PUNTATA (${connessioniGiocatori.length}/3)`;
}

function accettaGiocatore(idx) {
  if (connessioniGiocatori.length >= 3) return;
  const req = richiesteInArrivo.splice(idx, 1)[0];
  const slot = connessioniGiocatori.length;
  connessioniGiocatori.push({ conn: req.conn, nome: req.nome, slot });
  req.conn.send({ type: "JOIN_ACCEPTED", slot, nome: req.nome });
  aggiornaListaRegia();
}

function rifiutaGiocatore(idx) {
  const req = richiesteInArrivo.splice(idx, 1)[0];
  req.conn.send({ type: "JOIN_REJECTED" });
  aggiornaListaRegia();
}

function inviaRichiestaIngresso() {
  const nome = document.getElementById("playerNameInput").value.trim() || "Concorrente";
  document.getElementById("btnChiediEntrata").disabled = true;
  document.getElementById("playerJoinDesc").textContent = "⏳ Richiesta inviata! Attendi il conduttore...";

  hostConn = peer.connect(roomParam);
  hostConn.on("open", () => {
    hostConn.send({ type: "JOIN_REQUEST", nome });
  });
  hostConn.on("data", (data) => {
    if (data.type === "JOIN_ACCEPTED") {
      mioSlot = data.slot;
      document.getElementById("lobbyPlayer").classList.add("hidden");
      document.getElementById("playerScreen").classList.remove("hidden");
      document.getElementById("remName").textContent = `${data.nome} (Postazione ${mioSlot + 1})`;
      document.getElementById("remMsg").textContent = "✅ Accettato in studio! Attendi l'inizio...";
    } else if (data.type === "JOIN_REJECTED") {
      document.getElementById("playerJoinDesc").textContent = "❌ Richiesta rifiutata dalla regia.";
    } else if (data.type === "STATE_UPDATE") {
      aggiornaSchermoTelefono(data.state);
    }
  });
}

function inviaAzione(action, payload = null) {
  if (hostConn) {
    hostConn.send({ type: "PLAYER_ACTION", slot: mioSlot, action, payload });
  }
}
