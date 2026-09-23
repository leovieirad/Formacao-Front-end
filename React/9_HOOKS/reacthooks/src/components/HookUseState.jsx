import {useState} from 'react'

const HookUseState = () => {
    // 1 - useSate
    const [userName, setUserName] = useState('Maria')
    const [name, setName] = useState('John')

    const changeNames = () => {
        setUserName('João da Silva')

        setName('Leonardo da Silva')
    }

    // 2 - useState e input
    const [age, setAge] = useState(18)

    const handleSubmit = (e) => {
        e.preventDefault()
        

        console.log(age)
    }

  return (
    <div>
        {/* 1 - useState */}
        <h2>useState</h2>
        <p>variável: {userName}</p>
        <p>useState: {name}</p>
        <button onClick={changeNames}>Mudar nome</button>
        {/* 2 - useState e input */}
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Idade" value={age} onChange={(e) => setAge(e.target.value)} />
            <input type="submit" value="Enviar" />
        </form>
        <p>Você tem {age} anos.</p>
        <hr />
    </div>
  )
}

export default HookUseState