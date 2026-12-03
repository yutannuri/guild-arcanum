
/*
====================================================
 GUILD ARCANUM — AV2 JavaScript
 Sistema de gerenciamento de relicários arcanos
====================================================

 Componentes do grupo: INSERIR NOMES

 O sessionStorage mantém os dados durante a sessão
 da aba do navegador.
*/

// ==================================================
// 1. CLASSE RELICARIO
// ==================================================

class Relicario {

    // Atributos privados da classe.
    #nome;
    #categoria;
    #origem;
    #raridade;
    #quantidade;

    // Construtor: recebe os dados do formulário.
    constructor(nome, categoria, origem, raridade, quantidade) {
        this.#nome = nome;
        this.#categoria = categoria;
        this.#origem = origem;
        this.#raridade = raridade;
        this.#quantidade = Number(quantidade);
    }

    // Método público para aumentar a quantidade.
    adicionarFragmentos(valor) {
        if (typeof valor !== "number" || !Number.isFinite(valor) || valor <= 0) {
            return false;
        }

        this.#quantidade += valor;
        return this.#quantidade;
    }

    // Método público para reduzir a quantidade.
    consumirFragmentos(valor) {
        if (typeof valor !== "number" || !Number.isFinite(valor) || valor <= 0) {
            return false;
        }

        // Impede que a quantidade fique negativa.
        if (valor > this.#quantidade) {
            return false;
        }

        this.#quantidade -= valor;
        return this.#quantidade;
    }
}


// ==================================================
// 2. FUNÇÕES AUXILIARES
// ==================================================

// Exibe mensagens diretamente na página.
function mostrarMensagem(elemento, texto, sucesso = false) {
    if (!elemento) return;

    elemento.textContent = texto;
    elemento.className = sucesso ? "mensagem sucesso" : "mensagem erro";
}

// Recupera os dados do usuário.
function obterUsuario() {
    const dados = sessionStorage.getItem("usuario");
    return dados ? JSON.parse(dados) : null;
}

// Recupera os dados do relicário.
function obterRelicario() {
    const dados = sessionStorage.getItem("relicario");
    return dados ? JSON.parse(dados) : null;
}

// Salva os dados do relicário.
function salvarRelicario(dados) {
    sessionStorage.setItem("relicario", JSON.stringify(dados));
}

// Exibe o e-mail do usuário na página.
function exibirEmail() {
    const usuario = obterUsuario();
    const campoEmail = document.getElementById("email-usuario");

    if (campoEmail && usuario) {
        campoEmail.textContent = usuario.email;
    }
}

// Protege as páginas internas contra acesso sem login.
function protegerPagina() {
    const paginasProtegidas = [
        "menu.html",
        "relicario.html",
        "adicionar.html",
        "retirar.html",
        "consultar.html"
    ];

    const paginaAtual = window.location.pathname.split("/").pop();

    if (paginasProtegidas.includes(paginaAtual) && !obterUsuario()) {
        window.location.replace("index.html");
        return false;
    }

    return true;
}


// ==================================================
// 3. CADASTRO DO USUÁRIO
// ==================================================

const formCadastro = document.getElementById("form-cadastro");

if (formCadastro) {
    formCadastro.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;
        const confirmarSenha = document.getElementById("confirmar-senha").value;
        const mensagem = document.getElementById("mensagem");

        if (!email || !senha || !confirmarSenha) {
            mostrarMensagem(mensagem, "Preencha todos os campos.");
            return;
        }

        if (senha !== confirmarSenha) {
            mostrarMensagem(mensagem, "As senhas não são iguais.");
            return;
        }

        // Salva apenas um usuário na sessão.
        const usuario = {
            email: email,
            senha: senha
        };

        sessionStorage.setItem("usuario", JSON.stringify(usuario));

        // Atualiza o e-mail no cabeçalho, se existir.
        exibirEmail();

        mostrarMensagem(mensagem, "Cadastro realizado! Redirecionando...", true);

        setTimeout(function() {
            window.location.href = "index.html";
        }, 900);
    });
}


// ==================================================
// 4. LOGIN
// ==================================================

const formLogin = document.getElementById("form-login");

if (formLogin) {
    formLogin.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;
        const mensagem = document.getElementById("mensagem");

        const usuario = obterUsuario();

        if (!email || !senha) {
            mostrarMensagem(mensagem, "Informe seu e-mail e sua senha.");
            return;
        }

        if (usuario && email === usuario.email && senha === usuario.senha) {
            mostrarMensagem(
                mensagem,
                "Acesso autorizado. Bem-vindo à Guild Arcanum!",
                true
            );

            setTimeout(function() {
                window.location.href = "menu.html";
            }, 700);

        } else {
            mostrarMensagem(mensagem, "Credenciais inválidas. Verifique seus dados.");
        }
    });
}


// ==================================================
// 5. ENCERRAMENTO E SAÍDA
// ==================================================

// Botão de encerramento na tela de login.
const botaoEncerrar = document.getElementById("btn-encerrar");

if (botaoEncerrar) {
    botaoEncerrar.addEventListener("click", function() {

        // Apaga todos os dados armazenados na sessão.
        sessionStorage.clear();

        // Substitui a página atual pela tela de encerramento.
        window.location.replace("encerramento.html");
    });
}

// Botão para sair do sistema no menu.
const botaoSair = document.getElementById("btn-sair");

if (botaoSair) {
    botaoSair.addEventListener("click", function() {

        // Limpa usuário e relicário.
        sessionStorage.clear();

        window.location.replace("index.html");
    });
}


