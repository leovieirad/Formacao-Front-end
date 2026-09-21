import {useState} from 'react'

const HookUseState = () => {
    // 1 - useSate
    let userName = 'Maria'
    const [name, setName] = useState('John')

    const changeNames = () => {
        userName = "João da Silva"

        setName("Leonardo da Silva")
    }

  return (
    <div>
        {/* 1 - useState */}
        <h2>useState</h2>
        <p>variável: {userName}</p>
        <p>useState: {name}</p>
        <button onClick={changeNames}>Mudar nome</button>
    </div>
  )
}

export default HookUseState