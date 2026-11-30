package com.example.VisionApp.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.sql.Timestamp;


@Entity 
@Table (name = "mensagens")
public class Mensagem {
    

    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private long conversaId;
    private Long remetenteId;
    private String conteudo;
    private String tipoRemetente;
    private String botaoTexto;
    private boolean lida;
    private Timestamp createAt;


    public Mensagem() {
        // Construtor padrão necessário para o JPA
    }
    
    public Mensagem(long conversaId, String conteudo, String tipoRemetente, String botaoTexto, boolean lida, Timestamp createAt) {
        this.conversaId = conversaId;
        this.conteudo = conteudo;
        this.tipoRemetente = tipoRemetente;
        this.botaoTexto = botaoTexto;
        this.lida = lida;
        this.createAt = createAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public long getConversaId() {
        return conversaId;
    }

    public void setConversaId(long conversaId) {
        this.conversaId = conversaId;
    }

    public Long getRemetenteId() {
        return remetenteId;
    }

    public void setRemetenteId(Long remetenteId) {
        this.remetenteId = remetenteId;
    }

    public String getConteudo() {
        return conteudo;
    }

    public void setConteudo(String conteudo) {
        this.conteudo = conteudo;
    }

    public String getTipoRemetente() {
        return tipoRemetente;
    }

    public void setTipoRemetente(String tipoRemetente) {
        this.tipoRemetente = tipoRemetente;
    }

    public String getBotaoTexto() {
        return botaoTexto;
    }

    public void setBotaoTexto(String botaoTexto) {
        this.botaoTexto = botaoTexto;
    }

    public boolean isLida() {
        return lida;
    }

    public void setLida(boolean lida) {
        this.lida = lida;
    }


    public Timestamp getCreateAt() {
        return createAt;
    }

    public void setCreateAt(Timestamp createAt) {
        this.createAt = createAt;
    }

}
