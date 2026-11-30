import { useState, useEffect } from 'react'
import { ChatSidebar } from '../components/chat/ChatSidebar'
import { ChatArea } from '../components/chat/ChatArea'
import { buscarMensagens, buscarConversas, enviarMensagemApi, criarConversaApi } from '../services/chatService'
import { api } from '../services/api'

function lerUsuarioLogado() {
  try {
    const salvo = sessionStorage.getItem('usuario')
    return salvo ? JSON.parse(salvo) : null
  } catch {
    return null
  }
}

function Mensagens() {
  const usuarioLogado = lerUsuarioLogado()
  const [conversas, setConversas] = useState([])
  const [mensagens, setMensagens] = useState([])
  const [chatAtivoId, setChatAtivoId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [erroApi, setErroApi] = useState(null)

  // 🚀 Busca as conversas na API quando a tela abre
  useEffect(() => {
    async function carregarDados() {
      try {
        setLoading(true)
        setErroApi(null)
        console.log('🔄 Buscando conversas na API para usuário:', usuarioLogado?.id)
        const dados = await buscarConversas(usuarioLogado?.id)
        console.log("dados: ",dados)
        const conversasFormatadas = (dados || []).map((c) => ({
          ...c,
          nome: c.nome || c.nomeContato || c.numeroContato || `Conversa #${c.id}`,
        }))
        setConversas(conversasFormatadas)
        if (conversasFormatadas.length > 0) {
          setChatAtivoId(conversasFormatadas[0].id)
        }
      } catch (error) {
        console.error('❌ Erro ao buscar conversas:', error)
        setErroApi(error.message)
      } finally {
        setLoading(false)
      }
    }

    carregarDados()
  }, [usuarioLogado?.id])

  // Encontra a conversa ativa selecionada
  
  const chatAtivo = conversas.find((c) => c.id === chatAtivoId) || conversas[0]


  useEffect(() => {
    async function carregarMensagens() {
      if (chatAtivoId) {
        try {
          console.log(`🔄 Buscando mensagens da conversa ${chatAtivoId} na API...`)
          const dados = await buscarMensagens(chatAtivoId)
          const mensagensFormatadas = (dados || []).map((mensagem) => ({
            id: mensagem.id,
            texto: mensagem.conteudo,
            hora: mensagem.createAt
              ? new Date(mensagem.createAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              : '',
            botaoTexto: mensagem.botaoTexto,
            tipoRemetente: mensagem.tipoRemetente,
            enviada:
              mensagem.remetenteId != null
                ? Number(mensagem.remetenteId) === Number(usuarioLogado?.id)
                : mensagem.tipoRemetente === 'USUARIO' || mensagem.tipoRemetente === 'ENVIADA',
          }))
          setMensagens(mensagensFormatadas)
        } catch (error) {
          console.error('❌ Erro ao buscar mensagens:', error)
        }
      }
    }

    carregarMensagens()
  }, [chatAtivoId])

  // WebSocket em tempo real para a conversa ativa
  useEffect(() => {
    if (!chatAtivoId) return

    const baseUrl = (api.defaults.baseURL).replace(/^http/, 'ws')
    const websocket = new WebSocket(`${baseUrl}/ws/chat?conversaId=${chatAtivoId}`)

    websocket.onopen = () => {
      console.log(`🟢 WebSocket conectado na conversa ${chatAtivoId}`)
    }

    websocket.onerror = (err) => {
      console.error('❌ Erro no WebSocket:', err)
    }

    websocket.onmessage = (event) => {
      try {
        const mensagem = JSON.parse(event.data)
        const enviada =
          mensagem.remetenteId != null
            ? Number(mensagem.remetenteId) === Number(usuarioLogado?.id)
            : mensagem.tipoRemetente === 'USUARIO' || mensagem.tipoRemetente === 'ENVIADA'

        const hora = mensagem.createAt
          ? new Date(mensagem.createAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

        const formatada = {
          id: mensagem.id,
          texto: mensagem.conteudo,
          hora,
          botaoTexto: mensagem.botaoTexto,
          tipoRemetente: mensagem.tipoRemetente,
          enviada,
        }

        setMensagens((prev) => (prev.some((item) => item.id === formatada.id) ? prev : [...prev, formatada]))

        setConversas((prev) =>
          prev.map((chat) =>
            chat.id === Number(mensagem.conversaId)
              ? {
                  ...chat,
                  ultimaMensagem: enviada ? `Você: ${mensagem.conteudo}` : mensagem.conteudo,
                  horario: hora,
                }
              : chat
          )
        )
      } catch (err) {
        console.error('❌ Erro ao processar mensagem do WebSocket:', err)
      }
    }

    return () => websocket.close()
  }, [chatAtivoId, usuarioLogado?.id])

  // Envio de nova mensagem
  const handleSendMessage = async (novoTexto) => {
    const horaAtual = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

    try {
      if (chatAtivoId && usuarioLogado?.id) {
        const salva = await enviarMensagemApi(chatAtivoId, usuarioLogado.id, novoTexto)
        const novaMensagem = {
          id: salva.id,
          texto: salva.conteudo ?? novoTexto,
          hora: salva.createAt
            ? new Date(salva.createAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : horaAtual,
          botaoTexto: salva.botaoTexto,
          tipoRemetente: salva.tipoRemetente,
          enviada: true,
        }
        setMensagens((prev) =>
          prev.some((mensagem) => mensagem.id === novaMensagem.id) ? prev : [...prev, novaMensagem]
        )
      }
    } catch (error) {
      console.error('❌ Erro ao enviar mensagem:', error)
      return
    }

    setConversas((prev) =>
      prev.map((chat) => {
        if (chat.id === chatAtivoId) {
          return {
            ...chat,
            ultimaMensagem: `Você: ${novoTexto}`,
            horario: horaAtual,
          }
        }
        return chat
      })
    )
  }

  const handleNovaConversa = async (username) => {
    const nova = await criarConversaApi(usuarioLogado?.id, username)
    const formatada = {
      ...nova,
      nome: nova.nome || nova.nomeContato || nova.numeroContato || `Conversa #${nova.id}`,
    }
    setConversas((prev) => (prev.some((c) => c.id === formatada.id) ? prev : [formatada, ...prev]))
    setChatAtivoId(formatada.id)
  }

  return (
    <div
      className="flex h-screen w-screen overflow-hidden bg-wa-bg text-wa-text font-sans antialiased select-none"
      data-purpose="app-shell"
    >
      {/* Barra Lateral de Conversas conectada à API */}
      <ChatSidebar
        conversas={conversas}
        chatAtivoId={chatAtivoId}
        onSelectChat={setChatAtivoId}
        onNovaConversa={handleNovaConversa}
        loading={loading}
        erroApi={erroApi}
      />

      {/* Área da Conversa Ativa */}
      <ChatArea
        chat={chatAtivo ? { ...chatAtivo, mensagens } : null}
        onSendMessage={handleSendMessage}
      />
    </div>
  )
}

export default Mensagens
