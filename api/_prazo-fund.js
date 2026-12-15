/* Encerramento de turmas do Ensino Fundamental (acesso dos alunos às atividades).
   TODAS as turmas (6º ao 9º ano) fechadas para os alunos em 15/12/2026, a pedido do professor.
   Para reabrir uma turma, apague a linha dela em ENCERRADAS (ou use uma data futura em ms, horário de Brasília). */
const ENCERRADAS = {
  '6A': 0, '6B': 0, '6C': 0,
  '7A': 0, '7B': 0, '7C': 0,
  '8A': 0, '8B': 0, '8C': 0,
  '9A': 0, '9B': 0, '9C': 0
};
const MENSAGEM = 'Esta atividade foi encerrada. Fale com o seu professor.';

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
