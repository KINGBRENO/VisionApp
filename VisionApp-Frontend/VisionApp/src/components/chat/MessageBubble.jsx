export function MessageBubble({ mensagem }) {
  const { texto, hora, botaoTexto, tipoRemetente } = mensagem
  const enviada =
    mensagem.enviada ?? (tipoRemetente === 'USUARIO' || tipoRemetente === 'ENVIADA')

  return (
    <article
      className={`flex flex-col max-w-130 rounded-2xl shadow-sm border border-wa-border/40 overflow-hidden ${
        enviada
          ? 'self-end bg-wa-outgoing text-white rounded-br-sm'
          : 'self-start bg-wa-incoming text-wa-text rounded-bl-sm'
      }`}
    >
      <div className="p-3 text-[13.5px] leading-relaxed text-wa-text">
        {texto}
        <span className="float-right text-[11px] text-wa-textMuted ml-3 mt-1">{hora}</span>
      </div>

      {botaoTexto && (
        <button className="border-t border-wa-border/60 py-2.5 text-center text-wa-accent hover:bg-wa-hover/60 transition-colors font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer">
          <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
          {botaoTexto}
        </button>
      )}
    </article>
  )
}
