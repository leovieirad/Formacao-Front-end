import {data} from "./data/data";

import {useState} from "react";

import ImcCalc from "./components/ImcCalc";
import ImcTable from "./components/ImcTable";

import "./App.css";

function App() {

  const calcImc = (w, weight, height) => {
    e.preventDefault();
    console.log("Executou")
  }

  const [imcData, setImc] = useState("");
  const [info, setInfo] = useState("");
  const [infoClass, setInfoClass] = useState("");


  return (
    <div className="container">
      {!imc ? (
        <ImcCalc calcImc={calcImc} />
      ) : (
        <ImcTable />
      )}
    </div>
  );
}

export default App;
