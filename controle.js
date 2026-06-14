let usuario =
JSON.parse(
    sessionStorage.getItem(
        "usuarioLogado"
    )
);

if(!usuario)
{
    window.location.href =
    "index.html";
}

if(usuario.tipo !== "admin")
{
    window.location.href =
    "boasvindas.html";
}

let funcionarios =
JSON.parse(
    localStorage.getItem(
        "funcionarios"
    )
) || [];

let lista =
document.getElementById(
    "listaFuncionarios"
);

for(let funcionario of funcionarios)
{
    let card =
    document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
        <h3>${funcionario.nome}</h3>

        <p>Email:
        ${funcionario.email}</p>

        <p>Cargo:
        ${funcionario.cargo}</p>

        <p>Departamento:
        ${funcionario.departamento}</p>
    `;

    lista.appendChild(card);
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

    window.location.href =
    "index.html";
}