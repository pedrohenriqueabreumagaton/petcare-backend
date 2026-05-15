const API_URL = "http://localhost:3000/alunos";

async function listarAlunos() {

    const res = await fetch(API_URL);
    const alunos = await res.json();

    const tabela = document.getElementById("tabelaAlunos");
    tabela.innerHTML = "";

    alunos.forEach(aluno => {
        tabela.innerHTML += `
        <tr>
            <td>${aluno.id}</td>
            <td>${aluno.nome}</td>
            <td>${aluno.email}</td>
            
            <td>
            <button onclick="abrirEditar(${aluno.id}, '${aluno.nome}', '${aluno.email}')">Editar</button>
            <button onclick="excluirAluno(${aluno.id})">Excluir</button>
            </td>
        </tr>`
    });
}

async function adicionarAluno() {
    
    const nome = document.getElementById("nomeAdd").value;
    const email = document.getElementById("emailAdd").value;

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email })
    });

    fecharModal("modalAdicionar");
    listarAlunos();

}

async function editarAluno() {
    const id = document.getElementById("idEdit").value;
    const nome = document.getElementById("nomeEdit").value;
    const email = document.getElementById("emailEdit").value;

    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email })
    });

    fecharModal("modalEditar");
    listarAlunos();

}

function abrirModalAdicionar() {
    document.getElementById("modalAdicionar").style.display = "flex";
}

function abrirEditar(id, nome, email) {
    
    document.getElementById("idEdit").value = id;
    document.getElementById("nomeEdit").value = nome;
    document.getElementById("emailEdit").value = email;

    document.getElementById("modalEditar").style.display = "flex";
}

function fecharModal(id) {
    document.getElementById(id).style.display = "none";
}

async function excluirAluno(id) {

    if (!confirm("Deseja excluir este aluno?")) return;

    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    listarAlunos();
    
}

listarAlunos()