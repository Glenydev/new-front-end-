const meuUpload = document.getElementById("meuUpload");
const fotoPerfil = document.getElementById("fotoPerfil");
const campoNome = document.getElementById("nome");
const botaoContinuar = document.getElementById("salvar");

let nome = "";
let url_imagem = "";


//escolher foto

inputFoto.addEventListener("change", function (event) {

    const arquivo = event.target.files[0];

    if (arquivo) {

        url_imagem = arquivo.name;

        console.log("Imagem selecionada:", url_imagem);

        // Mostra a foto escolhida
        const leitor = new FileReader();

        leitor.onload = function (event) {

            fotoPerfil.src = event.target.result;

        };

        leitor.readAsDataURL(arquivo);

    } else {

        console.log("Nenhum arquivo foi selecionado ❤️");

    }
});


//botão

botaoContinuar.addEventListener("click", function () {

    nome = campoNome.value;

    console.log("Nome:", nome);

    criarusuario();

});


//post

async function criarusuario() {

    const novo = {
        nome: nome,
        url: url_imagem
    };

    try {

        const response = await fetch("http://localhost:3000/alunos", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(novo)

        });

        const dados = await response.json()

        console.log(dados)

    } catch (erro) {

        console.log("Erro ao criar usuário:", erro);

    }

}