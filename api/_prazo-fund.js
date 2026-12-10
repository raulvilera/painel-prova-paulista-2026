/* Encerramento de turmas do Ensino Fundamental (acesso dos alunos às atividades).
   9º Ano A e 9º Ano B: atividades fechadas para os alunos em 10/12/2026.
   Para reabrir uma turma, apague a linha dela em ENCERRADAS (ou use uma data futura em ms, horário de Brasília). */
const ENCERRADAS = {
  '9B': 0    // 9º Ano B: fechada (9º Ano A reaberta em 10/12/2026)
};
const MENSAGEM = 'Esta atividade foi encerrada para o 9º Ano. Fale com o seu professor.';

/* "9º Ano A", "9º ANO B", "9ºA", "9a", "9º Ano A (Wanda)" → "9A" */
function chave(turma) {
  const m = /^\s*(\d)\s*[ºo°]?\s*(?:ano)?\s*([a-z])\b/i.exec(String(turma || ''));
  return m ? m[1] + m[2].toUpperCase() : '';
}
function bloqueada(turma) {
  const t = ENCERRADAS[chave(turma)];
  return typeof t === 'number' && Date.now() >= t;
}
module.exports = { bloqueada, chave, MENSAGEM };
