// Pegando os elementos do HTML
const btnCadastrar   = document.getElementById("btnCadastrar");
const tabelaContatos = document.getElementById("tabelaContatos");

// Quando o botão for clicado...
btnCadastrar.addEventListener("click", function () {

    // Lendo o que o usuário digitou
    const nome     = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;

    // Validação — os dois campos precisam estar preenchidos
    if (nome === "" || telefone === "") {
        alert("Preencha o nome e o telefone!");
        return;
    }

    // Criando a nova linha da tabela
    const novaLinha = document.createElement("tr");

    novaLinha.innerHTML = `
        <td>${nome}</td>
        <td>${telefone}</td>
    `;

    // Adicionando a linha na tabela
    tabelaContatos.appendChild(novaLinha);

    // Limpando os campos
    document.getElementById("nome").value     = "";
    document.getElementById("telefone").value = "";

});