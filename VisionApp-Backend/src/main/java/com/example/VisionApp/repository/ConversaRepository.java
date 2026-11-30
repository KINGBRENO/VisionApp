package com.example.VisionApp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

import com.example.VisionApp.model.Conversa;

public interface ConversaRepository extends JpaRepository<Conversa, Long> {

    List<Conversa> findByUsuario1IdOrUsuario2Id(Long usuario1Id, Long usuario2Id);

    List<Conversa> findByIdUsuario(Long idUsuario);
}
