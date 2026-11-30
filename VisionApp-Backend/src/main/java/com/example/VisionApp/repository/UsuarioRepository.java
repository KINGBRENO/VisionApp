package com.example.VisionApp.repository;

import com.example.VisionApp.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional; // <-- Import com O maiúsculo!


public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    // É AQUI que o método vive! O Spring cria o SQL para você:
    Optional<Usuario> findByUsernameAndSenha(String username, String senha);

    Optional<Usuario> findByUsername(String username);
}