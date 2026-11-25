import React from "react";

// 4 - importação de componentes
import FirstComponent from "./components/FirstComponent";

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
    </div>
  );
}

export default App;
