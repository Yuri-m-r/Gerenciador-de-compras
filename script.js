"use strict";

let inputs = [...document.querySelectorAll("input")];
let adicionar = document.getElementById("adicionar");
let categoria = document.getElementById("categoria");
let lista = document.getElementById("itens");
let compras = document.getElementById("compras");
let resumo = document.getElementById("resumo");
let pesquisa = document.getElementById("pesquisar");
let listaDeCompras = document.createElement("h2");

const itens = [];

pesquisa.addEventListener("input", pesquisar);
adicionar.addEventListener("click", () => {
  

  if (
    inputs[1].value === "" ||
    inputs[2].value === "" ||
    inputs[3].value === ""
  ) {
    return;
  }

  const item = criarItem(
    inputs[1].value,
    inputs[2].value,
    inputs[3].value,
    categoria.value,
  );

  itens.push(item);
  adicionarItem(item);
  resumoItens();

  inputs[1].value = "";
  inputs[2].value = "";
  inputs[3].value = "";

  pesquisa.value = "";
  pesquisar();
});

function criarItem(nome, qtd, preco, categoria) {
  return {
    id: Date.now(),
    nome,
    qtd,
    preco,
    categoria,
    comprado: false,
  };
}

function adicionarItem(item) {
  let divItem = document.getElementById(item.id);

  if (!divItem) {
    divItem = document.createElement("div");
    divItem.id = item.id;
    divItem.classList.add("item");
    lista.appendChild(divItem);
  }

  divItem.classList.toggle("comprado", item.comprado);

  divItem.innerHTML = `<h3 >Nome: ${item.nome} </h3>
    <h3>Quantidade: ${item.qtd} </h3>
    <h3>Preço: ${item.preco}R$ </h3>
    <h3>Total: ${parseInt(item.qtd) * item.preco}R$ </h3>
    <h3>Categoria: ${item.categoria} </h3>
  `;

  let divEdicao = document.createElement("div");
  divEdicao.id = "edicao";
  divItem.appendChild(divEdicao);

  divEdicao.innerHTML = ` <input type="checkbox" data-id="${item.id}" class="comprado" ${item.comprado ? "checked" : ""} >
    <button class="editar" data-id="${item.id}" ${item.comprado ? "disabled" : ""} >Editar</button>
    <button class="excluir" data-id="${item.id}"  ${item.comprado ? "disabled" : ""}>excluir</button>
  `;
  salvarItens();
}

function resumoItens() {
  const comprados = itens.filter((item) => item.comprado).length;
  const total = itens.reduce((a, e) => (a += parseInt(e.qtd) * e.preco), 0);
  resumo.innerHTML = `<h2>Resumo dos itens</h2>
            <h3>Itens: ${itens.length}</h3>
            <h3>Comprados: ${comprados}</h3>
            <h3>Total: ${total}R$</h3>`;

  if (itens.length !== 0) {
    compras.style.display = "block";
    resumo.style.display = "block";
  } else {
    compras.style.display = "none";
    resumo.style.display = "none";
  }
  salvarItens();
}

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("comprado")) {
    let id = Number(e.target.dataset.id);
    let produto = itens.find((item) => item.id === id);
    produto.comprado = !produto.comprado;
    pesquisar();
  }

  if (e.target.classList.contains("excluir")) {
    let id = Number(e.target.dataset.id);
    let indice = itens.findIndex((item) => item.id === id);
    let divItem = document.getElementById(id);
    itens.splice(indice, 1);
    pesquisar();
  }

  if (e.target.classList.contains("editar")) {
    let id = Number(e.target.dataset.id);
    let item = itens.find((item) => item.id === id);
    let divItem = document.getElementById(id);
    divItem.innerHTML = `<div id="editar"><input type="text" name="nome" placeholder="Item: ${item.nome}">
    <input type="text" name="quantidade" placeholder="Quantidade: ${item.qtd}">
    <input type="number" name="preço" placeholder="Preço: ${item.preco}R$">
    <select name="categoria" id="categoria">
            <option value="Laticínios">Laticínios</option>
            <option value="Carnes">Carnes</option>
            <option value="Bebidas">Bebidas</option>
            <option value="Limpeza">Limpeza</option>
            <option value="Hortifruti">Hortifruti</option>
            <option value="Padaria">Padaria</option>
            <option value="Outros">Outros</option>
          </select>
    <button class="ok" data-id="${id}">OK</button>
    </div>`;
  }

  if (e.target.classList.contains("ok")) {
    let id = Number(e.target.dataset.id);
    let item = itens.find((item) => item.id === id);
    let inputsEditar = [...document.getElementById("editar").children];
    editarItens(item, inputsEditar);
  }
});

function editarItens(item, inputsEditar) {
  item.nome = inputsEditar[0].value || item.nome;
  item.qtd = inputsEditar[1].value || item.qtd;
  item.preco = inputsEditar[2].value || item.preco;
  item.categoria = inputsEditar[3].value || item.categoria;

  renderizarItens(itens);
  pesquisar();
}

function pesquisar() {
  const texto = pesquisa.value.toLowerCase();
  if (texto === "") {
    renderizarItens(itens);
    return;
  }
  const resultado = itens.filter(
    (item) =>
      item.nome.toLowerCase().includes(texto) ||
      item.categoria.toLowerCase().includes(texto),
  );

  renderizarItens(resultado);
}
function renderizarItens(resultado) {
  lista.innerHTML = "";
  resultado.forEach((item) => adicionarItem(item));
  resumoItens();
}

function salvarItens() {
  localStorage.setItem("itens", JSON.stringify(itens));
}

function carregarItens() {
  const dados = localStorage.getItem("itens");

  if (!dados) return;

  itens.push(...JSON.parse(dados));
  renderizarItens(itens);
  resumoItens();
}

carregarItens();
