const urlParams = new URLSearchParams(window.location.search);
const roomParam = urlParams.get("room");
const isPlayer = Boolean(roomParam);

const BROKER_URL = "wss://" + "broker.emqx.io:8084/mqtt";
const mioClientId = "CLI-" + Math.random().toString(36).substring(2, 8).toUpperCase();

let client = null;
let connesso = false;
let codiceStanza = "";
let topicHost = "";
let richiesteInArrivo = [];
let connessioniGiocatori = [];
let mioSlot = -1;

function creaCanaleClient(clientIdTarget) {
  return {
    send: (msg) => {
      if (client && connesso) {
        client.publish(`ruota-tv/${roomParam || codiceStanza}/client/${clientIdTarget}`, JSON.stringify(msg));
      }
    }
  };
}

function avviaRete() {
  if (!isPlayer) {
    codiceStanza = "RUOTA-" + Math.random().toString(36).substring(2, 6).toUpperCase();
    const linkIngresso = `${window.location.origin}${window.location.pathname}?room=${codiceStanza}`;
    document.getElementById("qrImg").src =
      "https://" + "quickchart.io/qr?size=160&text=" + encodeURIComponent(linkIngresso);
    document.getElementById("roomCodeText").innerHTML =
      `STANZA: <strong>${codiceStanza}</strong><br><span id="statoRete" style="color:#d97706;">⏳ Connessione server...</span>`;

    connettiBrokerHost();
  } else {
    document.getElementById("lobbyHost").classList.add("hidden");
    document.getElementById("lobbyPlayer").classList.remove("hidden");
    const btn = document.getElementById("btnChiediEntrata");
    btn.disabled = true;
    btn.textContent = "CONNESSIONE ALLO STUDIO...";
    connettiBrokerPlayer();
  }
}

function connettiBrokerHost() {
  if (typeof mqtt === "undefined") {
    setTimeout(connettiBrokerHost, 250);
    return;
  }
  topicHost = `ruota-tv/${codiceStanza}/host`;
  client = mqtt.connect(BROKER_URL, { clientId: mioClientId });

  client.on("connect", () => {
    connesso = true;
    client.subscribe(topicHost);
    const st = document.getElementById("statoRete");
    if (st) {
      st.style.color = "#059669";
      st.textContent = "🟢 STUDIO ONLINE — Pronto!";
    }
  });

  client.on("error", (err) => {
    const st = document.getElementById("statoRete");
    if (st) {
      st.style.color = "#dc2626";
      st.textContent = "❌ Errore rete: " + err.message;
    }
  });

  client.on("message", (topic, payload) => {
    const data = JSON.parse(payload.toString());
    if (data.type === "JOIN_REQUEST") {
      if (!richiesteInArrivo.some(r => r.clientId === data.clientId)) {
        richiesteInArrivo.push({
          clientId: data.clientId,
          conn: creaCanaleClient(data.clientId),
          nome: data.nome
        });
        aggiornaListaRegia();
      }
    } else if (data.type === "PLAYER_ACTION") {
      gestisciAzioneRemota(data.slot, data.action, data.payload);
    }
  });
}

function connettiBrokerPlayer() {
  if (typeof mqtt === "undefined") {
    setTimeout(connettiBrokerPlayer, 250);
    return;
  }
  topicHost = `ruota-tv/${roomParam}/host`;
  const mioTopic = `ruota-tv/${roomParam}/client/${mioClientId}`;
  client = mqtt.connect(BROKER_URL, { clientId: mioClientId });

  client.on("connect", () => {
    connesso = true;
    client.subscribe(mioTopic);
    const btn = document.getElementById("btnChiediEntrata");
    btn.disabled = false;
    btn.textContent = "CHIEDI DI ENTRARE";
  });

  client.on("message", (topic, payload) => {
    const data = JSON.parse(payload.toString());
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
  if (!connesso) return;
  const nome = document.getElementById("playerNameInput").value.trim() || "Concorrente";
  document.getElementById("btnChiediEntrata").disabled = true;
  document.getElementById("playerJoinDesc").textContent = "⏳ Richiesta inviata! Attendi il conduttore...";
  client.publish(topicHost, JSON.stringify({
    type: "JOIN_REQUEST",
    clientId: mioClientId,
    nome
  }));
}

function inviaAzione(action, payload = null) {
  if (connesso) {
    client.publish(topicHost, JSON.stringify({
      type: "PLAYER_ACTION",
      slot: mioSlot,
      action,
      payload
    }));
  }
}
