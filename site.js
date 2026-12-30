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
if (rota === 'envios') {
  const mainEnvios = document.querySelector('main');
  mainEnvios.innerHTML = `<section class="painel">
    <h1>Envios e etiquetas</h1>
    <p>Prévia: emissão de etiquetas e cálculo de frete ainda não estão conectados.</p>
    <h2>Etiquetas por pedido</h2>
    <p>Nenhuma etiqueta emitida.</p>
    <p>Após a integração com o serviço de frete, cada etiqueta poderá ser baixada e salva em uma pasta na Área de Trabalho para envio ao fornecedor.</p>
    <button disabled>Baixar etiqueta</button>
    <p><a href="painel.html">Voltar ao painel de vendas</a></p>
  </section>`;
}
// Catálogo de demonstração: dados fictícios, sem ofertas ou transações reais.
(() => {
const itens = [
{id:'celular', nome:'Celular demonstrativo', categoria:'Celulares', icone:'📱', preco:899.90},
{id:'notebook', nome:'Notebook demonstrativo', categoria:'Informática', icone:'💻', preco:2499.90},
{id:'fone', nome:'Fone de ouvido demonstrativo', categoria:'Eletrônicos', icone:'🎧', preco:139.90},
{id:'cafeteira', nome:'Cafeteira demonstrativa', categoria:'Casa', icone:'☕', preco:199.90},
{id:'tenis', nome:'Tênis demonstrativo', categoria:'Moda', icone:'👟', preco:179.90},
{id:'bola', nome:'Bola demonstrativa', categoria:'Esportes', icone:'⚽', preco:79.90},
{id:'beleza', nome:'Kit de beleza demonstrativo', categoria:'Beleza', icone:'🧴', preco:89.90},
{id:'carro', nome:'Acessório automotivo demonstrativo', categoria:'Automotivo', icone:'🚗', preco:99.90}
];
const dinheiro = n => n.toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
const chave = 'techlux-demo-carrinho';
const ler = () => { try { const x = JSON.parse(localStorage.getItem(chave) || '{}'); return x && typeof x === 'object' ? x : {}; } catch (_) { return {}; } };
const contar = () => { const e = document.getElementById('contador'); if (e) e.textContent = Object.values(ler()).reduce((n, q) => n + (Number(q) || 0), 0); }; const gravar = x => { try { localStorage.setItem(chave, JSON.stringify(x)); } catch (_) {} contar(); }; contar();
const vetor = (d, t = 18) => `<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:middle">${d}</svg>`; const carrinhoIcone = '<path d="M2 3h2l2.5 10.5h10L19 6H5"/><circle cx="8" cy="18" r="1.2"/><circle cx="16" cy="18" r="1.2"/>'; const linkCarrinho = document.querySelector('.controles a[aria-label="Carrinho"]'); if (linkCarrinho) { if (linkCarrinho.firstChild && linkCarrinho.firstChild.nodeType === 3) linkCarrinho.firstChild.remove(); linkCarrinho.insertAdjacentHTML('afterbegin', vetor(carrinhoIcone)); }
const desenhos = ['<circle cx="12" cy="7" r="3"/><path d="M5 20c0-4 3-7 7-7s7 3 7 7"/>','<path d="M3 9h18l-1-5H4L3 9Zm2 0v11h14V9M9 20v-6h6v6"/>','<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',carrinhoIcone,'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>','<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4v1M12 17v.2"/>']; document.querySelectorAll('.atalhos .icone').forEach((el, i) => { el.innerHTML = vetor(desenhos[i] || desenhos[2], 42); }); itens.forEach(p => { p.icone = vetor('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m4 18 5-5 3 3 3-3 5 5"/>', 64); });
const aviso = '<p class="demo-aviso">Produtos e preços fictícios, apenas para teste visual. Não são ofertas reais.</p>';
const estilo = document.createElement('style');
estilo.textContent = '.demo-aviso{color:#6b7280;font-size:14px}.demo-grade{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:16px}.demo-card{background:#fff;border-radius:6px;overflow:hidden;border:1px solid #eee;color:#222;text-decoration:none;display:block}.demo-card:hover{box-shadow:0 5px 16px #0002}.demo-foto{height:150px;display:grid;place-items:center;background:#f6f6f6;font-size:64px}.demo-info{padding:16px}.demo-info strong{font-size:20px;display:block}.demo-info span{display:block;color:#555;margin-top:8px}.demo-tag{color:#b00020!important;font-size:12px}.demo-botao{background:#c90000;color:white;border:0;padding:12px 18px;border-radius:5px;cursor:pointer}.demo-linha{display:flex;gap:20px;align-items:center;padding:14px 0;border-bottom:1px solid #eee}.demo-linha .demo-foto{width:90px;height:90px;font-size:42px}.demo-linha button{margin-left:auto}';
document.head.append(estilo);
const card = p => `<a class="demo-card" href="produto.html?id=${encodeURIComponent(p.id)}"><div class="demo-foto">${p.icone}</div><div class="demo-info"><small class="demo-tag">DEMONSTRAÇÃO</small><strong>${dinheiro(p.preco)}</strong><span>${p.nome}</span></div></a>`;
const escapar = s => { const e = document.createElement('span'); e.textContent = String(s); return e.innerHTML; };
const iniciarDemo = async () => {
try {
const resposta = await fetch('https://dummyjson.com/products?limit=0');
if (!resposta.ok) throw new Error('Catálogo indisponível');
const dados = await resposta.json();
const base = dados.products.filter(p => typeof p.thumbnail === 'string' && p.thumbnail.startsWith('https://cdn.dummyjson.com/')).map(p => ({id:String(p.id), nome:escapar(p.title), categoria:escapar(p.category), descricao:escapar(p.description), icone:`<img src="${encodeURI(p.thumbnail)}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:contain">`, preco:Number(p.price) || 0}));
if (base.length) { itens.splice(0, itens.length, ...base); }
} catch (_) {}
const originais = itens.slice();
itens.length = 0;
for (let i = 0; i < 5000; i++) { const p = originais[i % originais.length]; itens.push({...p, id:String(i + 1), nome:p.nome + (i >= originais.length ? ' — teste ' + (i + 1) : '')}); }
const detalhe = `<p class="demo-aviso">5.000 registros de teste repetidos a partir de ${originais.length} amostras. Fonte: DummyJSON quando disponível. Imagens e preços não representam ofertas reais.</p>`;
const grade = lista => `<div class="demo-grade">${lista.map(card).join('')}</div>`;
const principal = document.querySelector('main');
if (rota === 'index') { ['ofertas','produtos'].forEach(id => { const el = document.getElementById(id); if (el) el.innerHTML = aviso + detalhe + grade(itens.slice(id === 'ofertas' ? 0 : 12, id === 'ofertas' ? 12 : 24)) + '<p><a href="busca.html">Ver catálogo de teste</a></p>'; }); }
if (rota === 'busca') {
const parametros = new URLSearchParams(location.search);
const bruto = parametros.get('q') || parametros.get('cat') || parametros.get('categoria') || '';
const normal = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const mapa = {celulares:'smartphones', informatica:'laptops', eletronicos:'mobile-accessories', casa:'home', moda:'womens', beleza:'beauty', automotivo:'vehicle', esportes:'sports'};
const termo = mapa[normal(bruto)] || normal(bruto);
const encontrados = itens.filter(p => normal(p.nome + ' ' + p.categoria).includes(termo));
const paginas = Math.max(1, Math.ceil(encontrados.length / 24));
const pagina = Math.min(paginas, Math.max(1, Number(parametros.get('pagina')) || 1));
const link = n => `busca.html?q=${encodeURIComponent(bruto)}&pagina=${n}`;
principal.innerHTML = `<section class="painel"><h1>Resultados de teste</h1><p id="demo-termo"></p>${aviso}${detalhe}<p>${encontrados.length} registros • Página ${pagina} de ${paginas}</p>${grade(encontrados.slice((pagina-1)*24, pagina*24))}<p>${pagina > 1 ? `<a href="${link(pagina-1)}">‹ Anterior</a>` : ''} &nbsp; ${pagina < paginas ? `<a href="${link(pagina+1)}">Próxima ›</a>` : ''}</p></section>`;
document.getElementById('demo-termo').textContent = bruto ? 'Busca: ' + bruto : 'Todos os produtos de teste';
}
if (rota === 'produto') {
const p = itens.find(x => x.id === new URLSearchParams(location.search).get('id'));
if (p) {
principal.innerHTML = `<section class="painel demo-produto"><p><a href="busca.html">‹ Voltar ao catálogo</a></p>${aviso}<div class="produto-layout"><div class="produto-galeria"><div class="produto-mini">${p.icone}</div><div class="produto-imagem">${p.icone}</div></div><div class="produto-info"><small>DEMONSTRAÇÃO</small><h1>${p.nome}</h1><p>${p.categoria}</p><h2>${dinheiro(p.preco)}</h2><p>Preço fictício</p><h3>Informações do produto de amostra</h3><p>${p.descricao || 'Amostra fictícia para visualização.'}</p></div><aside class="produto-compra"><h3>Envio e entrega</h3><p>Cálculo de frete real ainda não conectado.</p><label>Quantidade de teste: <select id="demo-q"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label><p><button disabled>Comprar agora</button></p><p><button class="demo-botao" id="demo-add">Adicionar ao carrinho</button></p><p id="demo-msg" role="status"></p><p>Compra, pagamento e envio reais não estão disponíveis.</p></aside></div></section>`;
estilo.textContent += '.produto-layout{display:grid;grid-template-columns:minmax(240px,1.5fr) minmax(160px,1fr) minmax(200px,1fr);gap:24px;align-items:start}.produto-galeria{display:grid;grid-template-columns:48px 1fr;gap:12px}.produto-mini{border:1px solid #c5172b;border-radius:4px;height:52px}.produto-mini img{width:100%;height:100%;object-fit:contain}.produto-imagem{height:400px;background:#f8f8f8;display:grid;place-items:center}.produto-imagem img{width:100%;height:100%;object-fit:contain}.produto-compra{border:1px solid #ddd;border-radius:6px;padding:18px}.produto-compra button{width:100%;padding:12px}.produto-info h1{font-size:24px}.produto-info h2{font-size:30px}@media(max-width:800px){.produto-layout{grid-template-columns:1fr}.produto-imagem{height:280px}}';
document.getElementById('demo-add').onclick = () => { const c = ler(); c[p.id] = (Number(c[p.id]) || 0) + Number(document.getElementById('demo-q').value); gravar(c); document.getElementById('demo-msg').innerHTML = 'Adicionado. <a href="carrinho.html">Ver carrinho</a>'; };
}
}
if (rota === 'carrinho') {
const selecionados = new Set(Object.keys(ler()));
const render = () => {
const c = ler(); const lista = itens.filter(p => Number(c[p.id]) > 0);
const escolhidos = lista.filter(p => selecionados.has(p.id));
const total = escolhidos.reduce((s,p) => s + p.preco * Math.min(99, Math.max(1, Number(c[p.id]) || 1)), 0);
principal.innerHTML = `<section class="cart-wrap"><h1>Carrinho</h1><p class="cart-notice">Prévia: produtos e valores são fictícios. Frete, pagamento e pedidos reais ainda não estão disponíveis.</p><div class="cart-grid"><div class="cart-list"><div class="cart-heading"><label><input type="checkbox" id="cart-all" ${lista.length && escolhidos.length === lista.length ? 'checked' : ''}> Selecionar todos (${lista.length})</label></div><div id="cart-items"></div></div><aside class="cart-summary"><h2>Resumo da compra</h2><div class="cart-line"><span>Produtos (${escolhidos.length})</span><span>${dinheiro(total)}</span></div><div class="cart-line"><span>Frete</span><span>A calcular</span></div><hr><div class="cart-line cart-total"><strong>Total fictício</strong><strong>${dinheiro(total)}</strong></div><button disabled>Continuar a compra</button><p>Checkout, pagamento e frete não estão conectados.</p></aside></div></section>`;
const el = document.getElementById('cart-items');
if (!lista.length) el.innerHTML = '<div class="cart-empty"><h2>Seu carrinho está vazio</h2><p>Conheça os produtos da prévia.</p><a href="busca.html">Ver produtos</a></div>';
lista.forEach(p => {
const q = Math.min(99, Math.max(1, Number(c[p.id]) || 1)); const row = document.createElement('article'); row.className = 'cart-item';
row.innerHTML = `<input class="cart-check" type="checkbox" aria-label="Selecionar produto" ${selecionados.has(p.id) ? 'checked' : ''}><a class="cart-photo" href="produto.html?id=${encodeURIComponent(p.id)}">${p.icone}</a><div class="cart-info"><a href="produto.html?id=${encodeURIComponent(p.id)}">${p.nome}</a><small>Produto de demonstração</small><button class="cart-remove" type="button">Excluir</button></div><div class="cart-quantity"><button class="cart-minus" type="button" aria-label="Diminuir quantidade">−</button><span>${q}</span><button class="cart-plus" type="button" aria-label="Aumentar quantidade">+</button></div><strong class="cart-price">${dinheiro(p.preco * q)}</strong>`;
el.appendChild(row);
row.querySelector('.cart-check').onchange = e => { if (e.target.checked) selecionados.add(p.id); else selecionados.delete(p.id); render(); };
row.querySelector('.cart-remove').onclick = () => { delete c[p.id]; selecionados.delete(p.id); gravar(c); render(); };
row.querySelector('.cart-minus').onclick = () => { if (q > 1) { c[p.id] = q - 1; gravar(c); render(); } };
row.querySelector('.cart-plus').onclick = () => { if (q < 99) { c[p.id] = q + 1; gravar(c); render(); } };
});
document.getElementById('cart-all').onchange = e => { lista.forEach(p => e.target.checked ? selecionados.add(p.id) : selecionados.delete(p.id)); render(); };
};
estilo.textContent += `
.cart-wrap{max-width:1180px;margin:32px auto;padding:0 20px;color:#222}.cart-wrap h1{font-size:24px;margin:0 0 20px}.cart-notice{font-size:14px;color:#555;margin-bottom:20px}
.cart-grid{display:grid;grid-template-columns:minmax(0,2fr) minmax(260px,1fr);gap:16px;align-items:start}.cart-list,.cart-summary{background:#fff;border-radius:6px}
.cart-heading{padding:20px 24px;border-bottom:1px solid #eee}.cart-heading input,.cart-check{accent-color:#d21d21}
.cart-item{display:grid;grid-template-columns:24px 90px minmax(120px,1fr) 90px 100px;gap:16px;align-items:start;padding:24px;border-bottom:1px solid #eee}
.cart-photo{display:block;width:90px;height:90px}.cart-photo img{width:100%;height:100%;object-fit:contain}.cart-info a{color:#222;text-decoration:none;font-size:16px}.cart-info small{display:block;color:#777;margin:8px 0}
.cart-remove{border:0;background:none;color:#bd1820;cursor:pointer;padding:0}.cart-quantity{display:flex;justify-content:space-between;border:1px solid #ddd;border-radius:5px;padding:8px}.cart-quantity button{border:0;background:none;cursor:pointer;color:#b51720}.cart-price{text-align:right;font-size:18px}
.cart-summary{padding:24px}.cart-summary h2{font-size:20px;margin-top:0}.cart-line{display:flex;justify-content:space-between;margin:20px 0}.cart-summary button{width:100%;padding:13px;border:0;border-radius:5px}.cart-summary p{font-size:12px;color:#777}.cart-empty{padding:36px;text-align:center}
@media(max-width:800px){.cart-grid{grid-template-columns:1fr}.cart-item{grid-template-columns:24px 70px 1fr}.cart-photo{width:70px;height:70px}.cart-quantity{grid-column:2}.cart-price{grid-column:3}}
`;
render();
}
};
if (['index','busca','produto','carrinho'].includes(rota)) iniciarDemo();
})();
if (location.pathname.endsWith('/conta.html')) { const s = document.createElement('script'); s.type = 'module'; s.src = 'auth.js'; document.body.appendChild(s); }
