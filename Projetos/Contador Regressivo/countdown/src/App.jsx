import Title from './components/Title'
import Counter from './components/Counter'
import NewYear from './assets/newyear.jpg'
import './App.css'

function App() {

  return (
    <div className="App" style={{backgroundImage: `url(${NewYear})`}}>
      <div className="container">
        <Title title="Contagem regressiva para 2027" />
        <div className="countdown-container">
          <Counter title="Dias" number={2} />
          <Counter title="Horas" number={5} />
          <Counter title="Minutos" number={30} />
          <Counter title="Segundos" number={45} />
        </div>
      </div>
    </div>
  )
}

export default App
