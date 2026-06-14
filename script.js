let usuario =
JSON.parse(
    sessionStorage.getItem("usuarioLogado")
);

if(!usuario)
{
    window.location.href = "index.html";
}

if(usuario.tipo !== "admin")
{
    window.location.href = "boasvindas.html";
}

let funcionarios =
JSON.parse(
    localStorage.getItem("funcionarios")
) || [];

document
.getElementById("btnCadastrar")
.addEventListener(
    "click",
    cadastrarFuncionario
);

listarFuncionarios();

function cadastrarFuncionario()
{
    let nome =
    document.getElementById("nome").value;

    let email =
    document.getElementById("email").value;

    let cargo =
    document.getElementById("cargo").value;

    let departamento =
    document.getElementById("departamento").value;

    let senha =
    document.getElementById("senha").value;

    if(
        nome === "" ||
        email === "" ||
        cargo === "" ||
        departamento === "" ||
        senha === ""
    )
    {
        alert("Preencha todos os campos.");
        return;
    }

    let funcionario =
    {
        id: Date.now(),

        nome: nome,

        email: email,

        cargo: cargo,

        departamento: departamento,

        senha: senha
    };

    funcionarios.push(funcionario);

    salvarLocalStorage();

    listarFuncionarios();

    limparFormulario();
}

function salvarLocalStorage()
{
    localStorage.setItem(
        "funcionarios",
        JSON.stringify(funcionarios)
    );
}

function listarFuncionarios()
{
    let lista =
    document.getElementById(
        "listaFuncionarios"
    );

    lista.innerHTML = "";

    for(let funcionario of funcionarios)
    {
        let card =
        document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <h3>${funcionario.nome}</h3>

            <p>
                <strong>Email:</strong>
                ${funcionario.email}
            </p>

            <p>
                <strong>Cargo:</strong>
                ${funcionario.cargo}
            </p>

            <p>
                <strong>Departamento:</strong>
                ${funcionario.departamento}
            </p>
        `;

        lista.appendChild(card);
    }

    atualizarQuantidade();
}

function atualizarQuantidade()
{
    document.getElementById(
        "quantidade"
    ).innerText =
    `Total de Funcionários: ${funcionarios.length}`;
}

function limparFormulario()
{
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("cargo").value = "";
    document.getElementById("departamento").value = "";
    document.getElementById("senha").value = "";
}

document
.getElementById("logout")
.addEventListener(
    "click",
    sair
);

function sair()
{
    sessionStorage.removeItem(
        "usuarioLogado"
    );

    window.location.href = "index.html";
}