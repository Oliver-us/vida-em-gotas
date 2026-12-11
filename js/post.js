// ===== Página da notícia (post.html?id=1) =====

const API_URL = "http://localhost:3000";

// Lê o número da notícia que está no endereço (?id=1)
const parametros = new URLSearchParams(window.location.search);
const id = parametros.get("id");

const msgPost = document.getElementById("status-post");
const areaPost = document.getElementById("post");
const secaoComentarios = document.getElementById("comentarios-secao");
const listaComentarios = document.getElementById("lista-comentarios");
const formulario = document.getElementById("form-comentario");
const msgForm = document.getElementById("msg-form");

function criar(tag, classe, texto) {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto) el.textContent = texto;
    return el;
}

// 1) Busca a notícia E os comentários ao mesmo tempo (Promise.all)
async function getPost() {
    if (!id) {
        msgPost.textContent = "Notícia não encontrada.";
        return;
    }

    msgPost.textContent = "Carregando notícia...";

    let respPost, respComentarios;

    try {
        [respPost, respComentarios] = await Promise.all([
            fetch(`${API_URL}/posts/${id}`),
            fetch(`${API_URL}/comments?postId=${id}`)
        ]);
    } catch (erro) {
        msgPost.textContent =
            "Não foi possível carregar a notícia. Confira se a API está ligada.";
        console.error(erro);
        return;
    }

    if (!respPost.ok) {
        msgPost.textContent = "Notícia não encontrada.";
        return;
    }

    const post = await respPost.json();
    msgPost.textContent = "";
    mostrarPost(post);

    // Os comentários ficam num bloco separado: se falharem,
    // a notícia continua aparecendo normalmente
    try {
        if (!respComentarios.ok) throw new Error("Erro " + respComentarios.status);
        mostrarComentarios(await respComentarios.json());
    } catch (erro) {
        listaComentarios.appendChild(
            criar("p", "comment-empty", "Não foi possível carregar os comentários.")
        );
        console.error(erro);
    }
}

// 2) Coloca os dados da notícia na página
function mostrarPost(post) {
    document.title = `${post.title} | Vida em Gotas`;

    document.getElementById("post-categoria").textContent = post.categoria;
    document.getElementById("post-titulo").textContent = post.title;
    document.getElementById("post-meta").textContent =
        `${post.data} · Fonte: ${post.fonte}`;
    document.getElementById("post-texto").textContent = post.body;

    // Capa: só aparece se o post tiver o campo "imagem"
    if (post.imagem) {
        const capa = document.getElementById("post-capa");
        const foto = document.getElementById("post-imagem");

        foto.src = "../" + post.imagem;
        foto.alt = post.imagemAlt || "";
        foto.addEventListener("error", () => { capa.hidden = true; });

        document.getElementById("post-credito").textContent =
            post.imagemCredito ? "Imagem: " + post.imagemCredito : "";

        capa.hidden = false;
    }

    // Só mostra o link se for um endereço de verdade
    const link = document.getElementById("post-link");
    if (post.link && post.link.startsWith("http")) {
        link.href = post.link;
        link.hidden = false;
    }

    areaPost.hidden = false;
    secaoComentarios.hidden = false;
}

// 3) Desenha a lista de comentários
function mostrarComentarios(comentarios) {
    listaComentarios.innerHTML = "";

    if (comentarios.length === 0) {
        listaComentarios.appendChild(
            criar("p", "comment-empty", "Ainda não há comentários. Seja o primeiro!")
        );
        return;
    }

    comentarios.forEach(adicionarComentario);
}

// Cria um comentário na tela (textContent evita código malicioso)
function adicionarComentario(comentario) {
    const vazio = listaComentarios.querySelector(".comment-empty");
    if (vazio) vazio.remove();

    const caixa = criar("div", "comment");
    caixa.append(
        criar("strong", "", comentario.name),
        criar("p", "", comentario.body)
    );
    listaComentarios.appendChild(caixa);
}

// 4) Envia um novo comentário para a API (POST)
formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const novo = {
        postId: Number(id),
        name: document.getElementById("nome").value.trim(),
        body: document.getElementById("texto").value.trim()
    };

    if (!novo.name || !novo.body) {
        msgForm.textContent = "Preencha o nome e o comentário.";
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/comments`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novo)
        });

        if (!resposta.ok) throw new Error("Erro " + resposta.status);

        const criado = await resposta.json();

        adicionarComentario(criado); // aparece na hora, sem recarregar
        formulario.reset();
        msgForm.textContent = "Comentário enviado!";
    } catch (erro) {
        msgForm.textContent = "Não foi possível enviar o comentário.";
        console.error(erro);
    }
});

getPost();
