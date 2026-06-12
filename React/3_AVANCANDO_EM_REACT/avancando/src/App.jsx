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

function App() {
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
    </div>
  );
}

export default App;
