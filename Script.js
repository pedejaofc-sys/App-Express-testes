const TELEFONE_LOJA = "5599999999999";

const produtos = [
  { id: 1, nome: "X-Especial", categoria: "Hambúrguer", preco: 15.00, descricao: "Pão, hambúrguer, ovo, salada." },
  { id: 2, nome: "X-Tudo", categoria: "Hambúrguer", preco: 28.00, descricao: "Pão, hambúrguer, ovo, salada, salsicha, bacon, queijo." },
  { id: 3, nome: "X-Egg", categoria: "Hambúrguer", preco: 15.00, descricao: "Pão, hambúrguer, ovo, queijo, salada." },
  { id: 4, nome: "X-Moda da Casa", categoria: "Hambúrguer", preco: 20.00, descricao: "Pão, hambúrguer, queijo, presunto." },
  { id: 5, nome: "Coca 2L", categoria: "Bebidas", preco: 12.00, descricao: "Refrigerante Coca-Cola 2 litros." },
  { id: 6, nome: "Fanta Laranja 2L", categoria: "Bebidas", preco: 12.00, descricao: "Refrigerante Fanta Laranja 2 litros." },
  { id: 7, nome: "Guaraná Antarctica 400ml", categoria: "Bebidas", preco: 6.00, descricao: "Refrigerante Guaraná Antarctica 400ml." },
  { id: 8, nome: "Coca cola 400ml", categoria: "Bebidas", preco: 6.00, descricao: "Refrigerante Coca-Cola 400ml." }
];

const carrinho = {};

function renderCatalogo() {
  const area = document.getElementById("catalogo");
  if (!area) return;
  const categorias = [...new Set(produtos.map(p => p.categoria))];
  area.innerHTML = categorias.map(categoria => {
    const cards = produtos.filter(p => p.categoria === categoria).map(prod => `
      <div class="card-produto">
        <div>
          <h3>${prod.nome}</h3>
          <p>${prod.descricao}</p>
          <span class="preco">R$ ${prod.preco.toFixed(2)}</span>
        </div>
        <button class="btn-add" onclick="adicionar(${prod.id})">Adicionar</button>
      </div>
    `).join("");
    return `<section class="categoria"><h2>${categoria}</h2><div class="grade-produtos">${cards}</div></section>`;
  }).join("");
}

function adicionar(id) {
  carrinho[id] = (carrinho[id] || 0) + 1;
  renderCarrinho();
}

function remover(id) {
  if (carrinho[id] > 1) carrinho[id]--;
  else delete carrinho[id];
  renderCarrinho();
}

function renderCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  const totalEl = document.getElementById("total");
  const checkout = document.getElementById("checkout");
  if (!lista || !totalEl || !checkout) return;

  const ids = Object.keys(carrinho);
  if (ids.length === 0) {
    lista.innerHTML = "<p>Nenhum item adicionado.</p>";
    totalEl.innerText = "R$ 0,00";
    checkout.style.display = "none";
    return;
  }

  checkout.style.display = "block";
  let total = 0;
  lista.innerHTML = ids.map(id => {
    const prod = produtos.find(p => p.id === parseInt(id, 10));
    const qtd = carrinho[id];
    const subtotal = prod.preco * qtd;
    total += subtotal;
    return `<div class="item-carrinho"><span>${qtd}x ${prod.nome}</span><span>R$ ${subtotal.toFixed(2)} <button class="btn-rem" onclick="remover(${prod.id})">Menos 1 item</button></span></div>`;
  }).join("");
  totalEl.innerText = `R$ ${total.toFixed(2)}`;
}

function finalizarPedido() {
  const nome = document.getElementById("nome").value.trim();
  const endereco = document.getElementById("endereco").value.trim();
  const pagamento = document.getElementById("pagamento").value;
  const obs = document.getElementById("obs").value.trim();
  if (!nome || !endereco) return alert("Preencha seu nome e endereço!");

  let total = 0;
  const itens = Object.keys(carrinho).map(id => {
    const prod = produtos.find(p => p.id === parseInt(id, 10));
    const qtd = carrinho[id];
    const subtotal = prod.preco * qtd;
    total += subtotal;
    return `${qtd}x ${prod.nome} (R$ ${subtotal.toFixed(2)})`;
  }).join("\n");

  const msg = `*NOVO PEDIDO*\n\n${itens}\n\n*Total:* R$ ${total.toFixed(2)}\n\n*Nome:* ${nome}\n*Endereço:* ${endereco}\n*Pagamento:* ${pagamento}` + (obs ? `\n*Observação:* ${obs}` : "");
  window.open(`https://wa.me/${TELEFONE_LOJA}?text=${encodeURIComponent(msg)}`, "_blank");
}

window.onload = function () {
  renderCatalogo();
  renderCarrinho();
};
