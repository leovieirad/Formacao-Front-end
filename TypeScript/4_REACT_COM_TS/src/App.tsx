import React from "react";

function App() {
  // 1 - variáveis
  const name: string = "Leo";
  const age: number = 21;
  const isWorking: boolean = false;

  return (
    <div className="App">
      <h1>TypeScript com React</h1>
      <h2>Nome: {name}</h2>
      <h2>Idade: {age}</h2>
      {isWorking && <p>Está trabalhando!</p>}
    </div>
  );
}

export default App;
