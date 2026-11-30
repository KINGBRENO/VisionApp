import { useState } from 'react'
import { ConversationItem } from './ConversationItem'

export function ChatSidebar({ conversas, chatAtivoId, onSelectChat, onNovaConversa, loading, erroApi }) {
  const [mostrarNovaConversa, setMostrarNovaConversa] = useState(false)
  const [usernameInput, setUsernameInput] = useState('')
  const [erroNova, setErroNova] = useState('')
  const [criando, setCriando] = useState(false)

  const handleCriarConversa = async (event) => {
    event.preventDefault()
    if (!usernameInput.trim() || !onNovaConversa) return
    setErroNova('')
    setCriando(true)
    try {
      await onNovaConversa(usernameInput.trim())
      setUsernameInput('')
      setMostrarNovaConversa(false)
    } catch (err) {
      setErroNova(err.response?.data?.erro || 'Usuário não encontrado.')
    } finally {
      setCriando(false)
    }
  }
  return (
    <aside
      className="min-w-10 max-w-60 shrink-0 flex flex-col bg-wa-chatBg h-full"
      data-purpose="chat-sidebar"
    >
      {/* 1. Header do Usuário */}
      <header className="h-16 bg-transparent px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <div
            className="w-9 h-9 rounded-xl bg-linear-to-tr from-primary to-wa-accent flex items-center justify-center font-bold text-white shadow-sm"
            title="VisionApp"
          >
            <span className="text-sm tracking-wider">VA</span>
          </div>
          <span className="text-lg font-bold tracking-tight text-wa-text">VisionApp</span>
        </div>
        <nav aria-label="Ações de cabeçalho" className="flex items-center space-x-2 text-wa-textMuted">
          <button
            type="button"
            onClick={() => {
              setMostrarNovaConversa((prev) => !prev)
              setErroNova('')
            }}
            className={`w-9 h-9 rounded-full border shadow-sm flex items-center justify-center transition-all cursor-pointer ${
              mostrarNovaConversa
                ? 'bg-wa-accent text-white border-wa-accent'
                : 'bg-wa-panel/90 hover:bg-wa-active text-wa-textMuted hover:text-wa-text border-wa-border/60'
            }`}
            title="Nova Conversa"
          >
            <i className={`fa-solid fa-plus text-sm transition-transform ${mostrarNovaConversa ? 'rotate-45' : ''}`}></i>
          </button>
        </nav>
      </header>

      {/* Caixa para iniciar nova conversa por username */}
      {mostrarNovaConversa && (
        <form
          onSubmit={handleCriarConversa}
          className="mx-2 mb-2 p-2.5 rounded-2xl bg-wa-panel/90 border border-wa-border/60 shadow-sm flex flex-col gap-2"
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={usernameInput}
              onChange={(event) => setUsernameInput(event.target.value)}
              placeholder="Username do usuário..."
              className="flex-1 min-w-0 bg-wa-header text-xs text-wa-text placeholder-wa-textMuted px-3 py-2 rounded-xl border border-transparent outline-none focus:border-wa-accent transition-colors"
            />
            <button
              type="submit"
              disabled={criando}
              className="px-3 py-2 rounded-xl bg-wa-accent hover:bg-wa-accentLight text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-60 shrink-0"
            >
              {criando ? '...' : 'Buscar'}
            </button>
          </div>
          {erroNova && <span className="text-[11px] text-red-400 px-1">{erroNova}</span>}
        </form>
      )}


      {/* Aviso se a API estiver offline */}
      {erroApi && (
        <div className="bg-amber-950/60 border-b border-amber-600/30 px-4 py-2 text-[11px] text-amber-200 flex items-center justify-between">
          <span>⚠️ Backend offline (exibindo dados locais)</span>
        </div>
      )}

      {/* 4. Lista Dinâmica de Conversas (.map) */}
      <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-2" data-purpose="chat-list">
        {loading ? (
          <div className="flex flex-col items-center justify-center p-8 text-wa-textMuted text-xs gap-2">
            <i className="fa-solid fa-circle-notch fa-spin text-xl text-wa-accent"></i>
            <span>Carregando conversas da API...</span>
          </div>
        ) : conversas.length === 0 ? (
          <div className="text-center p-8 text-wa-textMuted text-xs">
            Nenhuma conversa encontrada.
          </div>
        ) : (
          conversas.map((chat) => (
            <ConversationItem
              key={chat.id}
              conversa={chat}
              ativo={chat.id === chatAtivoId}
              onSelect={() => onSelectChat(chat.id)}
            />
          ))
        )}
      </div>
    </aside>
  )
}
