package com.reservation.reservation_salle_lubumbashi.service;

import com.reservation.reservation_salle_lubumbashi.model.Notification;
import com.reservation.reservation_salle_lubumbashi.repository.NotificationRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    // Liste toutes les notifications d'un utilisateur
    public List<Notification> listerNotifications(Integer idUtilisateur){
        return notificationRepository
                .findByIdUtilisateurOrderByDateCreationDesc(idUtilisateur);
    }

    // CORRIGÉ : On extrait les 5 premiers éléments directement depuis la liste des non lues
    public List<Notification> dernieresNotifications(Integer idUtilisateur){
        List<Notification> nonLues = notificationRepository
                .findByIdUtilisateurAndLueFalseOrderByDateCreationDesc(idUtilisateur);
        
        // Sécurité pour ne pas dépasser la taille de la liste si elle contient moins de 5 éléments
        return nonLues.subList(0, Math.min(nonLues.size(), 5));
    }

    // Ajouter une notification
    public Notification ajouterNotification(Notification notification){
        notification.setLue(false);
        
        if (notification.getDateCreation() == null) {
            notification.setDateCreation(LocalDateTime.now());
        }

        return notificationRepository.save(notification);
    }

    // Nombre de notifications non lues
    public long nombreNonLues(Integer idUtilisateur){
        return notificationRepository
                .countByIdUtilisateurAndLueFalse(idUtilisateur);
    }

    // Marquer une notification spécifique comme lue
    public Notification marquerCommeLue(Integer id){
        Notification notification = notificationRepository
                .findById(id)
                .orElse(null);

        if (notification == null) {
            return null;
        }

        notification.setLue(true);
        return notificationRepository.save(notification);
    }

    // Tout marquer comme lu
    public void toutMarquerCommeLu(Integer idUtilisateur){
        List<Notification> notifications = notificationRepository
                .findByIdUtilisateurOrderByDateCreationDesc(idUtilisateur);

        for(Notification notification : notifications){
            notification.setLue(true);
        }

        notificationRepository.saveAll(notifications);
    }

    // Supprimer uniquement les notifications lues d'un utilisateur
    public void supprimerNotificationsLues(Integer idUtilisateur){
        List<Notification> notifications = notificationRepository
                .findByIdUtilisateurOrderByDateCreationDesc(idUtilisateur);

        notifications.removeIf(n -> !Boolean.TRUE.equals(n.getLue()));
        notificationRepository.deleteAll(notifications);
    }
}