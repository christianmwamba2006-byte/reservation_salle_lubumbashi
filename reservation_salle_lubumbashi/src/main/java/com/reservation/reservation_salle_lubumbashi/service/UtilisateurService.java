package com.reservation.reservation_salle_lubumbashi.service;

import com.reservation.reservation_salle_lubumbashi.model.StatutCompte;
import com.reservation.reservation_salle_lubumbashi.model.Utilisateur;
import com.reservation.reservation_salle_lubumbashi.repository.UtilisateurRepository;
import com.reservation.reservation_salle_lubumbashi.model.Role;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.time.LocalDateTime;

@Service
public class UtilisateurService {

    private final UtilisateurRepository utilisateurRepository;

    @Autowired
    public UtilisateurService(UtilisateurRepository utilisateurRepository) {
        this.utilisateurRepository = utilisateurRepository;
    }

    // AJOUTER UN UTILISATEUR
   public Utilisateur ajouterUtilisateur(Utilisateur utilisateur) {

    utilisateur.setRole(Role.CLIENT);

    utilisateur.setStatutCompte(StatutCompte.ACTIF);

    utilisateur.setDateCreation(LocalDateTime.now());

    return utilisateurRepository.save(utilisateur);
}

    // LISTER TOUS LES UTILISATEURS
    public List<Utilisateur> listerUtilisateurs() {
        return utilisateurRepository.findAll();
    }

    // RECHERCHER PAR ID
    public Optional<Utilisateur> trouverParId(Integer id) {
        return utilisateurRepository.findById(id);
    }

    // RECHERCHER PAR EMAIL
    public Utilisateur trouverParEmail(String email) {
        return utilisateurRepository.findByEmail(email);
    }

    // SUPPRIMER UN UTILISATEUR
    public void supprimerUtilisateur(Integer id) {
        utilisateurRepository.deleteById(id);
    }

    // SE CONNECTER
    public Utilisateur connecter(String email, String motDePasse) {
        Utilisateur utilisateur = utilisateurRepository.findByEmail(email);

        if (utilisateur == null) {
            return null;
        }

        if (motDePasse == null || !motDePasse.equals(utilisateur.getMotDePasse())) {
            return null;
        }

        return utilisateur;
    }

    // MODIFIER
    public Utilisateur modifierUtilisateur(Integer id, Utilisateur nouveauUtilisateur) {

    Utilisateur utilisateur = utilisateurRepository.findById(id).orElse(null);

    if (utilisateur == null) {
        return null;
    }

    utilisateur.setNom(nouveauUtilisateur.getNom());
    utilisateur.setPrenom(nouveauUtilisateur.getPrenom());
    utilisateur.setEmail(nouveauUtilisateur.getEmail());
    utilisateur.setTelephone(nouveauUtilisateur.getTelephone());

    return utilisateurRepository.save(utilisateur);
}

}
