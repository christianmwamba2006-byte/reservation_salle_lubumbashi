package com.reservation.reservation_salle_lubumbashi.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "salle")
public class Salle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_salle")
    private Integer idSalle;

    @Column(name = "nom_salle", nullable = false)
    private String nomSalle;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "adresse", nullable = false)
    private String adresse;

    @Column(name = "commune")
    private String commune;

    @Column(name = "capacite", nullable = false)
    private Integer capacite;

    @Column(name = "prix", nullable = false)
    private BigDecimal prix;

    @Column(name = "devise")
    private String devise;

    @Column(name = "disponibilite")
    private Boolean disponibilite;

    @Column(name = "image_principale")
    private String imagePrincipale;

    @Column(name = "date_creation")
    private LocalDateTime dateCreation;

    // RELATION AVEC UTILISATEUR
    @ManyToOne
    @JoinColumn(name = "id_proprietaire")
    private Utilisateur proprietaire;

    // RELATION AVEC EQUIPEMENT
    @ManyToMany
    @JoinTable(
        name = "salle_equipement",
        joinColumns = @JoinColumn(name = "id_salle"),
        inverseJoinColumns = @JoinColumn(name = "id_equipement")
    )
    @JsonIgnoreProperties("salles")
    private List<Equipement> equipements = new ArrayList<>();

    // CONSTRUCTEUR VIDE
    public Salle() {
    }

    // GETTERS ET SETTERS
    public Integer getIdSalle() { return idSalle; }
    public void setIdSalle(Integer idSalle) { this.idSalle = idSalle; }

    public String getNomSalle() { return nomSalle; }
    public void setNomSalle(String nomSalle) { this.nomSalle = nomSalle; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getAdresse() { return adresse; }
    public void setAdresse(String adresse) { this.adresse = adresse; }

    public String getCommune() { return commune; }
    public void setCommune(String commune) { this.commune = commune; }

    public Integer getCapacite() { return capacite; }
    public void setCapacite(Integer capacite) { this.capacite = capacite; }

    public BigDecimal getPrix() { return prix; }
    public void setPrix(BigDecimal prix) { this.prix = prix; }

    public String getDevise() { return devise; }
    public void setDevise(String devise) { this.devise = devise; }

    public Boolean getDisponibilite() { return disponibilite; }
    public void setDisponibilite(Boolean disponibilite) { this.disponibilite = disponibilite; }

    public String getImagePrincipale() { return imagePrincipale; }
    public void setImagePrincipale(String imagePrincipale) { this.imagePrincipale = imagePrincipale; }

    public LocalDateTime getDateCreation() { return dateCreation; }
    public void setDateCreation(LocalDateTime dateCreation) { this.dateCreation = dateCreation; }

    public Utilisateur getProprietaire() { return proprietaire; }
    public void setProprietaire(Utilisateur proprietaire) { this.proprietaire = proprietaire; }

    public List<Equipement> getEquipements() { return equipements; }
    public void setEquipements(List<Equipement> equipements) { this.equipements = equipements; }
}