import { useEffect, useRef } from 'react'
import { ChatHeader } from './ChatHeader'
import { MessageBubble } from './MessageBubble'
import { ChatInput } from './ChatInput'

export function ChatArea({ chat, onSendMessage }) {
  const fimDasMensagensRef = useRef(null)
  const mensagens = chat?.mensagens || []

  useEffect(() => {
    fimDasMensagensRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [mensagens.length, chat?.id])

  if (!chat) {
    return (
      <main className="flex-1 flex items-center justify-center h-full bg-wa-chatBg text-wa-textMuted">
        <p>Selecione uma conversa para começar</p>
      </main>
    )
  }

  return (
    <main className="flex-1 flex flex-col h-full bg-wa-chatBg relative" data-purpose="active-chat">
      {/* 1. Header do Chat Ativo */}
      <ChatHeader chat={chat} />
    
      {/* 2. Área de Rolagem das Mensagens */}
      <section className="flex-1 overflow-y-auto p-6 md:px-14 lg:px-20 flex flex-col gap-3 wa-chat-pattern">
        {mensagens.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-wa-textMuted text-xs">
            <span>Nenhuma mensagem ainda. Envie a primeira!</span>
          </div>
        ) : (
          mensagens.map((msg) => (
            <div key={msg.id} className="flex flex-col gap-2">
              {msg.data && (
                <div className="flex justify-center my-2">
                  <span className="bg-wa-header/90 text-wa-textMuted text-[11px] px-2.5 py-1 rounded-md uppercase tracking-wider font-semibold shadow-sm">
                    {msg.data}
                  </span>
                </div>
              )}
              <MessageBubble mensagem={msg} />
            </div>
          ))
        )}
        <div ref={fimDasMensagensRef} />
      </section>

      {/* 3. Rodapé com Input */}
      <ChatInput onSendMessage={onSendMessage} />
    </main>
  )
}
