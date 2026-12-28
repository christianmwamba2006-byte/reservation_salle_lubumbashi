package com.reservation.reservation_salle_lubumbashi.controller;

import com.reservation.reservation_salle_lubumbashi.model.ImageSalle;
import com.reservation.reservation_salle_lubumbashi.service.ImageSalleService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/images")

public class ImageSalleController {

    @Autowired
    private ImageSalleService imageSalleService;

    // AJOUTER UNE IMAGE

    @PostMapping
    public ImageSalle ajouterImage(
            @RequestBody ImageSalle imageSalle) {

        return imageSalleService
                .ajouterImage(imageSalle);
    }

    // LISTER TOUTES LES IMAGES

    @GetMapping
    public List<ImageSalle> listerImages() {

        return imageSalleService
                .listerImages();
    }

    // RECHERCHER PAR ID

    @GetMapping("/{id}")
    public Optional<ImageSalle> trouverParId(
            @PathVariable Integer id) {

        return imageSalleService
                .trouverParId(id);
    }

    // SUPPRIMER UNE IMAGE

    @DeleteMapping("/{id}")
    public void supprimerImage(
            @PathVariable Integer id) {

        imageSalleService
                .supprimerImage(id);
    }
}