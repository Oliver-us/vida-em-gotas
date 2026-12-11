// js/login.js - Autentica o doador enviando e-mail e senha para a API em FastAPI conferir


const API_URL = "http://127.0.0.1:8000";

// Seleciona o primeiro elemento <form> da página sem depender de um id específico no HTML
const formulario = document.querySelector("form");

// Busca dentro do formulário o campo cujo atributo HTML seja type="email"
const campoEmail = formulario.querySelector('input[type="email"]');


const campoSenha = formulario.querySelector('input[type="password"]');

// Procura no HTML o parágrafo onde as mensagens de erro ou boas-vindas serão exibidas
let mensagem = document.getElementById("form-message");

// Se esse parágrafo ainda não existir no HTML (! significa "não"), cria um elemento novo
if (!mensagem) {

  // Cria uma tag <p> (parágrafo) na memória do navegador
  mensagem = document.createElement("p");

  // Define o id="form-message" para identificar o parágrafo
  mensagem.id = "form-message";

  // Insere o parágrafo criado dentro do formulário na tela
  formulario.appendChild(mensagem);
}

// Função auxiliar para mostrar avisos na tela: recebe o texto e um booleano (true = verde, false = vermelho)
function mostrarMensagem(texto, deuCerto) {

  // Insere o texto de forma segura dentro do parágrafo (evita injeção de HTML)
  mensagem.textContent = texto;

  // Operador ternário: pinta o texto de verde se deuCerto for true, ou vermelho se for false
  mensagem.style.color = deuCerto ? "green" : "crimson";
}

// Fica "escutando" o envio (submit) do formulário; 'async' permite aguardar a resposta da API pela rede
formulario.addEventListener("submit", async (evento) => {

  // Impede o navegador de recarregar a página inteira ao clicar em Entrar
  evento.preventDefault();

  // Monta o objeto JSON com as credenciais no formato esperado pela rota /login da API
  const dados = {


    email: campoEmail.value.trim(),

  
    senha: campoSenha.value,
  };

  // Bloco try/catch: protege a requisição para exibir um aviso amigável caso a API esteja desligada
  try {

    // Envia uma requisição HTTP para a rota /login e aguarda (await) o servidor responder
    const resposta = await fetch(`${API_URL}/login`, {

      // Usa POST para enviar e-mail e senha encapsulados no corpo da requisição (mais seguro que GET na URL)
      method: "POST",

      // Cabeçalho que informa ao FastAPI que o conteúdo enviado está no formato JSON
      headers: { "Content-Type": "application/json" },

      // Converte o objeto JavaScript 'dados' em texto JSON para trafegar pela rede
      body: JSON.stringify(dados),
    });

    // Lê a resposta enviada pelo FastAPI e converte o JSON de volta para objeto JavaScript
    const resultado = await resposta.json();

    // Verifica se a API retornou status de sucesso (faixa 200 a 299), confirmando que e-mail e senha batem
    if (resposta.ok) {

      // Salva o id e o nome do usuário na memória temporária da aba (sessionStorage, que limpa ao fechar a aba)
      sessionStorage.setItem(
        "usuarioLogado",
        // Converte o objeto { id, nome } em texto JSON, pois o sessionStorage só armazena strings
        JSON.stringify({ id: resultado.id, nome: resultado.nome })
      );

      // Exibe saudação personalizada com o nome vindo do banco de dados em verde (true)
      mostrarMensagem(`Bem-vindo(a), ${resultado.nome}! Redirecionando...`, true);

      // Agenda um atraso de 1500 milissegundos (1,5 segundo) para o usuário ler a mensagem antes de mudar de tela
      setTimeout(() => {

        // Redireciona o navegador para a página inicial do site (index.html)
        window.location.href = "../index.html";
      }, 1500);

    // Status 422 indica erro de validação do FastAPI (ex: campo vazio ou formato de e-mail inválido)
    } else if (resposta.status === 422) {

      // Exibe o aviso de preenchimento em vermelho na tela
      mostrarMensagem("Preencha o e-mail e a senha.", false);

    // Captura outros erros de autenticação devolvidos pela API (ex: status 401 de e-mail ou senha incorretos)
    } else {

      // Mostra em vermelho a mensagem específica enviada pelo back-end em 'detail'
      mostrarMensagem(resultado.detail, false);
    }

  // Executa somente se houver falha de rede antes de o servidor responder (ex: servidor Python parado)
  } catch (erro) {

    // Avisa em vermelho que não houve conexão com a API
    mostrarMensagem("Não consegui falar com o servidor. A API está ligada?", false);
  }
});
