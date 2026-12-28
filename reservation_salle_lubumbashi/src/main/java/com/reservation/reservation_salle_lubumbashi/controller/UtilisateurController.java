package com.reservation.reservation_salle_lubumbashi.controller;

import com.reservation.reservation_salle_lubumbashi.model.Utilisateur;
import com.reservation.reservation_salle_lubumbashi.service.UtilisateurService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/utilisateurs")

public class UtilisateurController {

    @Autowired
    private UtilisateurService utilisateurService;

    // AJOUTER UN UTILISATEUR

    @PostMapping
    public Utilisateur ajouterUtilisateur(
            @RequestBody Utilisateur utilisateur) {

        return utilisateurService
                .ajouterUtilisateur(utilisateur);
    }

    // LISTER TOUS LES UTILISATEURS

    @GetMapping
    public List<Utilisateur> listerUtilisateurs() {

        return utilisateurService
                .listerUtilisateurs();
    }

    // RECHERCHER PAR ID

    @GetMapping("/{id}")
    public Optional<Utilisateur> trouverParId(
            @PathVariable Integer id) {

        return utilisateurService
                .trouverParId(id);
    }

    // SUPPRIMER UN UTILISATEUR

    @DeleteMapping("/{id}")
    public void supprimerUtilisateur(
            @PathVariable Integer id) {

        utilisateurService
                .supprimerUtilisateur(id);
    }

    // SE CONNECTER
    @PostMapping("/login")
public Utilisateur connexion(@RequestBody Utilisateur utilisateur) {

    return utilisateurService.connecter(

            utilisateur.getEmail(),

            utilisateur.getMotDePasse()

    );

}

    // MODIFIER UN UTILISATEUR
    @PutMapping("/{id}")
    public Utilisateur modifierUtilisateur(
            @PathVariable Integer id,
            @RequestBody Utilisateur nouveauUtilisateur) {

        return utilisateurService.modifierUtilisateur(id, nouveauUtilisateur);
    }
}
