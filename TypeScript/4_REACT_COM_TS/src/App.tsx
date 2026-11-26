import React from "react";

// 4 - importação de componentes
import FirstComponent from "./components/FirstComponent";

// 5 - desestruturação de props
import SecondComponent from "./components/SecondComponent";
import Destructuring, { Category } from "./components/Destructuring";

// 6 - useState
import State from "./components/State";

function App() {
  // 1 - variáveis
  const name: string = "Leo";
  const age: number = 21;
  const isWorking: boolean = false;

  // 2 - funções
  function userGreeting(name: string): string {
    return `Seja bem-vindo, ${name}`;
  }

  return (
    <div className="App">
      <h1>TypeScript com React</h1>
      <h2>Nome: {name}</h2>
      <h2>Idade: {age}</h2>
      {isWorking && <p>Está trabalhando!</p>}
      <h3>{userGreeting(name)}</h3>
      <FirstComponent />
      <SecondComponent name="Leo" />
      <Destructuring
        title="Primeiro post"
        content="Algum conteúdo"
        commentsQty={10}
        tags={["ts", "js"]}
        category={Category.TS}
      />
      <Destructuring
        title="Segundo post"
        content="Outro conteúdo"
        commentsQty={5}
        tags={["python"]}
        category={Category.P}
      />
      <State />
    </div>
  );
}

export default App;
