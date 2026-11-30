package com.example.VisionApp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.VisionApp.model.Mensagem;
import java.util.List;

public interface MensagemRepository extends JpaRepository<Mensagem, Long> {

    List<Mensagem> findByConversaIdOrderByCreateAtAsc(Long conversaId);
}