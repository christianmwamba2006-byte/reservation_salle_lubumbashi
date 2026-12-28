package com.reservation.reservation_salle_lubumbashi.repository;

import com.reservation.reservation_salle_lubumbashi.model.Salle;
import com.reservation.reservation_salle_lubumbashi.model.Utilisateur;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SalleRepository extends JpaRepository<Salle, Integer> {

    List<Salle> findByCommune(String commune);

    List<Salle> findByProprietaire(Utilisateur proprietaire);

    List<Salle> findByDisponibilite(Boolean disponibilite);

    List<Salle> findByCommuneAndDisponibilite(
            String commune,
            Boolean disponibilite);

    List<Salle> findByNomSalleContainingIgnoreCase(String nomSalle);
    long countByProprietaireIdUtilisateur(Integer idUtilisateur);

long countByProprietaireIdUtilisateurAndDisponibilite(
        Integer idUtilisateur,
        Boolean disponibilite
        
        
        
);
@Query("""
SELECT s FROM Salle s
WHERE LOWER(s.nomSalle) LIKE LOWER(CONCAT('%', :motCle, '%'))
OR LOWER(s.commune) LIKE LOWER(CONCAT('%', :motCle, '%'))
OR LOWER(s.adresse) LIKE LOWER(CONCAT('%', :motCle, '%'))
""")
List<Salle> rechercher(String motCle);
}
