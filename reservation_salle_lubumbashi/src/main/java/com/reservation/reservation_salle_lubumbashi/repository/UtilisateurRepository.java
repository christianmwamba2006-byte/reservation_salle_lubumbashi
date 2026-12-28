package com.reservation.reservation_salle_lubumbashi.repository;

import com.reservation.reservation_salle_lubumbashi.model.Utilisateur;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UtilisateurRepository
        extends JpaRepository<Utilisateur, Integer> {

    // RECHERCHE PAR EMAIL

    Utilisateur findByEmail(String email);

}