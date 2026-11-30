package com.example.VisionApp.config;

import com.example.VisionApp.model.Mensagem;
import tools.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.io.IOException;
import java.net.URI;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArraySet;

@Component
public class ChatWebSocketHandler extends TextWebSocketHandler {

    private final Map<Long, Set<WebSocketSession>> sessoesPorConversa = new ConcurrentHashMap<>();
    private final ObjectMapper objectMapper;

    public ChatWebSocketHandler(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @Override
    public void afterConnectionEstablished(WebSocketSession session) {
        System.out.println("Nova conexão WebSocket estabelecida: " + session);
        Long conversaId = extrairConversaId(session);
        if (conversaId != null) {
            sessoesPorConversa
                    .computeIfAbsent(conversaId, k -> new CopyOnWriteArraySet<>())
                    .add(session);
        }
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
        Long conversaId = extrairConversaId(session);
        if (conversaId != null) {
            Set<WebSocketSession> sessoes = sessoesPorConversa.get(conversaId);
            if (sessoes != null) {
                sessoes.remove(session);
            }
        }
    }

    public void enviarParaConversa(Mensagem mensagem) {
        Set<WebSocketSession> sessoes = sessoesPorConversa.get(mensagem.getConversaId());
        if (sessoes == null || sessoes.isEmpty()) return;

        try {
            String json = objectMapper.writeValueAsString(mensagem);
            TextMessage textMessage = new TextMessage(json);
            for (WebSocketSession session : sessoes) {
                if (session.isOpen()) {
                    session.sendMessage(textMessage);
                }
            }
        } catch (IOException e) {
            System.err.println("Erro ao enviar mensagem via WebSocket: " + e.getMessage());
        }
    }

    private Long extrairConversaId(WebSocketSession session) {
        URI uri = session.getUri();
        if (uri == null || uri.getQuery() == null) return null;
        for (String param : uri.getQuery().split("&")) {
            String[] pair = param.split("=");
            if (pair.length == 2 && "conversaId".equals(pair[0])) {
                try {
                    return Long.parseLong(pair[1]);
                } catch (NumberFormatException ignored) {
                    return null;
                }
            }
        }
        return null;
    }
}
