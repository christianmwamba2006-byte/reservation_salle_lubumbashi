package com.reservation.reservation_salle_lubumbashi.controller;

import com.reservation.reservation_salle_lubumbashi.model.Notification;
import com.reservation.reservation_salle_lubumbashi.service.NotificationService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notifications")
@CrossOrigin(origins = "*")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    // Toutes les notifications d'un utilisateur
    @GetMapping("/{idUtilisateur}")
    public List<Notification> listerNotifications(
            @PathVariable Integer idUtilisateur){
        return notificationService.listerNotifications(idUtilisateur);
    }

    // Nombre de notifications non lues (Ancienne route conservée si nécessaire pour votre front)
    @GetMapping("/non-lues/{idUtilisateur}")
    public long nombreNonLues(
            @PathVariable Integer idUtilisateur){
        return notificationService.nombreNonLues(idUtilisateur);
    }

    // Ajouter une notification
    @PostMapping
    public Notification ajouterNotification(
            @RequestBody Notification notification){
        return notificationService.ajouterNotification(notification);
    }

    // ==========================================
    // MÉTHODES REMPLACÉES / MISES À JOUR
    // ==========================================

    // REMPLACÉ : Récupère le nombre de notifications non lues via /recentes/{id}
    @GetMapping("/recentes/{id}")
    public long nombreNotifications(
            @PathVariable Integer id){
        return notificationService.nombreNonLues(id);
    }

    // REMPLACÉ : Marquer une notification comme lue via /{id}
    @PutMapping("/{id}")
    public Notification marquerCommeLue(
            @PathVariable Integer id){
        return notificationService.marquerCommeLue(id);
    }

    // REMPLACÉ : Tout marquer comme lu via /toutLu/{id}
    @PutMapping("/toutLu/{id}")
    public void toutLu(
            @PathVariable Integer id){
        notificationService.toutMarquerCommeLu(id);
    }

    // ==========================================
    // NOUVELLES MÉTHODES AJOUTÉES
    // ==========================================

    // NOUVEAU : Supprimer toutes les notifications lues d'un utilisateur
    @DeleteMapping("/lues/{id}")
    public void supprimerLues(
            @PathVariable Integer id){
        notificationService.supprimerNotificationsLues(id);
    }
}