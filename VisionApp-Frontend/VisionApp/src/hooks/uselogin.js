// src/hooks/useLogin.js
import { useState } from 'react'

export function useLogin() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErro('')

    const payload = {
      username,
      password,
      rememberMe,
    }

    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
      const response = await fetch(`${baseUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Falha ao autenticar')
      }

      console.log('Login realizado com sucesso:', data)
      // Exemplo: salvar token no localStorage ou redirecionar
    } catch (err) {
      setErro(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Devolve tudo o que a tela precisa usar
  return {
    username,
    setUsername,
    password,
    setPassword,
    rememberMe,
    setRememberMe,
    handleSubmit,
    loading,
    erro,
  }
}