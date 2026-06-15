import './MyForm.css'

import { useState } from 'react'

const MyForm = ({userName, userEmail}) => {
    // 3 - gerenciamento de dados
    const [name, setName] = useState(userName)
    const [email, setEmail] = useState(userEmail)

    const [bio, setBio] = useState("")

    const [role, setRole] = useState("")

    const handleName = (e) => {
        setName(e.target.value)
    }

    // 5 - envio de formulário
    const handleSubmit = (e) => {
        e.preventDefault()

        console.log(name, email, bio, role)

        // validação de dados
        // envio para backend

        // 7 - limpar o formulário
        setName("")
        setEmail("")
        setBio("")
        setRole("")
    }

  return (
    <div>
        {/* 1 - criação de form */}
        {/* 5 - envio de formulário */}
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name">Nome:</label>
                <input type="text" name="name" placeholder='Digite o seu nome' onChange={handleName} 
                // 6 - controlled inputs
                value={name} 
                />
            </div>
            {/* 2 - label envolvendo input */}
            <label htmlFor="email">
                <span>Email:</span>
                <input type="text" name="email" placeholder='Digite o seu email'
                // 4 - simplificando manipulção
                onChange={(e) => setEmail(e.target.value)} 
                // 6 - controlled inputs
                value={email || ''} 
                />
            </label>
            {/* 8 - textarea */}
            <label>
                <span>Bio:</span>
                <textarea name="bio" placeholder='Descrição do usuário' onChange={(e) => setBio(e.target.value)} value={bio} />
            </label>
            {/* 9 - select */}
            <label>
                <span>Função no sistema</span>
                <select name="role" onChange={(e) => setRole(e.target.value)} value={role}>
                    <option value="user">Usuário</option>
                    <option value="editor">Editor</option>
                    <option value="admin">Administrador</option>
                </select>
            </label>
            <input type="submit" value="Enviar" />
        </form>
    </div>
  )
}

export default MyForm