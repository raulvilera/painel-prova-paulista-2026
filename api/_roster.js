/* Lista oficial (nº de chamada e nome) de turmas que o professor atualizou. Sem RA: isto vai para a tela do aluno. */
const R8A = `1 ALICE CARDOSO DE ALCANTARA
3 ANA LUIZA VALENCA PAIVA
5 BRYAN DINIZ SILVA
6 CARLOS EDUARDO MENEZES MACHADO
7 EVANDRO CUTOLO TEIXEIRA
9 GABRIELA SANTOS COSTA
11 GUILHERME CARMO RODRIGUES
12 GUSTAVO HENRIQUE DA SILVA
13 ISAAC FERNANDES DE ANDRADE
15 KELVIN DUARTE GONCALVES
16 LAURA VITÓRIA ROCHA
18 LETICIA CUSTÓDIO LIMA
19 LUCAS EDUARDO DA SILVA SANTANA
20 MATHEUS KAUÃ DOS SANTOS NASCIMENTO
21 MAYARA CAETANO DE OLIVEIRA PINA
22 MIGUEL LIMA DE MESQUITA
24 NICOLAS ROCHA SILVA
25 PAOLLA MICHELLINE DOS SANTOS MARQUES
27 PEDRO HENRIQUE CORREA DE BRITO
28 PEDRO LEONARDO DE ANDRADE MARQUES
29 RAFAEL HENRIQUE SIQUEIRA BERNARDES ZIA
30 RAPHAEL MATHIAS NUNES MIRANDA
34 SAMUEL ALVES DA COSTA
35 SOFIA AZEREDO CUBAS
36 SOPHIA LACERDA ANDRADE
37 THAYLLA DUANNY VENANCIO SCAQUITO
38 THAYS RODRIGUES DA SILVA
40 MANOELLA DOS ANJOS SANTOS
41 MARIANA CHARRUA GAIA MION SILVA
42 DIOGO DA SILVA VELOSO
43 QUÉZIA DO ESPIRITO SANTO ROBERTI
44 KEMILLYN ANDRADE DE SOUZA SILVA
45 KAUAN HENRIQUE DE ARAUJO SILVA
46 ZLATA EVGENIEVNA SAFOROVA`.split('\n').map(l => { const m = /^(\d+) (.+)$/.exec(l); return { n: +m[1], nome: m[2] }; });

const chave = t => { const m = /(\d)\s*º?\s*ANO\s*([A-Z])\b/.exec(String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase()); return m ? m[1] + m[2] : ''; };
const TURMAS = { '8A': R8A };
/* Alunos acrescentados à mão (ainda fora da lista do painel/planilha): somam-se à turma ao criar o jogo. */
const EXTRAS = { '6A': ['NAOMI PAGES ROJOS'], '8A': ['ZLATA EVGENIEVNA SAFOROVA'], '9A': ['DAVID HENRIQUE SILVA DOS SANTOS', 'ABRAHAM PAGES ROJO', 'BRENO GOUVEA NALIN'], '9B': ['DANILO SANTOS CONCEIÇÃO'] };
/* Alunos novos que ainda não estão nos dados do painel (_plano-painel.js): entram com o plano típico da turma
   (descritores mais frequentes, nível Básico) até haver nota deles. Chame com o objeto do painel logo após o require. */
const NOVOS_PAINEL = { '9º ANO A TARDE': ['DAVID HENRIQUE SILVA DOS SANTOS', 'ABRAHAM PAGES ROJO', 'BRENO GOUVEA NALIN'] };
const semAc = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim().toUpperCase();
function completaPainel(P) {
  Object.keys(NOVOS_PAINEL).forEach(t => {
    const T = P && P[t]; if (!T) return;
    NOVOS_PAINEL[t].forEach(n => {
      if (Object.keys(T).some(x => semAc(x) === semAc(n))) return;
      const f = {}; Object.keys(T).forEach(a => T[a].forEach(([k]) => { f[k] = (f[k] || 0) + 1; }));
      T[n] = Object.keys(f).sort((x, y) => f[y] - f[x]).slice(0, 6).map(k => [k, 1]);
    });
  });
  return P;
}
module.exports = { da: turma => TURMAS[chave(turma)] || null, extras: turma => (/lydia/i.test(turma) ? [] : EXTRAS[chave(turma)] || []), completaPainel };
