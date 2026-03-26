// 1 - variaáveis
// let nome = "Leonardo";

// console.log(nome);
// console.log("Leonardo");

// nome = "Leonardo Vieira";

// console.log(nome);

// const idade = 31;

// console.log(idade);

// idade = 32;

// console.log(typeof nome);

// console.log(typeof idade);

// 2 - mais sobre variáveis
// let 2teste = "inválido";
// let @teste = "inválido";

// let a = 10,
//   b = 20,
//   c = 30;

// console.log(a, b, c);

// const nomecompleto = "Leonardo Vieira";

// const nomeCompleto = "João Silva";

// console.log(nomecompleto);

// console.log(nomeCompleto);

// let _teste = "ok";
// let $teste = "ok";

// console.log(_teste, $teste);

// 3 - prompt
// const age = prompt("Digite a sua idade:");

// console.log(`Você tem ${age} anos.`);

// 4 - alert
// alert("Testando");

// const z = 10;

// alert(`O número é ${z}`);

// 5 - Math
// console.log(Math.max(5, 2, 10));

// console.log(Math.floor(5.14));

// console.log(Math.ceil(5.14));

// // 6 - console
// console.log("teste!");

// console.error("erro!");

// console.warn("cuidado!");

// 7 - if
// const m = 10;

// if (m > 5) {
//   console.log("m é maior que 5");
// }

// const user = "João";

// if (user != "João") {
//   console.log("Usuário não é João");
// }

// if (user === "Maria") {
//   console.log("Olá Maria!");
// }

// console.log(user === "João", user === "Maria");

// // 8 - else
// const loggedIn = false;

// if (loggedIn) {
//   console.log("Usuário está logado");
// } else {
//   console.log("Usuário não está logado");
// }

// const q = 10;
// const w = 25;

// if (q > 5 && w > 20) {
//   console.log("Números mais altos");
// } else {
//   console.log("Números mais baixos");
// }

// // 9 - else if
// if (1 > 2) {
//   console.log("Teste");
// } else if (2 > 3) {
//   console.log("Teste 2");
// } else if (5 > 1) {
//   console.log("Agora sim!");
// }

// const userName = "Matheus";
// const userAge = 31;

// if (userName === "José") {
//   console.log("Bem vindo José!");
// } else if (userName === "Matheus" && userAge === 31) {
//   console.log("Olá Matheus! você tem 31 anos!");
// } else {
//   console.log("Nenhuma condição aceita!");
// }

// 10 - while

// let p = 0;

// while (p < 5) {
//   console.log(`Repetindo ${p}`);
//   p = p + 1;
// }

// // loop infinito
// let x = 10;

// while (x > 5) {
//   console.log(`Imprimindo ${x}`);
// }

// 11 - do while
// let o = 10;

// do {
//   console.log(`Valor de o: ${o}`);
//   o--;
// } while (o > 1);

// 12 - for
// for (let t = 0; t < 10; t++) {
//   console.log("Repetindo algo...");
// }

// let r = 10;

// for (r; r > 0; r = r - 1) {
//   console.log(`O r está diminuindo: ${r}`);
// }

// 13 - identação
// for (let u = 0; u < 10; u++) {
//   if (u * 2 > 10) {
//     console.log(`Maior que 10! ${u}`);
//   } else {
//     if (u / 2 === 0) {
//       console.log("deu 0");
//     }
//   }
// }

// 14 - break
// for (let g = 20; g > 10; g--) {
//   console.log(`Valor de g é: ${g}`);

//   if (g === 15) {
//     console.log("o g é 15!");
//     break;
//   }
// }

// 15 - continue
// for (let s = 1; s < 10; s = s + 1) {
//   // operador resto = %
//   if (s % 2 === 0) {
//     console.log("Número par!");
//     continue;
//   }
//   console.log(s);
// }

// 16 - switch
const job = "Designer";

switch (job) {
  case "Programador":
    console.log("Você é um programador!");
    break;
  case "Advogado":
    console.log("Você é um advogado!");
    break;
  case "Engenheiro":
    console.log("Você é um engenheiro!");
    break;
  default:
    console.log("Profissão não encontrada!");
}

