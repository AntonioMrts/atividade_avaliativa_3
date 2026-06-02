const API = 'http://localhost:4000/produtos';
const API_LIVROS = 'http://localhost:4000/livros';

// ─── ELEMENTOS - PRODUTOS ────────────────────────────────────────────────────

const form = document.getElementById('form-produto');
const inputId = document.getElementById('produto-id');
const inputNome = document.getElementById('nome');
const inputPreco = document.getElementById('preco');
const inputEstoque = document.getElementById('estoque');
const btnCancelar = document.getElementById('btn-cancelar-produto');
const tbody = document.querySelector('#tabela-produtos tbody');

// ─── UTILITÁRIOS ─────────────────────────────────────────────────────────────

function criarCelula(texto) {
    const td = document.createElement('td');
    td.textContent = texto;
    return td;
}

function criarBotao(rotulo, classe, id) {
    const botao = document.createElement('button');
    botao.textContent = rotulo;
    botao.className = classe;
    botao.dataset.id = id;
    return botao;
}

// ─── CRUD - PRODUTOS ─────────────────────────────────────────────────────────

async function listarProdutos() {
    const resposta = await fetch(API);
    const produtos = await resposta.json();

    tbody.replaceChildren();

    produtos.forEach((p) => {
        const tr = document.createElement('tr');

        tr.append(
            criarCelula(p.id),
            criarCelula(p.nome),
            criarCelula(`R$ ${Number(p.preco).toFixed(2)}`),
            criarCelula(p.estoque),
        );

        const tdAcoes = document.createElement('td');
        tdAcoes.append(
            criarBotao('Editar', 'btn-editar', p.id),
            criarBotao('Excluir', 'btn-excluir', p.id),
        );
        tr.append(tdAcoes);

        tbody.append(tr);
    });
}

async function salvarProduto(evento) {
    evento.preventDefault();

    const dados = {
        nome: inputNome.value,
        preco: parseFloat(inputPreco.value),
        estoque: parseInt(inputEstoque.value, 10),
    };

    const id = inputId.value;

    if (id) {
        await fetch(`${API}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados),
        });
    } else {
        await fetch(API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados),
        });
    }

    resetarFormulario();
    listarProdutos();
}

async function editarProduto(id) {
    const resposta = await fetch(`${API}/${id}`);
    const produto = await resposta.json();

    inputId.value = produto.id;
    inputNome.value = produto.nome;
    inputPreco.value = produto.preco;
    inputEstoque.value = produto.estoque;
    btnCancelar.hidden = false;
}

async function excluirProduto(id) {
    if (!confirm('Deseja excluir este produto?')) return;

    await fetch(`${API}/${id}`, { method: 'DELETE' });
    listarProdutos();
}

function resetarFormulario() {
    form.reset();
    inputId.value = '';
    inputEstoque.value = '0';
    btnCancelar.hidden = true;
}

form.addEventListener('submit', salvarProduto);
btnCancelar.addEventListener('click', resetarFormulario);

tbody.addEventListener('click', (evento) => {
    const id = evento.target.dataset.id;
    if (!id) return;

    if (evento.target.classList.contains('btn-editar')) {
        editarProduto(id);
    } else if (evento.target.classList.contains('btn-excluir')) {
        excluirProduto(id);
    }
});

// ─── ELEMENTOS - LIVROS ──────────────────────────────────────────────────────

const formLivro = document.getElementById('form-livro');
const inputLivroId = document.getElementById('livro-id');
const inputTitulo = document.getElementById('titulo');
const inputAutor = document.getElementById('autor');
const inputGenero = document.getElementById('genero');
const inputNumeroPaginas = document.getElementById('numero-paginas');
const inputAnoPublicacao = document.getElementById('ano-publicacao');
const btnCancelarLivro = document.getElementById('btn-cancelar-livro');
const tbodyLivros = document.querySelector('#tabela-livros tbody');

// ─── CRUD - LIVROS ───────────────────────────────────────────────────────────

async function listarLivros() {
    const resposta = await fetch(API_LIVROS);
    const livros = await resposta.json();

    tbodyLivros.replaceChildren();

    livros.forEach((l) => {
        const tr = document.createElement('tr');

        tr.append(
            criarCelula(l.id),
            criarCelula(l.titulo),
            criarCelula(l.autor),
            criarCelula(l.genero),
            criarCelula(l.numero_paginas),
            criarCelula(l.ano_publicacao),
        );

        const tdAcoes = document.createElement('td');
        tdAcoes.append(
            criarBotao('Editar', 'btn-editar-livro', l.id),
            criarBotao('Excluir', 'btn-excluir-livro', l.id),
        );
        tr.append(tdAcoes);

        tbodyLivros.append(tr);
    });
}

async function salvarLivro(evento) {
    evento.preventDefault();

    const dados = {
        titulo: inputTitulo.value,
        autor: inputAutor.value,
        genero: inputGenero.value,
        numero_paginas: parseInt(inputNumeroPaginas.value, 10),
        ano_publicacao: parseInt(inputAnoPublicacao.value, 10),
    };

    const id = inputLivroId.value;

    if (id) {
        await fetch(`${API_LIVROS}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados),
        });
    } else {
        await fetch(API_LIVROS, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados),
        });
    }

    resetarFormularioLivro();
    listarLivros();
}

async function editarLivro(id) {
    const resposta = await fetch(`${API_LIVROS}/${id}`);
    const livro = await resposta.json();

    inputLivroId.value = livro.id;
    inputTitulo.value = livro.titulo;
    inputAutor.value = livro.autor;
    inputGenero.value = livro.genero;
    inputNumeroPaginas.value = livro.numero_paginas;
    inputAnoPublicacao.value = livro.ano_publicacao;
    btnCancelarLivro.hidden = false;
}

async function excluirLivro(id) {
    if (!confirm('Deseja excluir este livro?')) return;

    await fetch(`${API_LIVROS}/${id}`, { method: 'DELETE' });
    listarLivros();
}

function resetarFormularioLivro() {
    formLivro.reset();
    inputLivroId.value = '';
    btnCancelarLivro.hidden = true;
}

formLivro.addEventListener('submit', salvarLivro);
btnCancelarLivro.addEventListener('click', resetarFormularioLivro);

tbodyLivros.addEventListener('click', (evento) => {
    const id = evento.target.dataset.id;
    if (!id) return;

    if (evento.target.classList.contains('btn-editar-livro')) {
        editarLivro(id);
    } else if (evento.target.classList.contains('btn-excluir-livro')) {
        excluirLivro(id);
    }
});

// ─── INÍCIO ──────────────────────────────────────────────────────────────────

listarProdutos();
listarLivros();