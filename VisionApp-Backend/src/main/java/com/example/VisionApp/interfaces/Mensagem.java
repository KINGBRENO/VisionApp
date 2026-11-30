package com.example.VisionApp.interfaces;

import com.example.VisionApp.model.Usuario;

public record Mensagem(
    Usuario remetente, //usuario tipo de dado
    Usuario destinatario, //usuario tipo de dado
    String texto 
) {
    
}