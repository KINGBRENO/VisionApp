package com.example.VisionApp.controller;

import com.example.VisionApp.model.Usuario;
import com.example.VisionApp.repository.UsuarioRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class LoginController {

    private final UsuarioRepository usuarioRepository;

    public LoginController(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, Object> dados) {
        String username = dados.get("username") != null ? dados.get("username").toString() : "";
        String senha = dados.get("senha") != null ? dados.get("senha").toString() : "";

        Optional<Usuario> usuarioOpt = usuarioRepository.findByUsernameAndSenha(username, senha);
        System.out.println("Total de usuarios no banco: " + usuarioRepository.count());

        if (usuarioOpt.isPresent()) {
            
            Usuario user = usuarioOpt.get();
            return ResponseEntity.ok(Map.of(
                "status", "Login bem-sucedido!",
                "usuario", 
                Map.of(
                    "id", user.getId(), 
                    "nome", user.getNome(),
                    "idade", user.getIdade(),
                    "username", user.getUsername()
                )
            ));
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
            .body(Map.of("status", "Nome de usuário ou senha inválidos."));
    }
}
