package com.tarea4.tarea4.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "nota")
public class Nota {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "avistamiento_id")
    private Avistamiento avistamiento;

    @Column(name = "nota")
    private Integer valor;

    public Nota() {
    }

    public Nota(Avistamiento avistamiento, Integer valor) {
        this.avistamiento = avistamiento;
        this.valor = valor;
    }

    public Integer getId() {
        return id;
    }

    public Avistamiento getAvistamiento() {
        return avistamiento;
    }

    public Integer getValor() {
        return valor;
    }

    // Solo se aceptan números enteros entre 1 y 7, ambos inclusive
    public static boolean validarNota(Object nota) {
        if (!(nota instanceof Integer)) {
            return false;
        }
        int valor = (Integer) nota;
        return valor >= 1 && valor <= 7;
    }
}