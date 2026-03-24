let listaNumeroSorteados = []
let numeroLimite = 10
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirmensageminicial(){
    exibirTextoNaTela('h1', 'Jogo do número secreto');
exibirTextoNaTela('p', 'Escolha um numero entre 1 e 10');
}

exibirmensageminicial();



function verificarChute() {
    let chute = document.querySelector('input').value;

    if(chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Voce acertou!!!');
        let palavratentativa = tentativas > 1 ? 'tentativas' : 'tentativa'
        let mensagemTentativas = `voce descobriu o numero secreto (${numeroSecreto}) com ${tentativas} ${palavratentativa}!`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if(chute > numeroSecreto ) {
            exibirTextoNaTela('p', 'O numero secreto e menor');
        } else {
            exibirTextoNaTela('p','o numero secreto e maior');
        }
        tentativas++;
        limparCampo()
    }
}

function gerarNumeroAleatorio() {
   let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
   let quantidadeDeElementosNaLista = listaNumeroSorteados.length;

if(quantidadeDeElementosNaLista == numeroLimite) {
    listaNumeroSorteados = []
}

   if(listaNumeroSorteados.includes(numeroEscolhido)){
       return gerarNumeroAleatorio();
   }else{
       listaNumeroSorteados.push(numeroEscolhido);
       console.log(listaNumeroSorteados);
       return numeroEscolhido;
   }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';

}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirmensageminicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}