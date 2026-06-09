var btnAcessibilidade = document.getElementById("btn-acessibilidade");

function aplicarFonteAmpliada(ampliada) {
    if (ampliada) {
        document.documentElement.classList.add("fonte-ampliada");
    } else {
        document.documentElement.classList.remove("fonte-ampliada");
    }
    if (btnAcessibilidade) {
        btnAcessibilidade.setAttribute("aria-pressed", ampliada ? "true" : "false");
    }
}

if (localStorage.getItem("fonteAmpliada") === "sim") {
    aplicarFonteAmpliada(true);
}

if (btnAcessibilidade) {
    btnAcessibilidade.addEventListener("click", function () {
        var ampliada = !document.documentElement.classList.contains("fonte-ampliada");
        aplicarFonteAmpliada(ampliada);
        localStorage.setItem("fonteAmpliada", ampliada ? "sim" : "nao");
    });
}
