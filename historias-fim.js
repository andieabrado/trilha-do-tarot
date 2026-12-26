// Transforma as linhas em consultas no mesmo formato de HISTORIAS
{
  const tx = { g: 'geral', a: 'amor', c: 'carreira', d: 'dinheiro' }, nx = { p: 'paus', c: 'copas', e: 'espadas', o: 'ouros' };
  const ref = s => { const inv = s.endsWith('-') ? '-' : '', b = s.replace('-', ''); const c = b[0] === 'M' ? CARTAS.find(x => x.naipe === 'maior' && x.num === +b.slice(1)) : CARTAS.find(x => x.naipe === nx[b.slice(-1)] && x.num === parseInt(b)); return c.id + inv; };
  BRUTAS.join('\n').split('\n').filter(l => l.trim()).forEach((l, i) => {
    const [titulo, quem, tema, t, cartas, hist, q, resp, como] = l.split('|');
    HISTORIAS.push({ id: 'n' + (i + 1), titulo, quem, tema: tx[tema], t, cartas: cartas.split(' ').map(ref), hist, q, resp: resp.split(' / '), como: como.split(' / ') });
  });
}
