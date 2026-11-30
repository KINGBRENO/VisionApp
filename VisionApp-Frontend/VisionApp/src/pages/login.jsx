import { useState } from 'react'
import { api } from '../services/api'

function Login({ onVerMensagens, onVerConversas }) {
  const [showPassword, setShowPassword] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [erro, setErro] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (event) => {
    event.preventDefault()
    setErro('')
    setLoading(true)

    try {
      const response = await api.post('/auth/login', {
        username: username,
        senha: password,
      })

      sessionStorage.setItem('usuario', JSON.stringify(response.data.usuario))
      onVerMensagens()
    } catch (err) {
      const msg = err.response?.data?.status || 'Erro ao conectar com o servidor.'
      setErro(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-wa-chatBg wa-chat-pattern text-wa-text font-sans antialiased">
      <header className="h-16 w-full px-6 bg-wa-panel/80 backdrop-blur-xl border-b border-wa-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-primary to-wa-accent flex items-center justify-center font-bold text-white shadow-sm shrink-0">
            <span className="text-sm tracking-wider">VA</span>
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-wa-text leading-tight">
              VisionApp
            </span>
            <span className="hidden sm:block text-[11px] text-wa-textMuted tracking-wide">
              Mensageria Inteligente com Reconhecimento de Imagens e Conversas Privadas
            </span>
          </div>
        </div>


      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-6">
        <div className="w-full max-w-md bg-wa-panel/95 rounded-2xl px-8 py-7 shadow-2xl border border-wa-border">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-linear-to-tr from-primary to-wa-accent flex items-center justify-center font-bold text-white shadow-md mb-3">
              <span className="text-lg tracking-wider">VA</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-wa-text">
              VisionApp
            </h1>
            <p className="text-xs text-wa-textMuted mt-1">
              Entre com seu usuário e senha para acessar suas conversas
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleLogin}>
            <div>
              <label
                className="block text-left text-xs font-medium text-wa-textMuted mb-1.5"
                htmlFor="nome"
              >
                Username
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-wa-textMuted text-[20px] pointer-events-none">
                  person
                </span>
                <input
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-wa-header text-wa-text placeholder:text-wa-textMuted text-sm border border-wa-border/60 outline-none transition-colors focus:border-wa-accent"
                  id="nome"
                  placeholder="Ex: henri"
                  required
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label
                className="block text-left text-xs font-medium text-wa-textMuted mb-1.5"
                htmlFor="senha"
              >
                Senha de acesso
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-wa-textMuted text-[20px] pointer-events-none">
                  lock
                </span>
                <input
                  className="w-full h-11 pl-10 pr-11 rounded-xl bg-wa-header text-wa-text placeholder:text-wa-textMuted text-sm border border-wa-border/60 outline-none transition-colors focus:border-wa-accent"
                  id="senha"
                  placeholder="••••••••••••"
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  aria-label="Alternar visibilidade de senha"
                  className="absolute right-3 p-1 rounded text-wa-textMuted hover:text-wa-text transition-colors flex items-center justify-center cursor-pointer"
                  onClick={() => setShowPassword((prev) => !prev)}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {erro && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium">
                {erro}
              </div>
            )}

            <div className="pt-2">
              <button
                className="w-full h-11 rounded-xl bg-linear-to-r from-primary to-wa-accent hover:opacity-95 text-white text-sm font-semibold shadow-md transition-all flex items-center justify-center gap-2 group active:scale-[0.99] cursor-pointer disabled:opacity-60"
                disabled={loading}
                type="submit"
              >
                <span>{loading ? 'Entrando...' : 'Acessar Conta'}</span>
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

export default Login