// ==================================================
// 6. CADASTRO DO RELICÁRIO
// ==================================================

const formRelicario = document.getElementById("form-relicario");

if (formRelicario) {
    formRelicario.addEventListener("submit", function(event) {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const categoria = document.getElementById("categoria").value.trim();
        const origem = document.getElementById("origem").value.trim();
        const raridade = document.getElementById("raridade").value.trim();
        const quantidadeTexto = document.getElementById("quantidade").value;
        const quantidade = Number(quantidadeTexto);
        const mensagem = document.getElementById("mensagem");

        if (!nome || !categoria || !origem || !raridade || quantidadeTexto === "") {
            mostrarMensagem(mensagem, "Preencha todos os campos do relicário.");
            return;
        }

        if (!Number.isFinite(quantidade) || quantidade < 0) {
            mostrarMensagem(mensagem, "Informe uma quantidade válida.");
            return;
        }

        // Cria uma instância da classe Relicario.
        const novoRelicario = new Relicario(
            nome,
            categoria,
            origem,
            raridade,
            quantidade
        );

        // Guarda os dados para permitir a recuperação da sessão.
        // Os atributos privados não são acessíveis fora da classe.
        const dadosRelicario = {
            nome: nome,
            categoria: categoria,
            origem: origem,
            raridade: raridade,
            quantidade: quantidade
        };

        salvarRelicario(dadosRelicario);

        mostrarMensagem(mensagem, "Relicário registrado com sucesso!", true);
        formRelicario.reset();
    });
}


// ==================================================
// 7. ADICIONAR FRAGMENTOS
// ==================================================

const formAdicionar = document.getElementById("form-adicionar");

if (formAdicionar) {
    formAdicionar.addEventListener("submit", function(event) {
        event.preventDefault();

        const quantidadeTexto = document.getElementById("quantidade").value;
        const valor = Number(quantidadeTexto);
        const mensagem = document.getElementById("mensagem");
        const dados = obterRelicario();

        if (!dados) {
            mostrarMensagem(mensagem, "Nenhum relicário foi cadastrado.");
            return;
        }

        if (quantidadeTexto === "" || !Number.isFinite(valor) || valor <= 0) {
            mostrarMensagem(mensagem, "Informe uma quantidade positiva válida.");
            return;
        }

        // Cria novamente o objeto para utilizar o método da classe.
        const relicario = new Relicario(
            dados.nome,
            dados.categoria,
            dados.origem,
            dados.raridade,
            dados.quantidade
        );

        const resultado = relicario.adicionarFragmentos(valor);

        if (resultado !== false) {
            dados.quantidade = resultado;
            salvarRelicario(dados);

            mostrarMensagem(
                mensagem,
                "Fragmentos adicionados! Nova quantidade: " + resultado,
                true
            );

            formAdicionar.reset();

        } else {
            mostrarMensagem(mensagem, "Não foi possível adicionar os fragmentos.");
        }
    });
}


// ==================================================
// 8. RETIRAR FRAGMENTOS
// ==================================================

const formRetirar = document.getElementById("form-retirar");

if (formRetirar) {
    formRetirar.addEventListener("submit", function(event) {
        event.preventDefault();

        const quantidadeTexto = document.getElementById("quantidade").value;
        const valor = Number(quantidadeTexto);
        const mensagem = document.getElementById("mensagem");
        const dados = obterRelicario();

        if (!dados) {
            mostrarMensagem(mensagem, "Nenhum relicário foi cadastrado.");
            return;
        }

        if (quantidadeTexto === "" || !Number.isFinite(valor) || valor <= 0) {
            mostrarMensagem(mensagem, "Informe uma quantidade positiva válida.");
            return;
        }

        // Cria novamente o objeto para utilizar o método da classe.
        const relicario = new Relicario(
            dados.nome,
            dados.categoria,
            dados.origem,
            dados.raridade,
            dados.quantidade
        );

        const resultado = relicario.consumirFragmentos(valor);

        if (resultado !== false) {
            dados.quantidade = resultado;
            salvarRelicario(dados);

            mostrarMensagem(
                mensagem,
                "Fragmentos retirados! Quantidade restante: " + resultado,
                true
            );

            formRetirar.reset();

        } else {
            mostrarMensagem(
                mensagem,
                "Quantidade insuficiente. A operação foi cancelada."
            );
        }
    });
}


// ==================================================
// 9. CONSULTAR RELICÁRIO
// ==================================================

const campoConsulta = document.getElementById("nome");

if (campoConsulta && window.location.pathname.endsWith("consultar.html")) {
    const dados = obterRelicario();
    const mensagem = document.getElementById("mensagem");

    if (dados) {
        document.getElementById("nome").value = dados.nome;
        document.getElementById("categoria").value = dados.categoria;
        document.getElementById("origem").value = dados.origem;
        document.getElementById("raridade").value = dados.raridade;
        document.getElementById("quantidade").value = dados.quantidade;

        mostrarMensagem(mensagem, "Registro do relicário carregado.", true);

    } else {
        mostrarMensagem(mensagem, "Nenhum relicário foi cadastrado.");
    }
}


// ==================================================
// 10. INICIALIZAÇÃO DAS PÁGINAS
// ==================================================

document.addEventListener("DOMContentLoaded", function() {

    // Verifica a sessão e exibe o e-mail nas páginas internas.
    if (protegerPagina()) {
        exibirEmail();
    }
});
