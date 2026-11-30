package com.example.VisionApp.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "conversa")
public class Conversa {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    private String numeroContato; 
    private String nomeContato;
    private Long idUsuario; // legado
    private Long usuario1Id;
    private Long usuario2Id;

    public Conversa() {
        // Construtor padrão necessário para o JPA
    }

    public Conversa(Long usuario1Id, Long usuario2Id) {
        this.usuario1Id = usuario1Id;
        this.usuario2Id = usuario2Id;
    }

    public Conversa(String numeroContato, String nomeContato, Long idUsuario, String sigla) {
        this.numeroContato = numeroContato;
        this.nomeContato = nomeContato;
        this.idUsuario = idUsuario;
    }
    
    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getNumeroContato() {
        return numeroContato;
    }

    public void setNumeroContato(String numeroContato) {
        this.numeroContato = numeroContato;
    }

    public String getNomeContato() {
        return nomeContato;
    }

    public void setNomeContato(String nomeContato) {
        this.nomeContato = nomeContato;
    }

    public Long getIdUsuario() {
        return idUsuario;
    }

    public void setIdUsuario(Long idUsuario) {
        this.idUsuario = idUsuario;
    }

    public Long getUsuario1Id() {
        return usuario1Id;
    }

    public void setUsuario1Id(Long usuario1Id) {
        this.usuario1Id = usuario1Id;
    }

    public Long getUsuario2Id() {
        return usuario2Id;
    }

    public void setUsuario2Id(Long usuario2Id) {
        this.usuario2Id = usuario2Id;
    }
}

