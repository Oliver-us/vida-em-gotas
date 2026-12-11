// ===== Lista de notícias (conteudos.html) =====

// Endereço da API (json-server rodando no computador)
const API_URL = "http://localhost:3000";

const lista = document.getElementById("lista-posts");
const filtros = document.getElementById("filtros");
const msgLista = document.getElementById("status-lista");

let todosPosts = [];          // guarda todas as notícias que vieram da API
let categoriaAtual = "Todas"; // categoria escolhida no filtro

// Cria um elemento HTML já com classe e texto
function criar(tag, classe, texto) {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto) el.textContent = texto;
    return el;
}

// Corta o texto para o card não ficar enorme
function resumir(texto, limite) {
    if (texto.length <= limite) return texto;
    return texto.slice(0, limite).trim() + "…";
}

// 1) Busca as notícias na API (GET)
async function getPosts() {
    msgLista.textContent = "Carregando notícias...";

    try {
        const resposta = await fetch(`${API_URL}/posts`);
        if (!resposta.ok) throw new Error("Erro " + resposta.status);

        todosPosts = await resposta.json();

        msgLista.textContent = "";
        criarFiltros();
        mostrarPosts();
    } catch (erro) {
        msgLista.textContent =
            "Não foi possível carregar as notícias. Confira se a API está ligada.";
        console.error(erro);
    }
}

// Deixa "DOAÇÃO DE SANGUE" como "Doação de sangue" (só no texto do botão)
function formatar(texto) {
    const minusculo = texto.toLowerCase();
    return minusculo.charAt(0).toUpperCase() + minusculo.slice(1);
}

// 2) Cria os botões do filtro a partir das categorias que existem
function criarFiltros() {
    const categorias = ["Todas", ...new Set(todosPosts.map(p => p.categoria))];

    filtros.innerHTML = "";

    categorias.forEach(categoria => {
        const botao = criar("button", "filter-btn",
            categoria === "Todas" ? categoria : formatar(categoria));
        botao.type = "button";
        botao.setAttribute("aria-pressed", categoria === categoriaAtual);

        if (categoria === categoriaAtual) botao.classList.add("active");

        botao.addEventListener("click", () => {
            categoriaAtual = categoria;
            criarFiltros();
            mostrarPosts();
        });

        filtros.appendChild(botao);
    });
}

// 3) Desenha os cards das notícias (respeitando o filtro)
function mostrarPosts() {
    const visiveis = categoriaAtual === "Todas"
        ? todosPosts
        : todosPosts.filter(p => p.categoria === categoriaAtual);

    lista.innerHTML = "";

    if (visiveis.length === 0) {
        msgLista.textContent = "Nenhuma notícia nesta categoria.";
        return;
    }

    msgLista.textContent = "";

    visiveis.forEach(post => {
        const card = criar("article", "content-card");

        // Capa do card: foto real (se o post tiver "imagem") ou o ícone
        const imagem = criar("div", "content-card-image");
        imagem.setAttribute("aria-hidden", "true");

        if (post.imagem) {
            const foto = document.createElement("img");
            foto.src = "../" + post.imagem;
            foto.alt = "";
            foto.loading = "lazy";
            // se a imagem não abrir, volta para o ícone
            foto.addEventListener("error", () => {
                foto.remove();
                imagem.textContent = "📰";
            });
            imagem.appendChild(foto);
        } else {
            imagem.textContent = "📰";
        }

        const corpo = criar("div", "content-card-body");

        const link = criar("a", "content-read-more", "Ler notícia e comentar →");
        link.href = `post.html?id=${post.id}`;

        corpo.append(
            criar("span", "content-category", post.categoria),
            criar("h3", "", post.title),
            criar("p", "", resumir(post.body, 140)),
            link
        );

        card.append(imagem, corpo);
        lista.appendChild(card);
    });
}

getPosts();