// switch "errado"
const l = 100;

switch (l) {
  case 200:
    console.log("l é 200!");
    break;
  case 100:
    console.log("l é 100!");
    break;
  case 10:
    console.log("l é 10!");
    break;
  default:
    console.log("l não foi encontrado!");
}

// 4 - escopo aninhado
let m = 10;

function escopoAninhado() {
  let m = 20;

  if (true) {
    let m = 30;

    if (true) {
      let m = 40;

      console.log(m);
    }

    console.log(m);
  }
  console.log(m);
}

escopoAninhado();

console.log(m);

// 5 - arrow function
const testeArrow = () => {
  console.log("Esta é uma arrow function");
};

testeArrow();

const parOuImpar = (n) => {
  if (n & (2 === 0)) {
    console.log("Par");
    return;
  }
};

parOuImpar(5);

parOuImpar(10);

// 6 - mais sobre arrow functions
const raizQuadrada = (x) => {
  return x * x;
};

console.log(raizQuadrada(4));

const raizQuadrada2 = (x) => x * x;

console.log(raizQuadrada2(5));

console.log(raizQuadrada(12));

const helloworld = () => console.log("Hello World!");

helloworld();

// 7 - parametro opcional

const multiplication = function (m, n) {
  if (n === undefined) {
    return m * 2;
  } else {
    return m * n;
  }
};

console.log(multiplication(5));

console.log(multiplication(2, 4));

const greeting = (name) => {
  if (!name) {
    console.log("Olá!");
    return;
  }

  console.log(`Olá, ${name}!`);
};

greeting();

greeting("Leonardo");

// 8 - valor defaulft
const customGreeting = (name, greet = "Olá") => {
  return `${greet}, ${name}!`;
};

console.log(customGreeting("Matheus"));

console.log(customGreeting("João", "Bom dia"));

const repeatText = (text, repeat = 2) => {
  for (let i = 0; i < repeat; i++) {
    console.log(text);
  }
};

repeatText("Testando");

repeatText("Agora repete 5 vezes", 5);

// 9 - closure

function someFunction() {
  let txt = "Alguma coisa";

  function display() {
    console.log(txt);
  }

  display();
}

someFunction();

// 10 - mais sobre closure
const multiplicationClosure = (n) => {
  return (m) => {
    return n * m;
  };
};

const c1 = multiplicationClosure(5);

const c2 = multiplicationClosure(10);

console.log(c1);

console.log(c2);

console.log(c1(5));

console.log(c2(10));

// 11 - recursion
const untilTen = (n, m) => {
  if (n < 10) {
    console.log("A função parou de executar!");
  } else {
    const x = n - m;

    console.log(x);

    untilTen(x, m);
  }
};

untilTen(100, 7);

// infinite recursion
// function run(){
//   console.log("Executando...");
//   run();
// }

// run();

function factorial(x) {
  if (x === 0) {
    return 1;
  } else {
    return x * factorial(x - 1);
  }
}

const num = 6;

const result = factorial(num);

console.log(`O fatorial de ${num} é ${result}`);

// 6 - criando e deletando propriedades
const car = {
  engine: 2.0,
  brand: "VW",
  model: "Tiguan",
  km: 20000,
};

console.log(car);

car.doors = 4;

console.log(car);

delete car.km;

console.log(car);

// 7 - mais sobre objetos
const obj = {
  a: "teste",
  b: true,
};

console.log(obj instanceof Object);

const obj2 = {
  c: [],
};

Object.assign(obj2, obj);

console.log(obj2);

console.log(obj);

// 8 - conhecendo melhor os objetos
console.log(Object.keys(obj));
console.log(Object.keys(obj2));
console.log(Object.keys(car));

console.log(Object.entries(car));

// 9 - Mutação
const a = {
  name: "Leonardo",
};

const b = a;

console.log(a);
console.log(b);

console.log(a === b);

a.age = 31;

console.log(a);
console.log(b);

delete b.age;

console.log(a);
console.log(b);