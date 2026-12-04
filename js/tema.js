// Seleciona o botão de modo escuro
const botaoTema = document.getElementById("botaoTema");

// Recupera o tema salvo anteriormente
const temaSalvo = localStorage.getItem("temaSite");

// Aplica o tema escolhido
function aplicarTema(escuro) {

    document.body.classList.toggle("tema-escuro", escuro);

    // Altera o ícone do botão
    botaoTema.textContent = escuro ? "☀️" : "🌙";

    // Atualiza a descrição do botão
    botaoTema.setAttribute(
        "aria-label",
        escuro ? "Ativar modo claro" : "Ativar modo escuro"
    );
}

// Inicializa o tema da página
aplicarTema(temaSalvo === "escuro");

// Evento de clique no botão
botaoTema.addEventListener("click", function () {

    // Verifica o tema atual
    const escuro = !document.body.classList.contains("tema-escuro");

    // Aplica a alteração
    aplicarTema(escuro);

    // Salva a preferência
    localStorage.setItem(
        "temaSite",
        escuro ? "escuro" : "claro"
    );

});

// imprimir titulo e descrição do ocorrido dependendo do ano
function mostrarAno(ano) {

            let titulo = "";
            let descricao = "";

            if (ano === 1874) {
                titulo = "Fundação da cidade";
                descricao = "Em 1874, começou a formação do povoado que daria origem a Campos do Jordão.";
            }

            else if (ano === 1914) {
                titulo = "Estrada de Ferro";
                descricao = "Foi inaugurada a Estrada de Ferro Campos do Jordão, facilitando o acesso à região.";
            }

            else if (ano === 1934) {
                titulo = "Emancipação";
                descricao = "Campos do Jordão conquistou sua autonomia municipal.";
            }

            else if (ano === 1964) {
                titulo = "Palácio Boa Vista";
                descricao = "O Palácio Boa Vista foi inaugurado e passou a abrigar um importante acervo artístico.";
            }

            else if (ano === 1970) {
                titulo = "Festival de Inverno";
                descricao = "A cidade recebeu a primeira edição do Festival de Inverno.";
            }

            document.getElementById("informacao").innerHTML = `
        <h3>${titulo}</h3>
        <p>${descricao}</p>
    `;

}

// expandir card ao clicar em saiba mais
function expandirCard(numero) {

    let detalhe = document.getElementById("detalhe-" + numero);

    detalhe.classList.toggle("ativo");
}