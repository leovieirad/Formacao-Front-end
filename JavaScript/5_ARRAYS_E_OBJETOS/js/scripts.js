// // 1 - arrays
// const lista = [1, 2, 3, 4, 5];

// console.log(lista);

// console.log(typeof lista);

// const items = ["Leo", true, 2, 4.12, []];

// console.log(items);

// // 2 - mais sobre arrays
// const arr = ["a", "b", "c", "d", "e"];

// console.log(arr[0]);

// console.log(arr[2]);

// console.log(arr[83]);

// // 3 - propriedades
// const numbers = [5, 3, 4];

// console.log(numbers.length);

// console.log(numbers["length"]);

// const myName = "Leo";

// console.log(myName.length);

// // 4 - métodos
// const otherNumbers = [1, 2, 3];

// const allNumbers = numbers.concat(otherNumbers);

// console.log(allNumbers);

// const text = "algum texto";

// console.log(text.toUpperCase());

// console.log(typeof text.toUpperCase());

// console.log(text.indexOf("g"));

// // 5 - objetos
// const person = {
//   name: "Leo",
//   age: 21,
//   job: "Programador",
// };

// console.log(person);

// console.log(person.name);

// console.log(person.name.length);

// console.log(typeof person);

// 10 - loop em array
// const users = ["Matheus", "João", "Maria", "Miguel"];

// for (let i = 0; i < users.length; i++) {
//   console.log(`Listando o usuário: ${users[i]}`);
// }

// // 11 - push e pop
// const array = ["a", "b", "c"];

// array.push("d");

// console.log(array);

// console.log(array.length);

// array.pop();

// console.log(array);

// const intemRemovido = array.pop();

// console.log(intemRemovido);

// console.log(array);

// array.push("z", "x", "y");

// console.log(array);

// // 12 - shift e unshift
// const letters = ["a", "b", "c"];

// const letter = letters.shift();

// console.log(letter);

// console.log(letters);

// letters.unshift("p", "q", "r");

// letters.unshift("z");

// console.log(letters);

// // 13 - indexOf e lastIndexOf
// const myElements = ["Morango", "Banana", "Uva", "Banana"];

// console.log(myElements.indexOf("Uva"));
// console.log(myElements.indexOf("Banana"));

// console.log(myElements[2]);
// console.log(myElements[myElements.indexOf("Banana")]);

// console.log(myElements.lastIndexOf("Banana"));

// console.log(myElements.indexOf("Abacaxi"));

// console.log(myElements.lastIndexOf("Abacaxi"));

// // 14 - slice
// const testSlice = ["a", "b", "c", "d", "e", "f"];

// const subArray = testSlice.slice(2, 4);

// console.log(subArray);

// console.log(testSlice);

// const subArray2 = testSlice.slice(2, 4 + 1);

// console.log(subArray2);

// const subArray3 = testSlice.slice(10, 20);

// console.log(subArray3);

// const subArray4 = testSlice.slice(2);

// console.log(subArray4);

// 15 - foreach
// const numbers = [1, 2, 3, 4, 5];

// numbers.forEach((numero) => {
//   console.log(`O número é: ${numero}`);
// });

// const posts = [
//   { title: "Primeiro post", category: "JavaScript" },
//   { title: "Segundo post", category: "HTML" },
//   { title: "Terceiro post", category: "CSS" },
// ];

// posts.forEach((post) => {
//   console.log(`Exibindo post: ${post.title} da categoria: ${post.category}`);
// });

// // 16 - includes
// const brands = ["Nike", "Adidas", "Puma"];

// console.log(brands.includes("Adidas"));

// console.log(brands.includes("Reebok"));

// if (brands.includes("Nike")) {
//   console.log("A marca Nike está presente na lista de marcas");
// }

// // 17 - reverse
// const reverseTest = [1, 2, 3, 4, 5];

// reverseTest.reverse();

// console.log(reverseTest);

// 18 - trim
// const trimTest = " testando \n ";

// console.log(trimTest);

// console.log(trimTest.trim());

// console.log(trimTest.length);

// console.log(trimTest.trim().length);

// // 19 - padstart
// const testePadStart = "1";

// const newNumber = testePadStart.padStart(4, "0");

// console.log(testePadStart);

// console.log(newNumber);

// const testePadEnd = newNumber.padEnd(10, "0");

// console.log(testePadEnd);

// // 20 - split
// const frase = "O rato roeu a roupa do rei de Roma";

// const arrayDaFrase = frase.split(" ");

// console.log(arrayDaFrase);

// // 21 - join
// const fraseDeNovo = arrayDaFrase.join(" ");

// console.log(fraseDeNovo);

// const itensParaComprar = ["Leite", "Pão", "Ovos"];

// const fraseDeCompra = `Preciso comprar ${itensParaComprar.join(", ")}.`;

// console.log(fraseDeCompra);

// // 22 - repeat
// const palavra = "Testando ";

// console.log(palavra.repeat(5));

// // 23 - rest operator

// const somaInfinita = (...args) => {
//   let total = 0;

//   for (let i = 0; i < args.length; i++) {
//     total += args[i];
//   }
//   return total;
// };

// console.log(somaInfinita(1, 2, 3));

// console.log(somaInfinita(1, 2, 3, 4, 5, 6, 7, 8, 9, 10));

// 24 - for of
const somaInfinita2 = (...args) => {
  let total = 0;

  for (num of args) {
    total += num;
  }

  return total;
};

console.log(somaInfinita2(1, 2, 3));

console.log(somaInfinita2(1, 2, 3, 4, 5, 6, 7, 8, 9, 10));

// 25 - destructuring em objetos
const userDetails = {
  firstName: "Leo",
  lastName: "Vieira",
  age: 21,
  job: "Programador",
};

const { firstName, lastName, age, job } = userDetails;

console.log(firstName, lastName, age, job);

// renomear variaveis
const { firstName: primeiroNome } = userDetails;

console.log(firstName);

// 26 - destructuring em arrays
const myList = ["Avião", "Carro", "Barco", "Moto"];

const [veiculoA, veiculoB, veiculoC] = myList;

console.log(veiculoA, veiculoB, veiculoC);

// 27 - JSON
const myJson =
  '{"name": "Leo", "age": 21, "skills": ["JavaScript", "HTML", "CSS"]}';

console.log(myJson);
console.log(typeof myJson);

// 28 - JSON para objeto e objeto para JSON
const myObject = JSON.parse(myJson);

console.log(myObject);

console.log(myObject.name);

console.log(typeof myObject);

// json invalido
const badJson = '{"name"; Leo, "age": 21}';

// const myBadObject = JSON.parse(badJson);

myObject.isOpenToWork = true;

console.log(myObject);

const myNewJson = JSON.stringify(myObject);

console.log(myNewJson);

console.log(typeof myNewJson);
