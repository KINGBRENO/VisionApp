import { api } from './api';

/**
 * Busca a lista de conversas da API usando Axios.
 * Se passar o usuarioId, o Axios monta automaticamente a URL: /conversas?usuarioId=1
 */
export async function buscarConversas(usuarioId = null) {
  if (!usuarioId) return []
  const response = await api.get(`/chat/BuscarConversa/${usuarioId}`)

  // O Axios já entrega o JSON parseado direto no .data
  return response.data
}

export async function buscarMensagens(conversaId) {
  const response = await api.get(`/chat/buscarMensagem/${conversaId}`);

  return response.data
}

/**
 * Envia uma mensagem para o backend usando Axios (POST).
 */
export async function enviarMensagemApi(conversaId, remetenteId, conteudo) {
  const response = await api.post('/chat/enviarMensagem', {
    conversaId,
    remetenteId,
    conteudo,
  })

  return response.data
}

export async function criarConversaApi(usuarioId, username) {
  const response = await api.post('/chat/novaConversa', {
    usuarioId,
    username,
  })

  return response.data
}
