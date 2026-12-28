package com.reservation.reservation_salle_lubumbashi.service;

import com.reservation.reservation_salle_lubumbashi.model.ImageSalle;
import com.reservation.reservation_salle_lubumbashi.model.Salle;

import com.reservation.reservation_salle_lubumbashi.repository.ImageSalleRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ImageSalleService {

    @Autowired
    private ImageSalleRepository imageSalleRepository;

    // AJOUTER UNE IMAGE
    public ImageSalle ajouterImage(
            ImageSalle imageSalle) {

        return imageSalleRepository.save(imageSalle);
    }

    // LISTER TOUTES LES IMAGES
    public List<ImageSalle> listerImages() {
        return imageSalleRepository.findAll();
    }

    // RECHERCHER PAR ID
    public Optional<ImageSalle> trouverParId(Integer id) {
        return imageSalleRepository.findById(id);
    }

    // RECHERCHER LES IMAGES D'UNE SALLE
    public List<ImageSalle> chercherParSalle(
            Salle salle) {

        return imageSalleRepository.findBySalle(salle);
    }

    // SUPPRIMER UNE IMAGE
    public void supprimerImage(Integer id) {
        imageSalleRepository.deleteById(id);
    }
}