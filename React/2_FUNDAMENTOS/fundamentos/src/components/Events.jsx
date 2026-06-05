import React from "react";

function Events() {
  return (
    <div>
      <div>
        <button onClick={() => console.log("Testando um evento")}>
          Clique aqui
        </button>
      </div>
    </div>
  );
}

export default Events;
