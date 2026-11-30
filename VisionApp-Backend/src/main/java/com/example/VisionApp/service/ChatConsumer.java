package com.example.VisionApp.service;

import com.example.VisionApp.config.ChatWebSocketHandler;
import com.example.VisionApp.config.RabbitMQConfig;
import com.example.VisionApp.model.Mensagem;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;

@Service
public class ChatConsumer {

    private final ChatWebSocketHandler chatWebSocketHandler;

    public ChatConsumer(ChatWebSocketHandler chatWebSocketHandler) {
        this.chatWebSocketHandler = chatWebSocketHandler;
    }

    @RabbitListener(queues = RabbitMQConfig.QUEUE_NAME)
    public void receberMensagem(Mensagem mensagem) {
        System.out.println("📩 RabbitMQ recebeu mensagem da conversa "
                + mensagem.getConversaId() + ": " + mensagem.getConteudo());
        chatWebSocketHandler.enviarParaConversa(mensagem);
    }
}
