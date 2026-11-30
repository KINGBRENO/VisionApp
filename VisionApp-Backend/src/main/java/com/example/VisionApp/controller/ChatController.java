package com.example.VisionApp.controller;

import org.springframework.web.bind.annotation.RestController;
import com.example.VisionApp.config.RabbitMQConfig;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestBody;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import com.example.VisionApp.model.Mensagem;
import com.example.VisionApp.model.Usuario;
import com.example.VisionApp.repository.ConversaRepository;
import com.example.VisionApp.repository.MensagemRepository;
import com.example.VisionApp.repository.UsuarioRepository;
import com.example.VisionApp.model.Conversa;


@RestController
@RequestMapping("/chat")
public class ChatController {

    private final MensagemRepository mensagemRepository;
    private final ConversaRepository conversaRepository;
    private final UsuarioRepository usuarioRepository;
    private final RabbitTemplate rabbitTemplate;

    public ChatController(
            MensagemRepository mensagemRepository,
            ConversaRepository conversaRepository,
            UsuarioRepository usuarioRepository,
            RabbitTemplate rabbitTemplate) {
        this.mensagemRepository = mensagemRepository;
        this.conversaRepository = conversaRepository;
        this.usuarioRepository = usuarioRepository;
        this.rabbitTemplate = rabbitTemplate;
    }

    @GetMapping()
    public Map<String, Object> statusChat() {

        return Map.of(
            "status", "Chat esta funcionando corretamente",
            "servidor", "localhost",
            "porta", 8080,
            "codigo", 200

        );
    }

    @PostMapping("/enviarMensagem")
    public Mensagem enviarMensagem(@RequestBody Map<String, Object> dados) {
        long conversaId = Long.parseLong(dados.get("conversaId").toString());
        Long remetenteId = dados.get("remetenteId") != null
                ? Long.parseLong(dados.get("remetenteId").toString())
                : null;
        String conteudo = dados.get("conteudo") != null ? dados.get("conteudo").toString() : "";

        Mensagem nova = new Mensagem();
        nova.setConversaId(conversaId);
        nova.setRemetenteId(remetenteId);
        nova.setConteudo(conteudo);
        nova.setTipoRemetente("USUARIO");
        nova.setLida(false);
        nova.setCreateAt(new Timestamp(System.currentTimeMillis()));

        Mensagem salva = mensagemRepository.save(nova);
        try {
            rabbitTemplate.convertAndSend(
                    RabbitMQConfig.EXCHANGE_NAME,
                    RabbitMQConfig.ROUTING_KEY,
                    salva);
        } catch (Exception e) {
            System.err.println("⚠️ Falha ao publicar no RabbitMQ (mensagem salva no banco): " + e.getMessage());
        }
        return salva;
    }

    @GetMapping("/buscarMensagem/{conversaId}")
    public List<Mensagem> buscarMensagem(@PathVariable Long conversaId) {
        return mensagemRepository.findByConversaIdOrderByCreateAtAsc(conversaId);
    }

    @PostMapping("/novaConversa")
    public ResponseEntity<Map<String, Object>> novaConversa(@RequestBody Map<String, Object> dados) {
        try {
            if (dados.get("usuarioId") == null) {
                return ResponseEntity.badRequest().body(Map.of("erro", "Usuário não está logado."));
            }
            Long usuarioId = Long.parseLong(dados.get("usuarioId").toString());
            String username = dados.get("username") != null ? dados.get("username").toString().trim() : "";

            Usuario contato = usuarioRepository.findByUsername(username).orElse(null);
            if (contato == null) {
                return ResponseEntity.status(404).body(Map.of("erro", "Usuário não encontrado."));
            }
            if (contato.getId().equals(usuarioId)) {
                return ResponseEntity.badRequest().body(Map.of("erro", "Você não pode iniciar conversa consigo mesmo."));
            }

            List<Conversa> existentes = conversaRepository.findByUsuario1IdOrUsuario2Id(usuarioId, usuarioId);
            for (Conversa c : existentes) {
                boolean mesmoPar = (usuarioId.equals(c.getUsuario1Id()) && contato.getId().equals(c.getUsuario2Id()))
                        || (usuarioId.equals(c.getUsuario2Id()) && contato.getId().equals(c.getUsuario1Id()));
                if (mesmoPar) {
                    Map<String, Object> item = new HashMap<>();
                    item.put("id", c.getId());
                    item.put("nomeContato", contato.getNome());
                    item.put("sigla", contato.getSigla());
                    item.put("usuario1Id", c.getUsuario1Id());
                    item.put("usuario2Id", c.getUsuario2Id());
                    return ResponseEntity.ok(item);
                }
            }

            Conversa nova = new Conversa(usuarioId, contato.getId());
            nova.setIdUsuario(usuarioId);
            nova.setNomeContato(contato.getNome());
            nova.setNumeroContato("");
            Conversa salva = conversaRepository.save(nova);
            Map<String, Object> item = new HashMap<>();
            item.put("id", salva.getId());
            item.put("nomeContato", contato.getNome());
            item.put("sigla", contato.getSigla());
            item.put("usuario1Id", salva.getUsuario1Id());
            item.put("usuario2Id", salva.getUsuario2Id());
            return ResponseEntity.ok(item);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body(Map.of("erro", e.getMessage() != null ? e.getMessage() : "Erro interno"));
        }
    }

    @GetMapping("/BuscarConversa/{usuarioId}")
    public List<Map<String, Object>> BuscarConversa(@PathVariable Long usuarioId) {
        List<Conversa> conversas = conversaRepository.findByUsuario1IdOrUsuario2Id(usuarioId, usuarioId);
        if (conversas.isEmpty()) {
            conversas = conversaRepository.findByIdUsuario(usuarioId);
        }
        
        List<Map<String, Object>> resposta = new ArrayList<>();
        for (Conversa conversa : conversas) {
            String nomeContato = conversa.getNomeContato();
            String sigla = null;
            if (conversa.getUsuario1Id() != null && conversa.getUsuario2Id() != null) {
                Long outroId = conversa.getUsuario1Id().equals(usuarioId)
                        ? conversa.getUsuario2Id()
                        : conversa.getUsuario1Id();
                Usuario outroUsuario = usuarioRepository.findById(outroId).orElse(null);
                if (outroUsuario != null) {
                    nomeContato = outroUsuario.getNome();
                    sigla = outroUsuario.getSigla();
                } else if (nomeContato == null) {
                    nomeContato = "Contato #" + outroId;
                }
            }

            Map<String, Object> item = new HashMap<>();
            item.put("id", conversa.getId());
            item.put("nomeContato", nomeContato);
            item.put("numeroContato", conversa.getNumeroContato());
            item.put("sigla", sigla);
            item.put("usuario1Id", conversa.getUsuario1Id());
            item.put("usuario2Id", conversa.getUsuario2Id());
            resposta.add(item);
        }
 
        return resposta;
    }





    @GetMapping("/usuario/{username}")
    public ResponseEntity<Map<String, Object>> buscarUsuarioPorId(@PathVariable String username) {
        Usuario usuario = usuarioRepository.findByUsername(username).orElse(null);
        if (usuario != null) {
            Map<String, Object> item = new HashMap<>();
            item.put("id", usuario.getId());
            item.put("nome", usuario.getNome());
            item.put("username", usuario.getUsername());
            return ResponseEntity.ok(item);
        } else {
            return ResponseEntity.notFound().build();
        }
    }   
}