package com.reservation.reservation_salle_lubumbashi.service;

import com.reservation.reservation_salle_lubumbashi.model.Equipement;
import com.reservation.reservation_salle_lubumbashi.model.Salle;
import com.reservation.reservation_salle_lubumbashi.model.Utilisateur;
import com.reservation.reservation_salle_lubumbashi.repository.EquipementRepository;
import com.reservation.reservation_salle_lubumbashi.repository.SalleRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class SalleService {

    @Autowired
    private SalleRepository salleRepository;

    @Autowired
    private EquipementRepository equipementRepository;

    // Chemin vers le dossier static de ton projet
    private final String DOSSIER_DESTINATION = "src/main/resources/static/images/salles/";

    // AJOUTER UNE SALLE AVEC ENREGISTREMENT DE L'IMAGE DANS STATIC
    @Transactional
    public Salle ajouterSalle(Salle salle, MultipartFile image) {
        
        if (image != null && !image.isEmpty()) {
            try {
                // 1. S'assurer que le dossier src/main/resources/static/images/salles/ existe
                Path dossierPath = Paths.get(DOSSIER_DESTINATION);
                if (!Files.exists(dossierPath)) {
                    Files.createDirectories(dossierPath);
                }

                // 2. Générer un nom unique pour l'image
                String nomFichierOriginal = image.getOriginalFilename();
                String extension = "";
                if (nomFichierOriginal != null && nomFichierOriginal.contains(".")) {
                    extension = nomFichierOriginal.substring(nomFichierOriginal.lastIndexOf("."));
                }
                String nouveauNomFichier = UUID.randomUUID().toString() + extension;

                // 3. Sauvegarder le fichier physiquement sur le disque
                Path ciblePath = dossierPath.resolve(nouveauNomFichier);
                Files.copy(image.getInputStream(), ciblePath, StandardCopyOption.REPLACE_EXISTING);

                // 4. Stocker le chemin exact demandé dans MySQL : images/salles/nomImage.jpg
                salle.setImagePrincipale("images/salles/" + nouveauNomFichier);

            } catch (IOException e) {
                throw new RuntimeException("Impossible d'enregistrer l'image dans le dossier static", e);
            }
        }

        // Appel de ta logique existante pour finaliser l'ajout
        return ajouterSalle(salle);
    }

    // AJOUTER UNE SALLE (Logique d'origine conservée)
    @Transactional
    public Salle ajouterSalle(Salle salle) {
        salle.setDisponibilite(true);
        salle.setDateCreation(LocalDateTime.now());

        // Liaison des équipements
        if (salle.getEquipements() != null && !salle.getEquipements().isEmpty()) {
            List<Equipement> equipementsGeres = new ArrayList<>();
            for (Equipement eq : salle.getEquipements()) {
                equipementRepository.findById(eq.getIdEquipement())
                    .ifPresent(equipementsGeres::add);
            }
            salle.setEquipements(equipementsGeres);
        }

        return salleRepository.save(salle);
    }

    // LISTER TOUTES LES SALLES
    public List<Salle> listerSalles() {
        return salleRepository.findAll();
    }

    // RECHERCHER PAR ID
    public Optional<Salle> trouverParId(Integer id) {
        return salleRepository.findById(id);
    }

    // RECHERCHER PAR COMMUNE
    public List<Salle> chercherParCommune(String commune) {
        return salleRepository.findByCommune(commune);
    }

    // RECHERCHER PAR PROPRIETAIRE
    public List<Salle> chercherParProprietaire(Utilisateur proprietaire) {
        return salleRepository.findByProprietaire(proprietaire);
    }

    // MODIFIER UNE SALLE
    @Transactional
    public Salle modifierSalle(Integer id, Salle nouvelleSalle) {
        Salle salle = salleRepository.findById(id).orElse(null);

        if (salle == null) {
            return null;
        }

        salle.setNomSalle(nouvelleSalle.getNomSalle());
        salle.setDescription(nouvelleSalle.getDescription());
        salle.setAdresse(nouvelleSalle.getAdresse());
        salle.setCommune(nouvelleSalle.getCommune());
        salle.setCapacite(nouvelleSalle.getCapacite());
        salle.setPrix(nouvelleSalle.getPrix());
        salle.setImagePrincipale(nouvelleSalle.getImagePrincipale());
        salle.setDevise(nouvelleSalle.getDevise());
        salle.setProprietaire(nouvelleSalle.getProprietaire());
        salle.setDisponibilite(nouvelleSalle.getDisponibilite());

        if (nouvelleSalle.getEquipements() != null) {
            List<Equipement> equipementsGeres = new ArrayList<>();
            for (Equipement eq : nouvelleSalle.getEquipements()) {
                equipementRepository.findById(eq.getIdEquipement())
                    .ifPresent(equipementsGeres::add);
            }
            salle.setEquipements(equipementsGeres);
        } else {
            salle.setEquipements(new ArrayList<>());
        }

        return salleRepository.save(salle);
    }

    // SUPPRIMER UNE SALLE
    @Transactional
    public void supprimerSalle(Integer id) {
        salleRepository.deleteById(id);
    }

    // SALLES D'UN PROPRIETAIRE
    public List<Salle> sallesProprietaire(Integer idProprietaire){
        Utilisateur proprietaire = new Utilisateur();
        proprietaire.setIdUtilisateur(idProprietaire);
        return salleRepository.findByProprietaire(proprietaire);
    }
    public List<Salle> rechercher(String motCle){
    return salleRepository.rechercher(motCle);
}
}