var btnTema = document.getElementById("btn-tema");
var ICONE_COPIAR_CLARO = "assets/icon_copy_preto.png";
var ICONE_COPIAR_ESCURO = "assets/icon_copy_branco.png";

function atualizarIconeCopiar() {
    var iconeCopiar = document.getElementById("icone-copiar");
    if (!iconeCopiar) {
        return;
    }
    var modoEscuro = document.body.classList.contains("tema-escuro");
    iconeCopiar.src = modoEscuro ? ICONE_COPIAR_ESCURO : ICONE_COPIAR_CLARO;
}

function aplicarTema(escuro) {
    if (escuro) {
        document.body.classList.add("tema-escuro");
        if (btnTema) {
            btnTema.textContent = "Modo claro";
        }
    } else {
        document.body.classList.remove("tema-escuro");
        if (btnTema) {
            btnTema.textContent = "Modo escuro";
        }
    }
    atualizarIconeCopiar();
}

if (localStorage.getItem("tema") === "escuro") {
    aplicarTema(true);
}

if (btnTema) {
    btnTema.addEventListener("click", function () {
        var escuro = !document.body.classList.contains("tema-escuro");
        aplicarTema(escuro);
        localStorage.setItem("tema", escuro ? "escuro" : "claro");
    });
}
