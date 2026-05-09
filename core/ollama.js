import { fitnessPrompt } from "../agents/fitness/prompt.js";
import { automationPrompt } from "../agents/automation/prompt.js";

const OLLAMA_URL = "http://localhost:11434/api/chat";
const MODEL = "llama3.2";

const systemPrompts = {
  fitness: fitnessPrompt,
  automation: automationPrompt,
  general: "Você é o Jarvis, um assistente pessoal inteligente. Responda sempre em português.",
};

const histories = { fitness: [], automation: [], general: [] };

export async function chat(userMessage, agent = "general") {
  const history = histories[agent];
  history.push({ role: "user", content: userMessage });

  const res = await fetch(OLLAMA_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: systemPrompts[agent] },
        ...history,
      ],
      stream: false,
    }),
  });

  const data = await res.json();
  const reply = data.message.content;
  history.push({ role: "assistant", content: reply });
  return reply;
}