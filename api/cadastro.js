// js/cadastro.js - Faz a ponte entre a tela de cadastro (front-end) e o servidor Python/FastAPI (back-end)

// Guarda o endereço fixo (constante) onde a API em FastAPI está rodando localmente
const API_URL = "http://127.0.0.1:8000";

// Busca no HTML o formulário pelo seu identificador único (id="registration-form")
const formulario = document.getElementById("registration-form");

// Procura no HTML o parágrafo onde as mensagens de erro ou sucesso vão aparecer
let mensagem = document.getElementById("form-message");

// Se esse parágrafo ainda não existir no HTML (! significa "não"), o código cria um agora
if (!mensagem) {

  // Cria uma nova tag <p> (parágrafo) na memória do navegador
  mensagem = document.createElement("p");

  // Define o id="form-message" nesse novo parágrafo para poder estilizar ou achar depois
  mensagem.id = "form-message";

  // Insere (anexa) esse parágrafo dentro do formulário na tela
  formulario.appendChild(mensagem);
}

// Função reutilizável para exibir avisos na tela: recebe o texto e um booleano (true = sucesso, false = erro)
function mostrarMensagem(texto, deuCerto) {

  // Escreve o texto dentro do parágrafo de forma segura (sem interpretar código HTML)
  mensagem.textContent = texto;

  // Operador ternário (if/else resumido): pinta o texto de verde se deuCerto for true, ou vermelho se for false
  mensagem.style.color = deuCerto ? "green" : "crimson";
}

// Dicionário que traduz os nomes técnicos dos campos do banco/API para nomes legíveis em português
const nomesDosCampos = {

  
  nome: "Nome completo",

 
  email: "E-mail",

 
  telefone: "Telefone",


  data_nascimento: "Data de nascimento",


  tipo_sanguineo: "Tipo sanguíneo",


  cidade: "Cidade",


  estado: "Estado",

  
  senha: "Senha (mínimo 6 caracteres)",
};

// Fica "escutando" o envio (submit) do formulário; 'async' permite esperar a resposta da API sem travar a tela
formulario.addEventListener("submit", async (evento) => {

  // Impede o comportamento padrão do navegador de recarregar a página inteira ao enviar o formulário
  evento.preventDefault();

  // Captura o valor digitado no campo de senha
  const senha = document.getElementById("senha").value;

  // Captura o valor digitado no campo de confirmação de senha
  const confirmarSenha = document.getElementById("confirmar-senha").value;

  // Validação local: verifica se as senhas são diferentes (!==) antes mesmo de gastar rede chamando a API
  if (senha !== confirmarSenha) {

    // Exibe o aviso de erro em vermelho (false) na tela
    mostrarMensagem("As senhas não são iguais.", false);

    // Interrompe a execução da função aqui para não enviar dados errados ao servidor
    return;
  }

  // Monta um objeto JSON com todos os dados limpos, exatamente no formato que o FastAPI espera receber
  const dados = {

    // Pega o nome e usa .trim() para remover espaços em branco sobrando no início e no fim
    nome: document.getElementById("nome").value.trim(),

   
    email: document.getElementById("email").value.trim(),

    // Pega o telefone e usa expressão regular (/\D/g) para apagar tudo que não for número (parênteses, traços, espaços)
    telefone: document.getElementById("telefone").value.replace(/\D/g, ""),

    // Pega a data de nascimento selecionada no formato padrão AAAA-MM-DD
    data_nascimento: document.getElementById("data-nascimento").value,

    
    tipo_sanguineo: document.getElementById("tipo-sanguineo").value,

   
    cidade: document.getElementById("cidade").value.trim(),

  
    estado: document.getElementById("estado").value,

    // Inclui a senha já validada acima
    senha: senha,

    // Para caixas de seleção (checkbox), .checked retorna true (marcado) ou false (desmarcado) — registro LGPD
    consentimento: document.getElementById("consentimento").checked,

    // Retorna true ou false indicando se o doador aceita receber alertas de campanhas e estoque
    notificacoes: document.getElementById("notificacoes").checked,
  };

  // Bloco try/catch: tenta comunicar com o servidor; se a rede falhar ou a API estiver desligada, cai no 'catch' sem quebrar a página
  try {

    // Envia uma requisição HTTP para a rota /doadores da API e aguarda (await) a resposta
    const resposta = await fetch(`${API_URL}/doadores`, {

      // Define o método HTTP POST, padrão usado para criar/cadastrar um novo registro no banco
      method: "POST",

      // Cabeçalho que avisa ao FastAPI que o pacote enviado está no formato JSON
      headers: { "Content-Type": "application/json" },

      // Converte o objeto JavaScript 'dados' em texto JSON (string) para poder trafegar pela rede
      body: JSON.stringify(dados),
    });

    // Lê a resposta devolvida pela API e converte o JSON de volta para um objeto JavaScript manipulável
    const resultado = await resposta.json();

    // Verifica se o servidor respondeu com status HTTP de sucesso (códigos entre 200 e 299)
    if (resposta.ok) {

      // Mostra a mensagem de sucesso enviada pelo back-end em verde (true)
      mostrarMensagem(resultado.mensagem, true);

      // Limpa todos os campos do formulário na tela após o cadastro ser concluído
      formulario.reset();

    // Status 422 é o código padrão do FastAPI quando algum campo falha nas regras de validação (ex: e-mail inválido)
    } else if (resposta.status === 422) {

      // Extrai da lista de erros do FastAPI (detail[0].loc) o último item, que é o nome técnico do campo com erro
      const campo = resultado.detail[0].loc[resultado.detail[0].loc.length - 1];

      // Traduz o nome técnico usando o dicionário 'nomesDosCampos' (ou mostra o nome original se não achar) e avisa em vermelho
      mostrarMensagem(`Confira o campo: ${nomesDosCampos[campo] || campo}.`, false);

    // Captura qualquer outro erro devolvido pela API (ex: erro 400 ou 409 de e-mail já cadastrado)
    } else {

      // Exibe em vermelho a mensagem específica de erro enviada pelo back-end em 'detail'
      mostrarMensagem(resultado.detail, false);
    }

  // Executa somente se houver falha de conexão (ex: servidor Python desligado ou sem internet)
  } catch (erro) {

   
    mostrarMensagem("Não consegui falar com o servidor. A API está ligada?", false);
  }
});
