import React from "react";

function Events() {
  const handleClick = (e) => {
    console.log("Executou");
    console.log(e);
  };

  return (
    <div>
      <div>
        <button onClick={() => console.log("Testando um evento")}>
          Clique aqui
        </button>
      </div>
      {/* 7 - Evento com função */}
      <div>
        <button onClick={handleClick}>Clique aqui - com função</button>
      </div>
    </div>
  );
}

export default Events;
