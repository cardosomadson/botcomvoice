import express from "express";
import { chat } from "./core/ollama.js";
import { router } from "./core/router.js";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const app = express();
const __dirname = dirname(fileURLToPath(import.meta.url));

app.use(express.json());
app.use(express.static(join(__dirname, "interface/web")));

app.post("/chat", async (req, res) => {
  const { message } = req.body;
  const agent = router(message);
  const response = await chat(message, agent);
  res.json({ response, agent });
});

app.listen(3000, () => {
  console.log("🤖 Jarvis rodando em http://localhost:3000");
});