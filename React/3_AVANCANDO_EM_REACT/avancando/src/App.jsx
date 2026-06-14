import "./App.css";

// 2 - imagem em assets
import night from "./assets/city.jpg";

// 3 - useState
import Data from "./components/Data";

// 4 - renderização de lista
import ListRender from "./components/ListRender";

// 7 - renderização condicional
import ConditionalRender from "./components/ConditionalRender";

// 8 - props
import ShowUserName from "./components/ShowUserName";

// 9 - desestruturando props
import CarDetails from "./components/CarDetails";

// 11 - renderização de listas com componente
const cars = [
  {id: 1, brand: "Ferrari", color: "Vermelha", km:0},
  {id: 2, brand: "BMW", color: "Branco", km:10000},
  {id: 3, brand: "Lamborghini", color: "Prata", km:45000},
]

// 12 - fragments
import Fragment from "./components/Fragment";

// 13 - children
import Container from "./components/Container";

// 14 - função em prop
import ExecuteFunction from "./components/ExecuteFunction";

// 15 - state lift
import { useState } from "react";
import Message from "./components/Message";
import changeMessage from "./components/changeMessage";

function App() {
  // 15 - state lift
  const [message, setMessage] = useState("");
  
  const handleMessage = (msg) => {
    setMessage(msg);
  }

  // 14 - função em prop
  function showMessage() {
    console.log("Evento do componente pai")
  }

  return (
    <div className="App" style={{ paddingBottom: "500px" }}>
      <h1>Avançando em React</h1>
      {/* 1 - imagem em public */}
      <img src="/img1.jpg" alt="Alguma imagem" />
      {/* 2 - imagem em assets */}
      <img src={night} alt="Outra imagem" />
      {/* 3 - useState */}
      <Data />
      {/* 4 - render de lista */}
      <ListRender />
      {/* 7 - render condicional */}
      <ConditionalRender />
      {/* 8 - props */}
      <ShowUserName name="João" />
      {/* 9 - desestruturando props */}
      <CarDetails brand="Toyota" km={50000} color="Prata" />
      {/* 10 - reaproveitamento de componentes */}
      <CarDetails brand="Fiat" km={21123} color="Amarelo" />
      <CarDetails km={1000} brand="Volvo" color="Preto" />
      {/* 11 - renderização de listas com componetes */}
      {cars.map((car) => (
        <CarDetails
          key={car.id}
          brand={car.brand}
          km={car.km}
          color={car.color}
        />
      ))}
      {/* 12 - fragments */}
      <Fragment />
      {/* 13 - children */}
      <Container>
        <div>
          <h2>Teste</h2>
          <p>Meu container</p>
        </div>
      </Container>
      {/* 14 - função em prop */}
      <ExecuteFunction myFunction={showMessage} />
      {/* 15 - state lift */}
      <Message msg={message} />
      <ChangeMessage handleMessage={handleMessage} />
    </div>
  );
}

export default App;
