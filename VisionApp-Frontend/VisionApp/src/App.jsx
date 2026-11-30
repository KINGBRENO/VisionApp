import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import Login from './pages/login'
import Mensagens from './pages/mensagens'
import MensagemPrivada from './pages/mensagemPrivada'
import Conversa from './pages/Conversa'

function PaginaComVoltar({ children }) {
  const [menuAberto, setMenuAberto] = useState(false)
  const navigate = useNavigate()

  const handleDeslogar = () => {
    sessionStorage.removeItem('usuario')
    setMenuAberto(false)
    navigate('/')
  }

  return (
    <div className="relative">
      {/* Menu de 3 pontinhos para deslogar */}
      <div className="fixed top-3 right-4 z-50">
        <button
          type="button"
          onClick={() => setMenuAberto((prev) => !prev)}
          className="w-9 h-9 rounded-full bg-wa-panel/90 hover:bg-wa-active text-wa-textMuted hover:text-wa-text border border-wa-border/60 shadow-lg cursor-pointer flex items-center justify-center transition-colors"
          title="Opções da conta"
        >
          <i className="fa-solid fa-ellipsis-vertical text-sm"></i>
        </button>

        {menuAberto && (
          <div className="absolute right-0 mt-2 w-40 rounded-xl bg-wa-panel border border-wa-border shadow-2xl py-1.5 overflow-hidden">
            <button
              type="button"
              onClick={handleDeslogar}
              className="w-full px-3.5 py-2 text-left text-xs font-medium text-red-400 hover:bg-wa-hover flex items-center gap-2 cursor-pointer transition-colors"
            >
              <i className="fa-solid fa-right-from-bracket text-xs"></i>
              <span>Deslogar</span>
            </button>
          </div>
        )}
      </div>
      {children}
    </div>
  )
}

function AppRoutes() {
  const navigate = useNavigate()

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Login
            onVerMensagens={() => navigate('/mensagens')}
            onVerConversas={() => navigate('/Conversa')}
            onVerMensagensPrivadas={() => navigate('/mensagem-privada')}
          />
        }
      />
      <Route
        path="/mensagens"
        element={
          <PaginaComVoltar>
            <Mensagens />
          </PaginaComVoltar>
        }
      />
      <Route
        path="/mensagem-privada"
        element={
          <PaginaComVoltar>
            <MensagemPrivada />
          </PaginaComVoltar>
        }
      />
      <Route
        path="/Conversa"
        element={
          <PaginaComVoltar>
            <Conversa />
          </PaginaComVoltar>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
