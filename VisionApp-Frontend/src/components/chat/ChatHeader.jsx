export function ChatHeader({ chat }) {
  if (!chat) return null

  return (
    <header className="h-15 bg-wa-header px-4 flex items-center justify-between border-b border-wa-border z-10">
      <div className="flex items-center space-x-3 cursor-pointer">
        
         {/*  
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${chat.avatarBg || 'bg-slate-700 text-slate-200'}`}>
            {chat.icone && <i className={chat.icone}></i>}
            {chat.sigla && <span>{chat.sigla}</span>}
          </div>
        */}

        <div>
          <div className="flex items-center gap-1.5">
            <h2 className="text-sm font-semibold text-wa-text leading-tight">{chat.nome}</h2>
            {chat.verificado && (
              <i className="fa-solid fa-circle-check text-wa-accent text-xs" title="Conta Comercial Verificada"></i>
            )}
          </div>
          <p className="text-[11px] text-wa-textMuted font-normal">
            {chat.verificado ? 'Conta comercial oficial' : 'online'}
          </p>
        </div>
      </div>

      <nav aria-label="Ações da conversa" className="flex items-center space-x-4 text-wa-textMuted">
        <button className="p-2 hover:bg-wa-active/60 rounded-full transition-colors cursor-pointer" title="Mais opções">
        </button>
      </nav>
    </header>
  )
}
