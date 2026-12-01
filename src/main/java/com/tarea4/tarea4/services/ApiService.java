package com.tarea4.tarea4.services;

import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.tarea4.tarea4.models.Avistamiento;
import com.tarea4.tarea4.models.AvistamientoRepository;
import com.tarea4.tarea4.models.Nota;
import com.tarea4.tarea4.models.NotaRepository;

@Service
public class ApiService {
    private final AvistamientoRepository avistamientoRepository;
    private final NotaRepository notaRepository;

    public ApiService(AvistamientoRepository avistamientoRepository, NotaRepository notaRepository) {
        this.avistamientoRepository = avistamientoRepository;
        this.notaRepository = notaRepository;
    }

    public List<Map<String, String>> getAvistamientos(String texto) {
        List<Avistamiento> avistamientos = avistamientoRepository.findAll();
        List<Map<String, String>> matchAvistamientos = new ArrayList<>();
        DateTimeFormatter formatoDia = DateTimeFormatter.ofPattern("dd/MM/yyyy");
        String textoMinuscula = texto.toLowerCase();

        for (Avistamiento avistamiento : avistamientos) {
            String ave = avistamiento.getAve().getNombre();
            String voluntario = avistamiento.getVoluntario().getNombre();
            String comuna = avistamiento.getVoluntario().getComuna().getNombre();

            if (ave.toLowerCase().contains(textoMinuscula)
                    || voluntario.toLowerCase().contains(textoMinuscula)
                    || comuna.toLowerCase().contains(textoMinuscula)) {
                Map<String, String> data = new HashMap<>();
                data.put("id", avistamiento.getId().toString());
                data.put("voluntario", voluntario);
                data.put("dia", avistamiento.getFechaHora().format(formatoDia));
                data.put("ave", ave);
                data.put("comuna", comuna);
                data.put("nota", getPromedioNota(avistamiento.getId()));
                matchAvistamientos.add(data);
            }
        }
        return matchAvistamientos;
    }

    // Promedio de las notas de un avistamiento, con un decimal; "-" si aún no tiene
    public String getPromedioNota(Integer avistamientoId) {
        List<Nota> notas = notaRepository.findByAvistamientoId(avistamientoId);
        if (notas.isEmpty()) {
            return "-";
        }

        double suma = 0;
        for (Nota nota : notas) {
            suma += nota.getValor();
        }
        double promedio = suma / notas.size();
        return String.format(Locale.of("es", "CL"), "%.1f", promedio);
    }

    // Guarda una nota y devuelve el nuevo promedio; null si el avistamiento no existe
    public String agregarNota(Integer avistamientoId, Integer valor) {
        Avistamiento avistamiento = avistamientoRepository.findById(avistamientoId).orElse(null);
        if (avistamiento == null) {
            return null;
        }
        notaRepository.save(new Nota(avistamiento, valor));
        return getPromedioNota(avistamientoId);
    }
}