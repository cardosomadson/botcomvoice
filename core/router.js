
const fitnessKeywords = ['treino','exercício','academia','musculação','proteína','dieta','calorias','macros','supino','agachamento','série','repetição','músculo','hipertrofia','cardio','peso'];
const automationKeywords = ['lembrete','nota','anota','salva','arquivo','abre','agenda','tarefa','lista','alarme','quando','amanhã','hoje','organiza','cria','deleta','mostra'];

export function router(message) {
  const lower = message.toLowerCase();
  const fitnessScore = fitnessKeywords.filter(k => lower.includes(k)).length;
  const autoScore = automationKeywords.filter(k => lower.includes(k)).length;
  if (fitnessScore > autoScore && fitnessScore > 0) return 'fitness';
  if (autoScore > fitnessScore && autoScore > 0) return 'automation';
  return 'general';
}
