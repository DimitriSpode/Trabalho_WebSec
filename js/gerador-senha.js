var LETRAS_MAIUSCULAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var LETRAS_MINUSCULAS = "abcdefghijklmnopqrstuvwxyz";
var NUMEROS = "0123456789";
var SIMBOLOS = "!@#$%&*-_+=";
var TODOS_CARACTERES = LETRAS_MAIUSCULAS + LETRAS_MINUSCULAS + NUMEROS + SIMBOLOS;

function caractereAleatorio(conjunto) {
    var indice = Math.floor(Math.random() * conjunto.length);
    return conjunto.charAt(indice);
}

function embaralharArray(lista) {
    for (var i = lista.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temporario = lista[i];
        lista[i] = lista[j];
        lista[j] = temporario;  
    }
    return lista;
}

function gerarSenha(tamanho) {
    var caracteres = [
        caractereAleatorio(LETRAS_MAIUSCULAS),
        caractereAleatorio(LETRAS_MINUSCULAS),
        caractereAleatorio(NUMEROS),
        caractereAleatorio(SIMBOLOS)
    ];

    for (var k = caracteres.length; k < tamanho; k++) {
        caracteres.push(caractereAleatorio(TODOS_CARACTERES));
    }

    embaralharArray(caracteres);
    return caracteres.join("");
}

var btnGerar = document.getElementById("btn-gerar");
var saidaSenha = document.getElementById("senha-gerada");
var selectTamanho = document.getElementById("tamanho-senha");
var btnCopiar = document.getElementById("btn-copiar");

function exibirSenha() {
    var tamanho = 16;
    if (selectTamanho) {
        tamanho = parseInt(selectTamanho.value, 10);
    }
    var senha = gerarSenha(tamanho);
    if (saidaSenha) {
        saidaSenha.textContent = senha;
        saidaSenha.classList.remove("senha-vazia");
    }
}

if (btnGerar) {
    btnGerar.addEventListener("click", exibirSenha);
}

if (btnCopiar && saidaSenha) {
    btnCopiar.addEventListener("click", function () {
        var texto = saidaSenha.textContent.trim();
        if (!texto || saidaSenha.classList.contains("senha-vazia")) {
            alert("Gere uma senha antes de copiar.");
            return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(texto).then(function () {
                alert("Senha copiada!");
            }).catch(function () {
                alert("Nao foi possivel copiar. Selecione e copie manualmente.");
            });
        } else {
            alert("Copie manualmente: " + texto);
        }
    });
}

