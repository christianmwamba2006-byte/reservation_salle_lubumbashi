package com.reservation.reservation_salle_lubumbashi.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "equipement")
public class Equipement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_equipement")
    private Integer idEquipement;

    @Column(nullable = false, unique = true)
    private String nom;

    @ManyToMany(mappedBy = "equipements")
    @JsonIgnoreProperties("salles")
    private List<Salle> salles = new ArrayList<>();

    public Equipement() {
    }

    public Integer getIdEquipement() { return idEquipement; }
    public void setIdEquipement(Integer idEquipement) { this.idEquipement = idEquipement; }

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }

    public List<Salle> getSalles() { return salles; }
    public void setSalles(List<Salle> salles) { this.salles = salles; }
}