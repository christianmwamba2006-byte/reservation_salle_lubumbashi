package com.reservation.reservation_salle_lubumbashi.service;

import com.reservation.reservation_salle_lubumbashi.dto.DashboardDTO;
import com.reservation.reservation_salle_lubumbashi.model.Reservation;
import com.reservation.reservation_salle_lubumbashi.model.Role;
import com.reservation.reservation_salle_lubumbashi.model.StatutReservation;
import com.reservation.reservation_salle_lubumbashi.model.Utilisateur;
import com.reservation.reservation_salle_lubumbashi.repository.ReservationRepository;
import com.reservation.reservation_salle_lubumbashi.repository.SalleRepository;
import com.reservation.reservation_salle_lubumbashi.repository.UtilisateurRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class DashboardService {

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    @Autowired
    private SalleRepository salleRepository;

    @Autowired
    private ReservationRepository reservationRepository;

    public DashboardDTO chargerDashboard(Integer idUtilisateur) {

        Utilisateur utilisateur = utilisateurRepository
                .findById(idUtilisateur)
                .orElseThrow(() ->
                        new RuntimeException("Utilisateur introuvable."));

        DashboardDTO dashboard = new DashboardDTO();

        if (utilisateur.getRole() == Role.PROPRIETAIRE) {

            dashboard.setTotalEspaces(
                    salleRepository.countByProprietaireIdUtilisateur(idUtilisateur)
            );

            dashboard.setTotalReservations(
                    reservationRepository.countBySalleProprietaireIdUtilisateur(idUtilisateur)
            );

            dashboard.setReservationsEnAttente(
                    reservationRepository
                            .countBySalleProprietaireIdUtilisateurAndStatut(
                                    idUtilisateur,
                                    StatutReservation.EN_ATTENTE
                            )
            );

            dashboard.setReservationsAcceptees(
                    reservationRepository
                            .countBySalleProprietaireIdUtilisateurAndStatut(
                                    idUtilisateur,
                                    StatutReservation.ACCEPTEE
                            )
            );

            dashboard.setReservationsRefusees(
                    reservationRepository
                            .countBySalleProprietaireIdUtilisateurAndStatut(
                                    idUtilisateur,
                                    StatutReservation.REFUSEE
                            )
            );

            dashboard.setReservationsAnnulees(
                    reservationRepository
                            .countBySalleProprietaireIdUtilisateurAndStatut(
                                    idUtilisateur,
                                    StatutReservation.ANNULEE
                            )
            );

        } else {

            dashboard.setTotalEspaces(0);

            dashboard.setTotalReservations(
                    reservationRepository.countByClientIdUtilisateur(idUtilisateur)
            );

            dashboard.setReservationsEnAttente(
                    reservationRepository
                            .countByClientIdUtilisateurAndStatut(
                                    idUtilisateur,
                                    StatutReservation.EN_ATTENTE
                            )
            );

            dashboard.setReservationsAcceptees(
                    reservationRepository
                            .countByClientIdUtilisateurAndStatut(
                                    idUtilisateur,
                                    StatutReservation.ACCEPTEE
                            )
            );

            dashboard.setReservationsRefusees(
                    reservationRepository
                            .countByClientIdUtilisateurAndStatut(
                                    idUtilisateur,
                                    StatutReservation.REFUSEE
                            )
            );

            dashboard.setReservationsAnnulees(
                    reservationRepository
                            .countByClientIdUtilisateurAndStatut(
                                    idUtilisateur,
                                    StatutReservation.ANNULEE
                            )
            );

        }

        chargerProchaineReservation(
                dashboard,
                utilisateur,
                idUtilisateur
        );

        chargerGraphique(
                dashboard,
                utilisateur,
                idUtilisateur
        );

        return dashboard;
    } // <-- AJOUTÉ : Accolade pour fermer correctement la méthode chargerDashboard()

    private void chargerProchaineReservation(
            DashboardDTO dashboard,
            Utilisateur utilisateur,
            Integer idUtilisateur) {

        Reservation reservation;

        if (utilisateur.getRole() == Role.PROPRIETAIRE) {

            reservation = reservationRepository
                    .findFirstBySalleProprietaireIdUtilisateurAndDateEvenementGreaterThanEqualOrderByDateEvenementAscHeureDebutAsc(
                            idUtilisateur,
                            LocalDate.now()
                    );

        } else {

            reservation = reservationRepository
                    .findFirstByClientIdUtilisateurAndDateEvenementGreaterThanEqualOrderByDateEvenementAscHeureDebutAsc(
                            idUtilisateur,
                            LocalDate.now()
                    );

        }

        if (reservation == null) {

            dashboard.setProchaineReservation(
                    "Vous n'avez aucune réservation à venir."
            );

            return;
        }

        dashboard.setProchaineReservation(
                reservation.getSalle().getNomSalle()
                        + " • "
                        + reservation.getDateEvenement()
                        + " à "
                        + reservation.getHeureDebut()
        );
    }

    private void chargerGraphique(
            DashboardDTO dashboard,
            Utilisateur utilisateur,
            Integer idUtilisateur) {

        List<String> labels = new ArrayList<>();
        List<Integer> valeurs = new ArrayList<>();

        LocalDate debut = LocalDate.now().minusDays(29);

        List<Reservation> reservations;

        if (utilisateur.getRole() == Role.PROPRIETAIRE) {

            reservations = reservationRepository
                    .findBySalleProprietaireIdUtilisateurAndDateEvenementGreaterThanEqual(
                            idUtilisateur,
                            debut
                    );

        } else {

            reservations = reservationRepository
                    .findByClientIdUtilisateurAndDateEvenementGreaterThanEqual(
                            idUtilisateur,
                            debut
                    );

        }

        for (int i = 0; i < 30; i++) {

            LocalDate jour = debut.plusDays(i);

            labels.add(String.valueOf(jour.getDayOfMonth()));

            int compteur = 0;

            for (Reservation reservation : reservations) {

                if (reservation.getDateEvenement().equals(jour)) {

                    compteur++;

                }

            }

            valeurs.add(compteur);

        }

        dashboard.setLabels(labels);

        dashboard.setValeurs(valeurs);

    }
} 