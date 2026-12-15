/* Atividade de Ciências 8º ano (circuitos elétricos, 4º bimestre): grava as respostas em public.atividade_ciencias_respostas.
   Variáveis na Vercel: SUPABASE_URL, SUPABASE_SERVICE_KEY. O gabarito fica só no servidor. */
const SB = (process.env.SUPABASE_URL || '').replace(/\/$/, ''), KEY = process.env.SUPABASE_SERVICE_KEY || '';
const GABARITO = { 1: 'D', 2: 'C', 3: 'B', 4: 'B', 5: 'B', 6: 'B', 7: 'B' };
const TURMAS = ['8º Ano A', '8º Ano B'];
const ESCOLA = 'E. E. PROFª WANDA MASCAGNI DE SÁ';

function lerCorpo(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch (e) { return null; }
}

module.exports = async function handler(req, res) {
  const PRAZO = require('./_prazo-fund.js');
  if (PRAZO.bloqueada('8º Ano A')) {   // atividades encerradas para os alunos (api/_prazo-fund.js)
    res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store');
    res.statusCode = 403; return res.end(JSON.stringify({ ok: false, erro: PRAZO.MENSAGEM }));
  }
  if (req.query && req.query.fn === 'saresp2-8') return require('./_saresp2-8.js').handler(req, res, SB, KEY);   // Revisão SARESP 2026 · Ciências 8º ano (2ª revisão)
  if (req.query && req.query.fn === 'quiz-tecnologia') return require('./_quiz-tec8.js').handler(req, res, SB, KEY);   // Quiz de Tecnologia 8º ano (grafos)
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  /* Aviso (não bloqueia): GET ?acao=verificar&turma=&nome= → { ja, quando } se o aluno já enviou esta atividade. */
  if (req.method === 'GET' && req.query && req.query.acao === 'verificar') {
    res.setHeader('Cache-Control', 'no-store');
    const turma = String(req.query.turma || ''), nome = String(req.query.nome || '').trim().slice(0, 120);
    if (!TURMAS.includes(turma) || !nome) { res.statusCode = 400; return res.end(JSON.stringify({ ok: false, erro: 'turma ou nome inválidos' })); }
    try {
      const r = await fetch(SB + '/rest/v1/atividade_ciencias_respostas?select=criado_em&turma=eq.' + encodeURIComponent(turma) + '&nome=eq.' + encodeURIComponent(nome) + '&order=criado_em.desc&limit=1',
        { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY } });
      if (!r.ok) { res.statusCode = 502; return res.end(JSON.stringify({ ok: false, erro: 'falha ao consultar' })); }
      const l = await r.json();
      return res.end(JSON.stringify({ ok: true, ja: l.length > 0, quando: l.length ? l[0].criado_em : null }));
    } catch (e) { res.statusCode = 502; return res.end(JSON.stringify({ ok: false, erro: 'falha de conexão' })); }
  }
  if (req.method !== 'POST') { res.statusCode = 405; return res.end(JSON.stringify({ ok: false, erro: 'método não permitido' })); }
  const d = lerCorpo(req);
  if (!d) { res.statusCode = 400; return res.end(JSON.stringify({ ok: false, erro: 'corpo inválido' })); }

  const turma = String(d.turma || '');
  const nome = String(d.nome || '').trim().slice(0, 120);
  const chamada = parseInt(d.chamada, 10);
  if (!TURMAS.includes(turma) || !nome || !(chamada >= 1 && chamada <= 60)) {
    res.statusCode = 400; return res.end(JSON.stringify({ ok: false, erro: 'turma, chamada ou nome inválidos' }));
  }

  const respostas = {};
  let acertos = 0;
  for (let q = 1; q <= 7; q++) {
    const r = String((d.respostas || {})[q] || '').slice(0, 1);
    respostas[q] = r;
    if (r && r === GABARITO[q]) acertos++;
  }
  const dissertativas = {};
  for (const q of [8, 9, 10]) dissertativas[q] = String((d.dissertativas || {})[q] || '').slice(0, 2000);

  const idioma = d.idioma === 'ru' ? 'ru' : 'pt';
  const linha = { escola: ESCOLA, turma, chamada, nome, idioma, respostas, dissertativas, acertos, total_objetivas: 7 };
  try {
    const r = await fetch(SB + '/rest/v1/atividade_ciencias_respostas', {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(linha)
    });
    if (!r.ok) { res.statusCode = 502; return res.end(JSON.stringify({ ok: false, erro: 'falha ao gravar' })); }
  } catch (e) {
    res.statusCode = 502; return res.end(JSON.stringify({ ok: false, erro: 'falha de conexão' }));
  }
  res.end(JSON.stringify({ ok: true }));
};
