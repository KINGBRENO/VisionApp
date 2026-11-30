package com.example.VisionApp.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

@RestController
public class HomeController {

    @GetMapping("/api/status")
    public Map<String, Object> home() {
        return Map.of(
            "status", "ok",
            "message", "Bem-vindo à API do VisionApp!",
            "codigo", 200
        );
    }
}
