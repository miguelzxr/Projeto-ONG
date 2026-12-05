
const URL_COTACAO = "https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL";

const formDoacao = document.getElementById("form-doacao");
const inputValor = document.getElementById("valor-doacao");
const selectMoeda = document.getElementById("moeda");
const erroDoacao = document.getElementById("erro-doacao");
const boxResultado = document.getElementById("resultado-doacao");
const resConversao = document.getElementById("res-conversao");
const resCotacao = document.getElementById("res-cotacao");

const formatar = (valor, moeda) =>
    new Intl.NumberFormat("pt-BR", { style: "currency", currency: moeda }).format(valor);

formDoacao.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const valor = parseFloat(inputValor.value);
    erroDoacao.hidden = true;

    if (isNaN(valor) || valor <= 0) {
        erroDoacao.textContent = "Digite um valor válido, maior que zero.";
        erroDoacao.hidden = false;
        boxResultado.hidden = true;
        return;
    }

    const moeda = selectMoeda.value; 
    const botao = formDoacao.querySelector("button");
    botao.disabled = true;
    botao.textContent = "Buscando cotação...";

    try {
        const resposta = await fetch(URL_COTACAO);
        if (!resposta.ok) throw new Error("Falha na API");
        const dados = await resposta.json();

        const cotacao = parseFloat(dados[moeda + "BRL"].bid); 
        const convertido = valor / cotacao;

        resConversao.textContent =
            `${formatar(valor, "BRL")} equivalem a ${formatar(convertido, moeda)}`;

        resCotacao.textContent = `Cotação atual: 1 ${moeda} = ${formatar(cotacao, "BRL")}`;
        boxResultado.hidden = false;
    } catch (erro) {
        erroDoacao.textContent = "Não foi possível buscar a cotação agora. Tente novamente.";
        erroDoacao.hidden = false;
        boxResultado.hidden = true;
    } finally {
        botao.disabled = false;
        botao.textContent = "Calcular";
    }
});


const formVoluntario = document.getElementById("form-voluntario");
const msgVoluntario = document.getElementById("msg-voluntario");

const campos = {
    nome: document.getElementById("nome"),
    email: document.getElementById("email"),
    senha: document.getElementById("senha"),
    cep: document.getElementById("cep"),
    numero: document.getElementById("numero"),
    rua: document.getElementById("rua"),
    bairro: document.getElementById("bairro"),
    cidade: document.getElementById("cidade"),
    uf: document.getElementById("uf"),
};


const validadores = {
    nome: (v) => (v.trim().split(/\s+/).length >= 2 && v.trim().length >= 5)
        ? "" : "Digite nome e sobrenome.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
        ? "" : "Digite um e-mail válido (ex: voce@email.com).",
    senha: (v) => v.length >= 8
        ? "" : `A senha precisa ter no mínimo 8 caracteres (${v.length}/8).`,
    cep: (v) => /^\d{5}-\d{3}$/.test(v)
        ? "" : "Digite um CEP válido (00000-000).",
    numero: (v) => v.trim() !== ""
        ? "" : "Informe o número.",
};

function mostrarErro(campo, mensagem) {
    const span = campo.parentElement.querySelector(".erro");
    span.textContent = mensagem;
    campo.classList.toggle("invalido", mensagem !== "");
    campo.classList.toggle("valido", mensagem === "" && campo.value !== "");
}

function validarCampo(nome) {
    const mensagem = validadores[nome](campos[nome].value);
    mostrarErro(campos[nome], mensagem);
    return mensagem === "";
}


Object.keys(validadores).forEach((nome) => {
    campos[nome].addEventListener("input", () => validarCampo(nome));
    campos[nome].addEventListener("blur", () => validarCampo(nome));
});

campos.cep.addEventListener("input", () => {
    let digitos = campos.cep.value.replace(/\D/g, "").slice(0, 8);
    if (digitos.length > 5) digitos = digitos.slice(0, 5) + "-" + digitos.slice(5);
    campos.cep.value = digitos;

    if (digitos.length === 9) buscarCep(digitos.replace("-", ""));
    else limparEndereco();
});

function limparEndereco() {
    ["rua", "bairro", "cidade", "uf"].forEach((id) => (campos[id].value = ""));
    campos.rua.readOnly = true;
    campos.bairro.readOnly = true;
    campos.rua.placeholder = "";
    campos.bairro.placeholder = "";
}

async function buscarCep(cep) {
    try {
        campos.rua.value = "Buscando...";
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await resposta.json();

        if (dados.erro) {
            limparEndereco();
            mostrarErro(campos.cep, "CEP não encontrado.");
            return;
        }

        campos.rua.value = dados.logradouro;
        campos.bairro.value = dados.bairro;
        campos.cidade.value = dados.localidade;
        campos.uf.value = dados.uf;
        campos.rua.readOnly = dados.logradouro !== "";
        campos.bairro.readOnly = dados.bairro !== "";
        campos.rua.placeholder = dados.logradouro === "" ? "Digite a rua" : "";
        campos.bairro.placeholder = dados.bairro === "" ? "Digite o bairro" : "";

        mostrarErro(campos.cep, "");
        (dados.logradouro === "" ? campos.rua : campos.numero).focus();
    } catch (erro) {
        limparEndereco();
        mostrarErro(campos.cep, "Erro ao consultar o CEP. Tente novamente.");
    }
}


formVoluntario.addEventListener("submit", (evento) => {
    evento.preventDefault();


    const resultados = Object.keys(validadores).map(validarCampo);
    const tudoOk = resultados.every(Boolean) && campos.cidade.value !== "" && campos.rua.value.trim() !== "" && campos.rua.value !== "Buscando...";

    if (!tudoOk) {
        msgVoluntario.textContent = "Corrija os campos destacados antes de enviar.";
        msgVoluntario.className = "msg-erro";
        msgVoluntario.hidden = false;
        return;
    }

    const primeiroNome = campos.nome.value.trim().split(" ")[0];
    msgVoluntario.textContent =
        `Obrigado, ${primeiroNome}! Seu cadastro foi recebido. Entraremos em contato em breve.`;
    msgVoluntario.className = "msg-sucesso";
    msgVoluntario.hidden = false;

    formVoluntario.reset();
    Object.values(campos).forEach((c) => c.classList.remove("valido", "invalido"));
});

const LOCAL_ONG = [-6.883536, -38.562247]; 

const mapa = L.map("mapa-ong").setView(LOCAL_ONG, 15);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; Contribuidores do OpenStreetMap",
}).addTo(mapa);

L.marker(LOCAL_ONG)
    .addTo(mapa)
    .bindPopup("<b>Solidariza Fafic</b><br>Venha nos conhecer e adotar um amigo!")
    .openPopup();
