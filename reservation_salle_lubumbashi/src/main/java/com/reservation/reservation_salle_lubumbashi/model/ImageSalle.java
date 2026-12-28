package com.reservation.reservation_salle_lubumbashi.model;

import jakarta.persistence.*;

@Entity
@Table(name = "image_salle")
public class ImageSalle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "idimage")
    private Integer idImage;

    @Column(name = "nom_image")
    private String nomImage;

    @Column(name = "chemin_image", nullable = false)
    private String cheminImage;

    // RELATION AVEC SALLE
    @ManyToOne
    @JoinColumn(name = "id_salle")
    private Salle salle;

    // CONSTRUCTEUR VIDE
    public ImageSalle() {
    }

    // GETTERS ET SETTERS
    public Integer getIdImage() {
        return idImage;
    }

    public void setIdImage(Integer idImage) {
        this.idImage = idImage;
    }

    public String getNomImage() {
        return nomImage;
    }

    public void setNomImage(String nomImage) {
        this.nomImage = nomImage;
    }

    public String getCheminImage() {
        return cheminImage;
    }

    public void setCheminImage(String cheminImage) {
        this.cheminImage = cheminImage;
    }

    public Salle getSalle() {
        return salle;
    }

    public void setSalle(Salle salle) {
        
        this.salle = salle;
    }
}