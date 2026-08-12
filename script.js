/* ==================================================
   ELEMENTOS DA TELA 1
================================================== */

const inputUpload =
    document.getElementById("meu-upload");

const previewFoto =
    document.getElementById("previewFoto");

const fotoPlaceholder =
    document.getElementById("fotoPlaceholder");

const nomeInput =
    document.getElementById("nome");

const btnContinuar =
    document.getElementById("btnContinuar");


/* ==================================================
   ELEMENTOS DA TELA 2
================================================== */

const telaPerfil =
    document.getElementById("telaPerfil");

const telaFeed =
    document.getElementById("telaFeed");

const nomeNavbar =
    document.getElementById("nomeNavbar");

const nomePerfilFeed =
    document.getElementById("nomePerfilFeed");

const nomePost =
    document.getElementById("nomePost");

const fotoNavbar =
    document.getElementById("fotoNavbar");

const fotoPerfilFeed =
    document.getElementById("fotoPerfilFeed");

const fotoPost =
    document.getElementById("fotoPost");

const fotoMenu =
    document.getElementById("fotoMenu");


/* ==================================================
   UPLOAD DA FOTO
================================================== */

inputUpload.addEventListener(
    "change",
    function (evento) {

        const arquivo =
            evento.target.files[0];


        // Nenhum arquivo selecionado

        if (!arquivo) {
            return;
        }


        // Verifica se é uma imagem

        if (!arquivo.type.startsWith("image/")) {

            alert(
                "Por favor, selecione uma imagem válida."
            );

            inputUpload.value = "";

            return;
        }


        // Cria leitor da imagem

        const leitor =
            new FileReader();


        leitor.onload =
            function (evento) {

                const imagem =
                    evento.target.result;


                /*
                 * Coloca a imagem
                 * dentro do círculo.
                 */

                previewFoto.src =
                    imagem;


                previewFoto.style.display =
                    "block";


                /*
                 * Esconde o texto
                 * "ADICIONAR FOTO".
                 */

                fotoPlaceholder.style.display =
                    "none";

            };


        /*
         * Lê a imagem como
         * Base64.
         */

        leitor.readAsDataURL(
            arquivo
        );

    }
);


/* ==================================================
   BOTÃO CONTINUAR
================================================== */

btnContinuar.addEventListener(
    "click",
    function () {


        /* ------------------------------------------
           PEGA O NOME
        ------------------------------------------- */

        let nomeUsuario =
            nomeInput.value.trim();


        /*
         * Se não digitou nada,
         * usa nome padrão.
         */

        if (nomeUsuario === "") {

            nomeUsuario =
                "kuromi_girl";

        }


        /*
         * Adiciona @ automaticamente.
         */

        if (
            !nomeUsuario.startsWith("@")
        ) {

            nomeUsuario =
                "@" + nomeUsuario;

        }


        /* ------------------------------------------
           TROCA DE TELA
        ------------------------------------------- */

        telaPerfil.classList.remove(
            "ativa"
        );

        telaFeed.classList.add(
            "ativa"
        );


        /* ------------------------------------------
           ENVIA O NOME
        ------------------------------------------- */

        nomeNavbar.textContent =
            nomeUsuario;

        nomePerfilFeed.textContent =
            nomeUsuario;

        nomePost.textContent =
            nomeUsuario;


        /* ------------------------------------------
           PEGA A FOTO
        ------------------------------------------- */

        let imagemUsuario =
            previewFoto.src;


        /*
         * Caso nenhuma foto tenha sido
         * selecionada.
         */

        if (
            !imagemUsuario ||
            imagemUsuario ===
            window.location.href
        ) {

            imagemUsuario =
                "https://i.pravatar.cc/150?img=47";

        }


        /* ------------------------------------------
           ENVIA A FOTO PARA O FEED
        ------------------------------------------- */

        fotoNavbar.src =
            imagemUsuario;

        fotoPerfilFeed.src =
            imagemUsuario;

        fotoPost.src =
            imagemUsuario;

        fotoMenu.src =
            imagemUsuario;

    }
);


/* ==================================================
   SISTEMA DE CURTIDA
================================================== */

const btnCurtir =
    document.getElementById(
        "btnCurtir"
    );

const contadorCurtidas =
    document.getElementById(
        "contadorCurtidas"
    );


let curtidas = 0;

let usuarioCurtiu = false;


/* ==================================================
   CLICK NO CURTIR
================================================== */

btnCurtir.addEventListener(
    "click",
    function () {


        /*
         * CURTIR
         */

        if (
            usuarioCurtiu === false
        ) {

            curtidas++;

            usuarioCurtiu =
                true;

            btnCurtir.classList.add(
                "curtido"
            );

            btnCurtir.textContent =
                "♥";

        }


        /*
         * DESCURTIR
         */

        else {

            curtidas--;

            usuarioCurtiu =
                false;

            btnCurtir.classList.remove(
                "curtido"
            );

            btnCurtir.textContent =
                "♡";

        }


        /* ------------------------------------------
           ATUALIZA CONTADOR
        ------------------------------------------- */

        contadorCurtidas.innerHTML =

            `<strong>
                ${curtidas}
                curtida${curtidas === 1 ? "" : "s"}
            </strong>`;

    }
);
