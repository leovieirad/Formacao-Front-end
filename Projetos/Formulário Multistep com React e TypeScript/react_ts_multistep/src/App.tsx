// Components
import UserForm from "./components/UserForm";
import ReviewForm from "./components/ReviewForm";
import Thanks from "./components/Thanks";

import { GrFormNext, GrFormPrevious } from "react-icons/gr";

// Hooks

// CSS

import "./App.css";

function App() {
  return (
    <div className="app">
      <div className="header">
        <h2>Deixe sua avaliação</h2>
        <p>
          Ficamos felizes com a sua compra, utilize o formulário abaixo para nos
          contar sobre a sua experiência com o produto e com a nossa loja.
        </p>
      </div>
      <div className="form-container">
        <p>passos</p>
        <form>
          <div className="inputs-container">
            <UserForm />
          </div>
          <div className="actions">
            <button>
              <GrFormPrevious />
              <span>Voltar</span>
            </button>
            <button>
              <span>Avançar</span>
              <GrFormNext />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
