package com.reservation.reservation_salle_lubumbashi.service;

import com.reservation.reservation_salle_lubumbashi.model.Reservation;
import com.reservation.reservation_salle_lubumbashi.model.Salle;
import com.reservation.reservation_salle_lubumbashi.model.StatutReservation;
import com.reservation.reservation_salle_lubumbashi.repository.ReservationRepository;
import com.reservation.reservation_salle_lubumbashi.repository.SalleRepository;
import com.reservation.reservation_salle_lubumbashi.model.Notification;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReservationService {

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private ReservationRepository reservationRepository;

    @Autowired
    private SalleRepository salleRepository;

    // ENREGISTRER UNE RESERVATION
    public Reservation reserver(Reservation reservation) {

        // Vérifier que la salle existe
        Salle salle = salleRepository.findById(reservation.getSalle().getIdSalle())
                .orElseThrow(() -> new RuntimeException("Salle introuvable."));

        // Vérifier la disponibilité de la salle
        if (!salle.getDisponibilite()) {
            throw new RuntimeException("Cette salle est actuellement indisponible.");
        }

        // Vérifier que la date n'est pas passée
        if (reservation.getDateEvenement().isBefore(LocalDate.now())) {
            throw new RuntimeException("La date de réservation est invalide (elle ne peut pas être dans le passé).");
        }

        // Vérifier les heures
        if (!reservation.getHeureDebut().isBefore(reservation.getHeureFin())) {
            throw new RuntimeException("L'heure de fin est invalide (elle doit être après l'heure de début).");
        }

        // Vérifier la capacité
        if (reservation.getNombrePersonnes() > salle.getCapacite()) {
            throw new RuntimeException("Le nombre de personnes dépasse la capacité maximale de la salle (" + salle.getCapacite() + " personnes).");
        }

        // Vérifier les conflits d'horaires
        List<Reservation> reservations = reservationRepository.findBySalleIdSalleAndDateEvenement(
                salle.getIdSalle(),
                reservation.getDateEvenement()
        );

        for (Reservation r : reservations) {
            boolean conflit = reservation.getHeureDebut().isBefore(r.getHeureFin()) &&
                              reservation.getHeureFin().isAfter(r.getHeureDebut());

            if (conflit && r.getStatut() != StatutReservation.REFUSEE) { // Optionnel: ignorer les réservations refusées
                throw new RuntimeException("Cette salle est déjà réservée pour ce créneau.");
            }
        }

        // Affecter la salle récupérée depuis la base
        reservation.setSalle(salle);

        // Statut par défaut
        reservation.setStatut(StatutReservation.EN_ATTENTE);

        // Date de création
        reservation.setDateReservation(LocalDateTime.now());

        // Sauvegarde
        Reservation reservationSauvegardee = reservationRepository.save(reservation);

        // Création de la notification
        Notification notification = new Notification();
        notification.setIdUtilisateur(salle.getProprietaire().getIdUtilisateur());
        notification.setTitre("Nouvelle réservation");
        notification.setMessage(
                reservation.getClient().getPrenom() + 
                " souhaite réserver votre salle " + 
                salle.getNomSalle()
        );
        notification.setIdReservation(reservationSauvegardee.getIdReservation());
        notification.setIdSalle(salle.getIdSalle());

        notificationService.ajouterNotification(notification);

        return reservationSauvegardee;
    }

    // LISTER TOUTES LES RESERVATIONS
    public List<Reservation> lister() {
        return reservationRepository.findAll();
    }

    // RECHERCHER PAR ID
    public Reservation trouverParId(Integer id) {
        return reservationRepository.findById(id).orElse(null);
    }

    // LISTER LES RESERVATIONS D'UN CLIENT
    public List<Reservation> reservationsClient(Integer idUtilisateur) {
        return reservationRepository.findByClientIdUtilisateur(idUtilisateur);
    }

    // LISTER LES RESERVATIONS D'UNE SALLE
    public List<Reservation> reservationsSalle(Integer idSalle) {
        return reservationRepository.findBySalleIdSalle(idSalle);
    }

    // SUPPRIMER UNE RESERVATION
    public void supprimer(Integer id){
        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Réservation introuvable"));

        if(reservation.getStatut() == StatutReservation.ACCEPTEE){
            throw new RuntimeException("Impossible de supprimer une réservation acceptée.");
        }

        reservationRepository.delete(reservation);
    }

    // CHANGER LE STATUT
    public Reservation changerStatut(Integer id, StatutReservation statut) {
        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Réservation introuvable."));

        reservation.setStatut(statut);
        
        Reservation reservationSauvegardee = reservationRepository.save(reservation);

        Notification notification = new Notification();
        notification.setIdUtilisateur(reservation.getClient().getIdUtilisateur());
        notification.setIdReservation(reservation.getIdReservation());
        notification.setIdSalle(reservation.getSalle().getIdSalle());

        if(statut == StatutReservation.ACCEPTEE){
            notification.setTitre("Réservation acceptée");
            notification.setMessage("Votre réservation de " + reservation.getSalle().getNomSalle() + " a été acceptée.");
        } else if(statut == StatutReservation.REFUSEE){
            notification.setTitre("Réservation refusée");
            notification.setMessage("Votre réservation de " + reservation.getSalle().getNomSalle() + " a été refusée.");
        }

        notificationService.ajouterNotification(notification);

        return reservationSauvegardee;
    }

    // LISTER LES RESERVATIONS D'UN PROPRIÉTAIRE
    public List<Reservation> reservationsProprietaire(Integer idProprietaire) {
        return reservationRepository.trouverReservationsProprietaire(idProprietaire);
    }
}