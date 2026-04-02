// PEGAR ELEMENTOS
let form = document.getElementById("formCadastro");
let lista = document.getElementById("lista");
let erro = document.getElementById("erro");
let btnDark = document.getElementById("toggleDark");

// CAMPOS
let nome = document.getElementById("nome");
let email = document.getElementById("email");
let telefone = document.getElementById("telefone");
let empresa = document.getElementById("empresa");
let cargo = document.getElementById("cargo");

// EVENTO FORM
form.addEventListener("submit", function(e){
    e.preventDefault(); // impede reload

    // VALIDAÇÃO
    if(
        nome.value === "" ||
        email.value === "" ||
        telefone.value === "" ||
        empresa.value === "" ||
        cargo.value === ""
    ){
        erro.innerText = "Preencha todos os campos!";
        return;
    }

    erro.innerText = "";

    // CRIAR CARD
    let card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <p><b>Nome:</b> ${nome.value}</p>
        <p><b>Email:</b> ${email.value}</p>
        <p><b>Telefone:</b> ${telefone.value}</p>
        <p><b>Empresa:</b> ${empresa.value}</p>
        <p><b>Cargo:</b> ${cargo.value}</p>
    `;

    // BOTÃO REMOVER
    let btnRemove = document.createElement("button");
    btnRemove.innerText = "Remover";
    btnRemove.classList.add("remove");

    btnRemove.addEventListener("click", function(){
        card.remove();
    });

    card.appendChild(btnRemove);
    lista.appendChild(card);

    // LIMPAR FORM
    form.reset();
});

// MODO ESCURO
btnDark.addEventListener("click", function(){
    document.body.classList.toggle("dark-mode");
});

// TECLA ESC LIMPA FORM
document.addEventListener("keydown", function(e){
    if(e.key === "Escape"){
        form.reset();
        erro.innerText = "";
    }
});