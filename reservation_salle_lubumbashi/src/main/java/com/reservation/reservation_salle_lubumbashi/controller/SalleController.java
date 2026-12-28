package com.reservation.reservation_salle_lubumbashi.controller;

import com.reservation.reservation_salle_lubumbashi.model.Salle;
import com.reservation.reservation_salle_lubumbashi.model.Utilisateur;
import com.reservation.reservation_salle_lubumbashi.service.SalleService;
import com.reservation.reservation_salle_lubumbashi.model.Role;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/salles")
@CrossOrigin(origins = "*")
public class SalleController {

    @Autowired
    private SalleService salleService;

    // AJOUTER UNE SALLE AVEC OPTION D'IMAGE
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Salle ajouterSalle(
            @RequestPart("salle") Salle salle,
            @RequestPart(value = "image", required = false) MultipartFile image) {

        return salleService.ajouterSalle(salle, image);
        
    }

    // LISTER TOUTES LES SALLES
    @GetMapping
    public List<Salle> listerSalles() {
        return salleService.listerSalles();
    }

    // RECHERCHER UNE SALLE PAR ID
    @GetMapping("/{id}")
    public Optional<Salle> trouverParId(@PathVariable Integer id) {
        return salleService.trouverParId(id);
    }

    // RECHERCHER PAR COMMUNE
    @GetMapping("/commune/{commune}")
    public List<Salle> chercherParCommune(@PathVariable String commune) {
        return salleService.chercherParCommune(commune);
    }

    // SUPPRIMER UNE SALLE
    @DeleteMapping("/{id}")
    public void supprimerSalle(@PathVariable Integer id) {
        salleService.supprimerSalle(id);
    }
    
    // MODIFIER UNE SALLE
    @PutMapping("/{id}")
    public Salle modifierSalle(
            @PathVariable Integer id,
            @RequestBody Salle nouvelleSalle) {
        return salleService.modifierSalle(id, nouvelleSalle);
    }

    // SALLES D'UN PROPRIETAIRE
    @GetMapping("/proprietaire/{id}")
    public List<Salle> sallesProprietaire(@PathVariable Integer id) {
        return salleService.sallesProprietaire(id);
    }
    // QUE LES PROPRIETAIRES ET LES ADMINISTRATEURS PEUVENT AJOUTER UNE SALLE
@PostMapping
public Salle ajouterSalle(@RequestBody Salle salle) {

    Utilisateur proprietaire = salle.getProprietaire();

    
    if (proprietaire == null || proprietaire.getRole() == null) {
        throw new RuntimeException("Les informations du propriétaire ou son rôle sont manquants.");
    }

    
    if (proprietaire.getRole() != Role.ADMIN && proprietaire.getRole() != Role.PROPRIETAIRE) {
        throw new RuntimeException("Seuls les propriétaires ou les administrateurs peuvent ajouter une salle.");
    }

    return salleService.ajouterSalle(salle);
}
@GetMapping("/recherche")
public List<Salle> rechercher(@RequestParam String motCle){
    return salleService.rechercher(motCle);
}
}