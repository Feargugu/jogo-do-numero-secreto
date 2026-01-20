// let titulo = document.querySelector('h1')
// titulo.innerText = 'jogo do numero secreto'

// let paragrafo = document.querySelector ('p')
// paragrafo.innerHTML = 'escolha um numero entre 1 e 10'
let listaDeNumerosorteados = []
let numeroMaximoDeSorteio = 10
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 0;
let nome = prompt('digite seu nome!')

function exibirTextoNaTela (tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}
exibirMensagemInicial()

function exibirMensagemInicial() {
exibirTextoNaTela('h1','Jogo do numero secreto');
exibirTextoNaTela('p',`escolha um numero de 1 a 10 ${nome}!`);
}

function verificarChute()  {
   
    tentativas++;
   
    let chute = document.querySelector ('input').value;
   
    if (chute == numeroSecreto) {
       exibirTextoNaTela('h1', 'Acertou!'); 
       exibirTextoNaTela('p',`Voce acertou o numero secreto ${numeroSecreto} em ${tentativas} tentativas!`);
       document.getElementById('reiniciar').removeAttribute('disabled')
    } else {
      exibirTextoNaTela('h1', 'Voce errou!');
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p','O numero secreto e menor ');
        } else {
            exibirTextoNaTela('p','O numero secreto e maior ');
        }
    }
  limparCampo()
}

function gerarNumeroAleatorio () {
   let numeroEscolhido = parseInt(Math.random () * numeroMaximoDeSorteio + 1);
   let quantidadeDeElementosNaLista = listaDeNumerosorteados.length
  
   if (quantidadeDeElementosNaLista == numeroMaximoDeSorteio) {
    listaDeNumerosorteados = []
   }
  
   if (listaDeNumerosorteados.includes(numeroEscolhido)) {
     return gerarNumeroAleatorio()
       } else {
   listaDeNumerosorteados.push(numeroEscolhido)
   console.log(listaDeNumerosorteados)
      return numeroEscolhido 
   }
}
console.log (numeroSecreto);

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio()  
    limparCampo()
    tentativas = 0 
    exibirMensagemInicial()
    document.getElementById('reiniciar').setAttribute('disabled' , true)
}
