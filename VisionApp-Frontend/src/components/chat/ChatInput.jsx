import { useState } from 'react'

export function ChatInput({ onSendMessage }) {
  const [texto, setTexto] = useState('')

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && texto.trim()) {
      event.preventDefault()
      if (onSendMessage) onSendMessage(texto)
      setTexto('')
    }
  }

  return (
    <footer className="h-15.5 bg-wa-header px-4 flex items-center gap-3 border-t border-wa-border z-10">

      <button className="text-wa-textMuted hover:text-wa-text p-1 transition-colors cursor-pointer" title="Anexar">
        <i className="fa-solid fa-paperclip text-xl"></i>
      </button>

      <div className="flex-1 bg-wa-active rounded-lg px-4 py-2 flex items-center">
        <input
          className="w-full bg-transparent border-none text-sm text-wa-text placeholder-wa-textMuted focus:ring-0 p-0 outline-none"
          placeholder="Digite uma mensagem"
          type="text"
          value={texto}
          onChange={(event) => setTexto(event.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>

      <button
        onClick={() => {
          if (texto.trim() && onSendMessage) {
            onSendMessage(texto)
            setTexto('')
          }
        }}
        className="text-wa-textMuted hover:text-wa-text p-1.5 rounded-full hover:bg-wa-active/60 transition-colors cursor-pointer"
        title='Enviar mensagem'
      >
        
        <i className="fa-solid fa-paper-plane text-lg text-wa-accent"></i>
       {/*Adicionar função de adicionar objetos */}
      </button>
    </footer>
  )
}
