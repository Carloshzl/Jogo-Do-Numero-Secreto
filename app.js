let numeroJaSorteado = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroSecreto();
let tentativas = 1;

function exibirTextoNaTela (tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate: 1.2});
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', "Bem vindo ao jogo do Numero Secreto");
    exibirTextoNaTela('p', "Tente advinhar o numero secreto entre 1 e 10");
}

function limparcampo() {
    document.querySelector('input').value = '';
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    if (chute == numeroSecreto) {
        document.getElementById('reiniciar').removeAttribute('disabled');
        let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
        exibirTextoNaTela('h1', "Parabéns, você acertou o número seScreto!");
        exibirTextoNaTela('p', `O número secreto era ${numeroSecreto} e voce descobriu em ${tentativas} ${palavraTentativas}!`);
    } else if (chute > numeroSecreto) {
        exibirTextoNaTela('p', "O número secreto é menor");
        tentativas++;
        limparcampo();
    } else {
        exibirTextoNaTela('p', "O número secreto é maior");
        tentativas++;
        limparcampo();
    }
}

function gerarNumeroSecreto() {
    let numeroGerado = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = numeroJaSorteado.length;
    if (quantidadeDeElementosNaLista == numeroLimite) {
        numeroJaSorteado = [];
    }


    if (numeroJaSorteado.includes(numeroGerado)) {
        return gerarNumeroSecreto();
    } else {
        numeroJaSorteado.push(numeroGerado);
        return numeroGerado;
        console.log (numeroJaSorteado);
    }
}
    function reiniciarJogo() {
    console.log("Função reiniciarJogo foi chamada!");
    numeroSecreto = gerarNumeroSecreto();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
    limparcampo();
}

reiniciarJogo();