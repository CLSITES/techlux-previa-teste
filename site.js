'use strict';
const $ = (s) => document.querySelector(s);
const dialog = $('#dialog-cep'), cep = $('#input-cep'), cepAtual = $('#cep-atual');
try { const salvo = localStorage.getItem('techlux-cep'); if (salvo && cepAtual) cepAtual.textContent = salvo; } catch (_) {}
$('#abrir-cep').addEventListener('click', () => { cep.value = ''; $('#erro-cep').textContent = ''; dialog.showModal(); cep.focus(); });
dialog.querySelector('.fechar').addEventListener('click', () => dialog.close());
$('#form-cep').addEventListener('submit', (e) => {
  e.preventDefault();
  const digits = cep.value.replace(/\D/g, '');
  if (digits.length !== 8) { $('#erro-cep').textContent = 'Informe um CEP com 8 dígitos.'; return; }
  const valor = digits.slice(0, 5) + '-' + digits.slice(5);
  try { localStorage.setItem('techlux-cep', valor); } catch (_) {}
  cepAtual.textContent = valor; dialog.close();
});
const busca = $('#busca'), sugestoes = $('#sugestoes');
const categorias = ['Eletrônicos', 'Informática', 'Celulares', 'Casa', 'Moda', 'Esportes', 'Beleza', 'Automotivo'];
busca.addEventListener('input', () => {
  const termo = busca.value.trim().toLocaleLowerCase('pt-BR');
  sugestoes.replaceChildren();
  if (!termo) { sugestoes.hidden = true; return; }
  categorias.filter(c => c.toLocaleLowerCase('pt-BR').includes(termo)).forEach(c => {
    const a = document.createElement('a');
    a.href = 'busca.html?cat=' + encodeURIComponent(c);
    a.textContent = c;
    sugestoes.append(a);
  });
  sugestoes.hidden = !sugestoes.children.length;
});
busca.addEventListener('keydown', e => { if (e.key === 'Escape') sugestoes.hidden = true; });
document.addEventListener('click', e => { if (!e.target.closest('.busca')) sugestoes.hidden = true; });
['ofertas', 'produtos'].forEach(id => { const el = document.getElementById(id); if (el) el.innerHTML = '<div class="vazio">Ainda não há produtos cadastrados.</div>'; });
const rota = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
const telas = {
  busca: ['Resultados da busca', 'O catálogo ainda está vazio.'],
  conta: ['Sua conta', 'Cadastro e acesso estão em construção.'],
  compras: ['Minhas compras', 'A área de compras está em construção.'],
  favoritos: ['Favoritos', 'A área de favoritos está em construção.'],
  carrinho: ['Meu carrinho', 'Seu carrinho está vazio.'],
  vender: ['Vender na TechLux', 'A área do vendedor está em construção.'],
  ajuda: ['Ajuda', 'A central de ajuda está em construção.'],
  checkout: ['Pagamento', 'O Pix e a confirmação de pagamento ainda não estão conectados.'],
  produto: ['Produto', 'Nenhum produto selecionado.']
};
const areas = {painel:'Painel de vendas', anuncios:'Anúncios', vendas:'Vendas', envios:'Envios', perguntas:'Perguntas', financeiro:'Financeiro', reputacao:'Reputação'};
Object.entries(areas).forEach(([id, nome]) => { telas[id] = [nome, 'Esta área está em construção.']; });
if (Object.prototype.hasOwnProperty.call(telas, rota)) {
  const main = $('main');
  main.className = 'pagina';
  main.innerHTML = '<section class="painel"><h1></h1><p></p><p id="termo"></p><nav id="areas"></nav><a class="botao" href="index.html">Voltar ao início</a></section>';
  main.querySelector('h1').textContent = telas[rota][0];
  main.querySelector('p').textContent = telas[rota][1];
  document.title = telas[rota][0] + ' | TechLux';
  if (rota === 'busca') {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || params.get('cat') || params.get('categoria') || '';
    if (q) main.querySelector('#termo').textContent = 'Busca: ' + q;
    busca.value = params.get('q') || '';
  }
  if (rota === 'vender' || areas[rota]) {
    const nav = main.querySelector('#areas');
    Object.entries(areas).forEach(([id, nome]) => {
      const a = document.createElement('a');
      a.href = id + '.html'; a.textContent = nome; a.style.marginRight = '18px';
      nav.append(a);
    });
    nav.style.margin = '24px 0';
  }
}
;(() => { const aviso = document.createElement('div'); aviso.textContent = 'PRÉVIA DE TESTE — Site em construção. Cadastros, pagamentos e envios reais ainda não estão disponíveis.'; aviso.style.cssText = 'background:#fff2c6;color:#2b250e;text-align:center;padding:10px 16px;font:600 14px Arial,sans-serif'; document.body.prepend(aviso); })();