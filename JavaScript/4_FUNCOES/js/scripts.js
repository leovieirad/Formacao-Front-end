// 1 - criando uma função
function minhaFuncao() {
  console.log("Testando");
}

minhaFuncao(); // chamando a função
minhaFuncao(); // chamando a função

const minhaFuncaoEmVariavel = function () {
  console.log("Função em variável");
};

minhaFuncaoEmVariavel(); // chamando a função em variável

function funcaoComParametro(txt) {
  console.log(`Imprimindo: ${txt}`);
}

funcaoComParametro("Imprimindo alguma coisa");

funcaoComParametro("Outra função");
