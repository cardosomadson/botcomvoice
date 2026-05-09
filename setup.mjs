import { writeFileSync, mkdirSync } from "fs";

mkdirSync("interface/web", { recursive: true });

writeFileSync("interface/web/index.html", `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Jarvis</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: #0a0a0f; color: #e0e0e0; font-family: 'Segoe UI', sans-serif; height: 100vh; display: flex; flex-direction: column; align-items: center; }
    header { width: 100%; padding: 20px; text-align: center; border-bottom: 1px solid #1a1a2e; }
    header h1 { font-size: 2rem; color: #00d4ff; letter-spacing: 8px; text-transform: uppercase; }
    header p { color: #555; font-size: 0.8rem; letter-spacing: 2px; }
    #chat { flex: 1; width: 100%; max-width: 800px; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
    .msg { padding: 12px 18px; border-radius: 12px; max-width: 75%; line-height: 1.6; font-size: 0.95rem; }
    .msg.user { background: #1a1a2e; border: 1px solid #00d4ff33; align-self: flex-end; color: #00d4ff; }
    .msg.jarvis { background: #111118; border: 1px solid #ffffff11; align-self: flex-start; }
    .msg .badge { font-size: 0.7rem; color: #555; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 1px; }
    .badge.fitness { color: #00ff88; }
    .badge.automation { color: #ffaa00; }
    .badge.general { color: #00d4ff; }
    #input-area { width: 100%; max-width: 800px; padding: 16px; display: flex; gap: 10px; align-items: center; }
    #input { flex: 1; background: #111118; border: 1px solid #ffffff22; border-radius: 10px; padding: 14px 18px; color: #e0e0e0; font-size: 1rem; outline: none; transition: border 0.2s; }
    #input:focus { border-color: #00d4ff55; }
    button { background: #00d4ff22; border: 1px solid #00d4ff55; color: #00d4ff; border-radius: 10px; padding: 14px 18px; cursor: pointer; font-size: 1.2rem; transition: background 0.2s; }
    button:hover { background: #00d4ff44; }
    #mic-btn.recording { background: #ff004422; border-color: #ff0044; color: #ff0044; animation: pulse 1s infinite; }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
  </style>
</head>
<body>
<header>
  <h1>⚡ Jarvis</h1>
  <p>Assistente Pessoal com IA Local</p>
</header>
<div id="chat">
  <div class="msg jarvis">
    <div class="badge general">Jarvis</div>
    Olá! Sou o Jarvis, seu assistente pessoal. Posso te ajudar com treinos, nutrição, notas e automações. Como posso te ajudar?
  </div>
</div>
<div id="input-area">
  <input id="input" type="text" placeholder="Digite ou use o microfone..." />
  <button id="mic-btn" title="Microfone">🎙️</button>
  <button id="send-btn" title="Enviar">➤</button>
</div>
<script>
  const chatEl = document.getElementById("chat");
  const inputEl = document.getElementById("input");
  const micBtn = document.getElementById("mic-btn");
  const sendBtn = document.getElementById("send-btn");

  function addMsg(text, type, agent = "general") {
    const div = document.createElement("div");
    div.className = "msg " + type;
    if (type === "jarvis") {
      div.innerHTML = '<div class="badge ' + agent + '">' + agent + '</div>' + text;
    } else {
      div.textContent = text;
    }
    chatEl.appendChild(div);
    chatEl.scrollTop = chatEl.scrollHeight;
    return div;
  }

  async function sendMessage(text) {
    if (!text.trim()) return;
    addMsg(text, "user");
    inputEl.value = "";
    const typing = addMsg("Pensando...", "jarvis");
    try {
      const res = await fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      typing.innerHTML = '<div class="badge ' + data.agent + '">' + data.agent + '</div>' + data.response;
    } catch {
      typing.innerHTML = '<div class="badge general">erro</div>Não consegui conectar ao Jarvis.';
    }
  }

  sendBtn.addEventListener("click", () => sendMessage(inputEl.value));
  inputEl.addEventListener("keydown", e => { if (e.key === "Enter") sendMessage(inputEl.value); });

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    const rec = new SpeechRecognition();
    rec.lang = "pt-BR";
    rec.continuous = false;
    rec.interimResults = false;
    let recording = false;
    micBtn.addEventListener("click", () => {
      if (!recording) { rec.start(); micBtn.classList.add("recording"); micBtn.textContent = "⏹️"; recording = true; }
      else { rec.stop(); }
    });
    rec.onresult = e => { const text = e.results[0][0].transcript; inputEl.value = text; sendMessage(text); };
    rec.onend = () => { micBtn.classList.remove("recording"); micBtn.textContent = "🎙️"; recording = false; };
  } else {
    micBtn.disabled = true;
  }
</script>
</body>
</html>`);

console.log("✅ interface/web/index.html criado!");