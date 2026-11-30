export function ConversationItem({ conversa, ativo, onSelect }) {
  const { nome, horario, ultimaMensagem, verificado, avatarTipo, icone, sigla, avatarBg, fixado, mutado, naoLidas } = conversa

  return (
    <div
      onClick={onSelect}
      className={`flex items-center px-3 py-2.5 cursor-pointer rounded-2xl shadow-sm relative group transition-all ${
        ativo ? 'bg-wa-active ring-1 ring-wa-accent/40' : 'bg-wa-panel/80 hover:bg-wa-hover'
      }`}
    >


      {/* Conteúdo de Texto */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1.5 truncate">
            <span className={`text-sm truncate ${ativo ? 'font-semibold text-wa-text' : 'font-medium text-wa-text'}`}>
              {nome}
            </span>
            {verificado && (
              <i className="fa-solid fa-circle-check text-wa-accent text-xs" title="Conta Comercial Oficial"></i>
            )}
          </div>
          <span className={`text-[11px] font-medium ${ativo ? 'text-wa-accent' : 'text-wa-textMuted'}`}>
            {horario}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs text-wa-textMuted">
          <p className="truncate text-[13px] text-wa-textMuted/90 flex-1 pr-2">
            {ultimaMensagem}
          </p>

          <div className="flex items-center gap-1.5 shrink-0">
            {mutado && <i className="fa-solid fa-volume-xmark text-xs text-wa-textMuted"></i>}
            {fixado && <i className="fa-solid fa-thumbtack text-xs text-wa-textMuted rotate-45"></i>}
            {naoLidas && (
              <span className="bg-wa-badge text-wa-chatBg text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-4.5 text-center">
                {naoLidas}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
