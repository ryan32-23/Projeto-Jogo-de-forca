// Função que atualiza a palavra oculta
function atualizarPalavraOculta(palavraOculta, letraDigitada, palavraEscolhida) {
  let palavraOcultaArray = palavraOculta.split('') // converte a palavra oculta em um array de caracteres

  for (let i = 0; i < palavraEscolhida.length; i++) { 
    if (palavraEscolhida[i] === letraDigitada) { 
      palavraOcultaArray[i] = letraDigitada // Atualiza o caractere correspondente no array da palavra oculta
    }
  }

  return palavraOcultaArray.join('') // Converte o array de volta para uma string e retorna
}

// Função valida se a letra digitada é válida (uma única letra do alfabeto)
function validarLetraDigitada(letraDigitada){
  if(letraDigitada.length === 1 && letraDigitada.match(/[a-z]/)){
    return true
  } else {
    return false
  }
}

function verificarJogoGanho(palavraOculta, palavraEscolhida) {
  if(palavraOculta === palavraEscolhida) {
    return true
  } else {
    return false
  }
}


// Função verifica se a letra digitada está presente na palavra escolhida
function verificarLetraPresenteNaPalavra(palavraEscolhida, letraDigitada){
  if(palavraEscolhida.includes(letraDigitada)){
    return true
  } else {
    return false
  }
}


function jogadasRestantes(erros) {
  return 4 - erros
}

// Função exibe a mensagem de fim de jogo
function exibirMensagemFimDeJogo(statusJogo) {
  if (statusJogo === 'venceu') {
    console.log("\n--------------VOCÊ VENCEU!!-------------");
  } else {
    console.log("\n--------------VOCÊ PERDEU!!-------------");
  }
}

export {
  validarLetraDigitada,
  verificarJogoGanho,
  verificarLetraPresenteNaPalavra,
  jogadasRestantes,
  atualizarPalavraOculta,
  exibirMensagemFimDeJogo
};