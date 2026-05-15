const API_URL = "http://localhost:3000/cadastros";

async function listarCadastros() {

    const res = await fetch(API_URL);
    const Cadastros = await res.json();

    const tabela = document.getElementById("tabelaCadastros");
    tabela.innerHTML = "";

    Cadastros.forEach(cadastro => {
        tabela.innerHTML += `
        <tr>
            <td>${cadastro.id}</td>
            <td>${cadastro.nome_pet}</td>
            <td>${cadastro.idade_pet}</td>
            <td>${cadastro.tipo}</td>
            <td>${cadastro.nome_responsável}</td>
            <td>${cadastro.telefone_responsável}</td>
            
            <td>
            <button onclick="abrirEditar(${cadastro.id}, '${cadastro.nome_pet}', '${cadastro.idade_pet}', '${cadastro.tipo}', '${cadastro.nome_responsável}', '${cadastro.telefone_responsável}')">Editar</button>
            <button onclick="excluirCadastro(${cadastro.id})">Excluir</button>
            </td>
        </tr>`
    });
}

async function adicionarCadastro() {

    const nome_pet = document.getElementById("petAdd").value;
    const idade_pet = document.getElementById("idadeAdd").value;
    const tipo = document.getElementById("tipoAdd").value;
    const nome_responsável = document.getElementById("responsavelAdd").value;
    const telefone_responsável = document.getElementById("telefoneAdd").value;

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável })
    });

    fecharModal("modalAdicionar");
    listarCadastros();

}

async function editarCadastro() {

    const id = document.getElementById("idEdit").value;
    const nome_pet = document.getElementById("petEdit").value;
    const idade_pet = document.getElementById("idadeEdit").value;
    const tipo = document.getElementById("tipoEdit").value;
    const nome_responsável = document.getElementById("responsavelEdit").value;
    const telefone_responsável = document.getElementById("telefoneEdit").value;

    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável })
    });

    fecharModal("modalEditar");
    listarCadastros();

}

function abrirModalAdicionar() {
    document.getElementById("modalAdicionar").style.display = "flex";
}

function abrirEditar(id, nome_pet, idade_pet, tipo, nome_responsável, telefone_responsável) {

    const id = document.getElementById("idEdit").value;
    const nome_pet = document.getElementById("petEdit").value = nome_pet;
    const idade_pet = document.getElementById("idadeEdit").value = idade_pet;
    const tipo = document.getElementById("tipoEdit").value = nome_responsável;
    const nome_responsável = document.getElementById("responsavelEdit").value = telefone_responsável;
    const telefone_responsável = document.getElementById("telefoneEdit").value = tipo;

    document.getElementById("modalEditar").style.display = "flex";
}

function fecharModal(id) {
    document.getElementById(id).style.display = "none";
}

async function excluirCadastro(id) {

    if (!confirm("Deseja excluir este cadastro?")) return;

    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    listarCadastros();

}

listarCadastros()