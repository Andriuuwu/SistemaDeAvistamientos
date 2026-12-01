package com.tarea4.tarea4.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.tarea4.tarea4.models.Nota;
import com.tarea4.tarea4.services.ApiService;

@RestController
public class ApiController {
    private final ApiService apiService;

    public ApiController(ApiService apiService) {
        this.apiService = apiService;
    }

    @GetMapping("/datos-avistamientos/{texto}")
    public Map<String, List<Map<String, String>>> datosAvistamientosEndpoint(@PathVariable("texto") String texto) {
        List<Map<String, String>> avistamientos = apiService.getAvistamientos(texto);
        return Map.of("data", avistamientos); // Encapsula la lista en un mapa con clave "data"
    }

    @PostMapping("/notas/{avistamientoId}")
    public ResponseEntity<Map<String, String>> agregarNotaEndpoint(
            @PathVariable("avistamientoId") Integer avistamientoId,
            @RequestBody Map<String, Object> datos) {

        Object nota = datos.get("nota");

        if (!Nota.validarNota(nota)) {
            return ResponseEntity.badRequest().body(Map.of(
                    "status", "error",
                    "mensaje", "La nota debe ser un número entero entre 1 y 7."));
        }

        String promedio = apiService.agregarNota(avistamientoId, (Integer) nota);

        if (promedio == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of(
                    "status", "error",
                    "mensaje", "El avistamiento no existe."));
        }

        return ResponseEntity.ok(Map.of(
                "status", "ok",
                "promedio", promedio));
    }
}