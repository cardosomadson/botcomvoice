import { chat } from "./core/ollama.js";
import { router } from "./core/router.js";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("🤖 Jarvis iniciado. Digite 'sair' para encerrar.\n");

const ask = () => {
  rl.question("Você: ", async (input) => {
    if (input.toLowerCase() === "sair") {
      console.log("Jarvis: Até logo!");
      rl.close();
      return;
    }

    const agent = router(input);
    const response = await chat(input, agent);
    console.log(`\nJarvis (${agent}): ${response}\n`);
    ask();
  });
};

ask();