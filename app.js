"use strict";

function adicionar(nomes, entrada) {
    const nome = entrada.normalize("NFC").trim().replace(/\s+/gu, " ");
    if (!nome || nome.length > 60 || !/\p{L}/u.test(nome) || /[\p{Cc}\p{Cf}<>]/u.test(nome)) {
        return "Digite um nome com letras e até 60 caracteres, sem sinais de maior ou menor.";
    }
    if (nomes.some(item => item.toLocaleLowerCase("pt-BR") === nome.toLocaleLowerCase("pt-BR"))) {
        return "Esse nome já está na lista. Use um sobrenome para diferenciar.";
    }
    nomes.push(nome);
    return "";
}

function sortear(nomes, aleatorio = Math.random) {
    if (nomes.length === 0) return null;
    const indice = Math.floor(aleatorio() * nomes.length);
    return nomes.splice(indice, 1)[0];
}

function iniciar() {
    const nomes = [];
    const campo = document.querySelector("#amigo");
    const lista = document.querySelector("#listaAmigos");
    const botao = document.querySelector("#sortear");
    const resultado = document.querySelector("#resultado");
    const erro = document.querySelector("#erro");

    function atualizar() {
        lista.replaceChildren(...nomes.map(nome => {
            const item = document.createElement("li");
            item.textContent = nome;
            return item;
        }));
        document.querySelector("#total").textContent = String(nomes.length);
        document.querySelector("#vazia").hidden = nomes.length > 0;
        botao.disabled = nomes.length === 0;
    }

    function limparErro() {
        erro.textContent = "";
        campo.removeAttribute("aria-invalid");
    }

    campo.addEventListener("input", limparErro);
    document.querySelector("form").addEventListener("submit", evento => {
        evento.preventDefault();
        const mensagem = adicionar(nomes, campo.value);
        if (mensagem) {
            campo.setAttribute("aria-invalid", "true");
            erro.textContent = mensagem;
            campo.select();
            return;
        }
        limparErro();
        campo.value = "";
        atualizar();
        resultado.textContent = nomes.at(-1) + " entrou na lista.";
        campo.focus();
    });

    botao.addEventListener("click", () => {
        const escolhido = sortear(nomes);
        if (escolhido === null) return;
        limparErro();
        atualizar();
        resultado.textContent = "Nome sorteado: " + escolhido;
        if (botao.disabled) campo.focus();
    });
}

if (typeof document !== "undefined") iniciar();
if (typeof module !== "undefined") module.exports = { adicionar, sortear };
