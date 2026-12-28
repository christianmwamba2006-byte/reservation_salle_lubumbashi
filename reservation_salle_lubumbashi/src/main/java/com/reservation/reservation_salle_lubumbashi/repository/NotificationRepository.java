package com.reservation.reservation_salle_lubumbashi.repository;

import com.reservation.reservation_salle_lubumbashi.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Integer> {

    // Toutes les notifications d'un utilisateur
    List<Notification> findByIdUtilisateurOrderByDateCreationDesc(Integer idUtilisateur);

    // Notifications non lues
    List<Notification> findByIdUtilisateurAndLueFalseOrderByDateCreationDesc(Integer idUtilisateur);

    // Nombre de notifications non lues
    long countByIdUtilisateurAndLueFalse(Integer idUtilisateur);
}