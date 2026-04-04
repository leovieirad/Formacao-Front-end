// 1 - métodos
const animal = {
  nome: "Bob",
  latir: function () {
    console.log("Au au!");
  },
};

console.log(animal.nome);

animal.latir();

// Aprofundando em métodos
const pessoa = {
  nome: "Matheus",

  getNome: function () {
    return this.nome;
  },

  setNome: function (novoNome) {
    this.nome = novoNome;
  },
};

console.log(pessoa.nome);

console.log(pessoa.getNome());

pessoa.setNome("João");

console.log(pessoa.getNome());