package com.reservation.reservation_salle_lubumbashi.repository;

import com.reservation.reservation_salle_lubumbashi.model.Reservation;
import com.reservation.reservation_salle_lubumbashi.model.StatutReservation;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ReservationRepository
        extends JpaRepository<Reservation,Integer>{

    List<Reservation> findBySalleIdSalle(Integer idSalle);

    List<Reservation> findByClientIdUtilisateur(Integer idUtilisateur);

    List<Reservation> findBySalleIdSalleAndDateEvenement(
            Integer idSalle,
            LocalDate dateEvenement
    );

    List<Reservation> findByStatut(StatutReservation statut);

    @Query("""
    SELECT r
    FROM Reservation r
    WHERE r.salle.proprietaire.idUtilisateur = :idProprietaire
    ORDER BY r.dateEvenement DESC,
             r.heureDebut ASC
    """)
    List<Reservation> trouverReservationsProprietaire(@Param("idProprietaire") Integer idProprietaire);
    long countBySalleProprietaireIdUtilisateur(Integer idUtilisateur);

long countBySalleProprietaireIdUtilisateurAndStatut(
        Integer idUtilisateur,
        StatutReservation statut
);

long countByClientIdUtilisateur(Integer idUtilisateur);

long countByClientIdUtilisateurAndStatut(
        Integer idUtilisateur,
        StatutReservation statut        
);

// Prochaine réservation du client
Reservation findFirstByClientIdUtilisateurAndDateEvenementGreaterThanEqualOrderByDateEvenementAscHeureDebutAsc(
        Integer idUtilisateur,
        LocalDate date
);

// Prochaine réservation du propriétaire
Reservation findFirstBySalleProprietaireIdUtilisateurAndDateEvenementGreaterThanEqualOrderByDateEvenementAscHeureDebutAsc(
        Integer idUtilisateur,
        LocalDate date
);
List<Reservation> findByClientIdUtilisateurAndDateEvenementGreaterThanEqual(
        Integer idUtilisateur,
        LocalDate date
);

List<Reservation> findBySalleProprietaireIdUtilisateurAndDateEvenementGreaterThanEqual(
        Integer idUtilisateur,
        LocalDate date
);
  
}