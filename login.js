document
.getElementById("btnEntrar")
.addEventListener(
    "click",
    login
);

function login()
{
    let email =
    document.getElementById("email").value;

    let senha =
    document.getElementById("senha").value;

    if(
        email === "admin" &&
        senha === "1234"
    )
    {
        sessionStorage.setItem(
            "usuarioLogado",
            JSON.stringify({
                tipo:"admin"
            })
        );

        window.location.href = "cadastro.html";

        return;
    }

    let funcionarios =
    JSON.parse(
        localStorage.getItem(
            "funcionarios"
        )
    ) || [];

    let funcionario =
    funcionarios.find(
        f =>
        f.email === email &&
        f.senha === senha
    );

    if(funcionario)
    {
        sessionStorage.setItem(
            "usuarioLogado",
            JSON.stringify(funcionario)
        );

        window.location.href =
        "boasvindas.html";
    }
    else
    {
        document
        .getElementById("mensagem")
        .innerText =
        "Login inválido.";
    }
}