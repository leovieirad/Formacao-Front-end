const changeMessage = (handleMessage) => {
    const messages = ["Olá, Mundo!", "Olá, React!", "Olá, Avançando em React!"];


  return (
    <div>
        <button onClick={() => handleMessage(messages[0])}>1</button>
        <button onClick={() => handleMessage(messages[1])}>2</button>
        <button onClick={() => handleMessage(messages[2])}>3</button>
    </div>
  )
}

export default changeMessage