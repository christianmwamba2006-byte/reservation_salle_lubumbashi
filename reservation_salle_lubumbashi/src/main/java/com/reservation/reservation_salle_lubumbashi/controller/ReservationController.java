package com.reservation.reservation_salle_lubumbashi.controller;

import com.reservation.reservation_salle_lubumbashi.model.Reservation;
import com.reservation.reservation_salle_lubumbashi.model.StatutReservation;
import com.reservation.reservation_salle_lubumbashi.service.ReservationService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/reservations")
@CrossOrigin("*")
public class ReservationController {

    @Autowired
    private ReservationService reservationService;

    // AJOUTER UNE RESERVATION
    @PostMapping
    public ResponseEntity<?> reserver(@RequestBody Reservation reservation) {
        try {
            Reservation nouvelleReservation = reservationService.reserver(reservation);
            return ResponseEntity.ok(nouvelleReservation);
        } catch (RuntimeException e) {
            // Renvoie le message d'erreur du service au frontend avec un statut 400 Bad Request
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // LISTER TOUTES LES RESERVATIONS
    @GetMapping
    public List<Reservation> lister() {
        return reservationService.lister();
    }

    // RECHERCHER PAR ID
    @GetMapping("/{id}")
    public Reservation trouverParId(@PathVariable Integer id) {
        return reservationService.trouverParId(id);
    }

    // RESERVATIONS D'UN CLIENT
    @GetMapping("/client/{idUtilisateur}")
    public List<Reservation> reservationsClient(@PathVariable Integer idUtilisateur) {
        return reservationService.reservationsClient(idUtilisateur);
    }

    // RESERVATIONS D'UNE SALLE
    @GetMapping("/salle/{idSalle}")
    public List<Reservation> reservationsSalle(@PathVariable Integer idSalle) {
        return reservationService.reservationsSalle(idSalle);
    }

    // ACCEPTER UNE RESERVATION
    @PutMapping("/{id}/accepter")
    public Reservation accepter(@PathVariable Integer id) {
        return reservationService.changerStatut(id, StatutReservation.ACCEPTEE);
    }

    // REFUSER UNE RESERVATION
    @PutMapping("/{id}/refuser")
    public Reservation refuser(@PathVariable Integer id) {
        return reservationService.changerStatut(id, StatutReservation.REFUSEE);
    }

    // ANNULER UNE RESERVATION
    @PutMapping("/{id}/annuler")
    public Reservation annuler(@PathVariable Integer id) {
        return reservationService.changerStatut(id, StatutReservation.ANNULEE);
    }

    // SUPPRIMER UNE RESERVATION
    @DeleteMapping("/{id}")
    public void supprimer(@PathVariable Integer id) {
        reservationService.supprimer(id);
    }

    // RESERVATIONS D'UN PROPRIÉTAIRE
    @GetMapping("/proprietaire/{id}")
    public List<Reservation> reservationsProprietaire(@PathVariable Integer id) {
        return reservationService.reservationsProprietaire(id);
    }
    
}