// Lista vazia para armazenar os numeros sorteados
let listadeNumerosSort = [];
let numeroLimite = 10;
let numeroSecret = gerarNumAleat();
//essa variavel foi criada para contar o número de tentativas
let tentativas = 1;

//funcção pré-definida para alterar textos na HTML
function exibirTextoNaTela (tag,texto){
    let campo = document.querySelector(tag)
    campo.innerHTML = texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }}

exibirMensagemInicial();

//Foi criada uma função para saber se o botão foi clicado, sendo que a resposta aparece no console.
function verificarchute() {
    let chute = document.querySelector('input').value;
    if(chute == numeroSecret){
        exibirTextoNaTela('h1','Acertou!');
        // essa variavel foi criada para dizer se deve ser exibido tentativas ou tentativa,
        // dependendo do numero de chutes.
        let tentativaOutentativas = tentativas > 1 ? 'tentativas' : 'tentativa'
            exibirTextoNaTela('p',`Você descobriu o numero secreto com ${tentativas} ${tentativaOutentativas}`);
            //Fazer funcionar o botão de "Novo jogo"
            document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        if(chute > numeroSecret){
            exibirTextoNaTela('p','O número é um pouco menor');
        } else{
            exibirTextoNaTela('p','O número é um pouco maior');
        }
        //após cada chute, a variavel "tentativas" será encrementada.
        tentativas++
        limparCampo();
    }
}
//Função criada para gerar um valor de numero aleatório de 1 a 10, toda vez que o jogo for executado.
function gerarNumAleat() {
   let numeroEscolhido = parseInt(Math.random() * 10 + 1);
   let quantidadeElementosNaLista = listadeNumerosSort.length;

   if (quantidadeElementosNaLista == numeroLimite) {
    listadeNumerosSort = [];
   }
   // o metodo includes verifica se o elemento está na lista
   if (listadeNumerosSort.includes(numeroEscolhido)){
    return gerarNumAleat();
   } else {
    // o metodo push adiciona o elemento dentro do parenteses ao array
    listadeNumerosSort.push(numeroEscolhido);
    return numeroEscolhido;
   }
}
 //função criada para limpar o campo dos chutes após cada rodada
function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}
function exibirMensagemInicial() {
     exibirTextoNaTela('h1','Jogo do Número Secreto');
    exibirTextoNaTela('p',"Digite um número de 1 a 10");
}
function reiniciarJogo() {
    limparCampo();
    numeroSecret = gerarNumAleat();
    tentativas = 1;
    exibirMensagemInicial();
    //criada para manter o botão "Novo jogo" desabilitado enquanto alguém não ganhar o jogo.
     document.getElementById('reiniciar').setAttribute('disabled', true);
}