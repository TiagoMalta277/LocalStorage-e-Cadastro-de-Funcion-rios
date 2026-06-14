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

document
.getElementById("titulo")
.innerText =
`Bem-vindo(a), ${usuario.nome}`;

document
.getElementById("email")
.innerText =
`E-mail: ${usuario.email}`;

document
.getElementById("cargo")
.innerText =
`Cargo: ${usuario.cargo}`;

document
.getElementById("departamento")
.innerText =
`Departamento: ${usuario.departamento}`;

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