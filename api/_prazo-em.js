/* Encerramento de turmas do Ensino Médio. Horário de Brasília (UTC-3).
   TODAS as turmas fechadas para os alunos em 15/12/2026, a pedido do professor.
   Para reabrir uma turma, apague a linha dela em ENCERRAMENTO (ou use uma data futura em ms). */
const ENCERRAMENTO = {
  '2a-manha': 0,   // 2ª Série A Manhã (Des. Sistemas)
  '2c-noite': 0,   // 2ª Série C Noite
  '3f-noite': 0    // 3ª Série F Noite
};
const MENSAGEM = 'Esta atividade foi encerrada. Fale com o seu professor.';
function bloqueada(turma) {
  const t = ENCERRAMENTO[String(turma || '')];
  return typeof t === 'number' && Date.now() >= t;
}
module.exports = { bloqueada, MENSAGEM };
