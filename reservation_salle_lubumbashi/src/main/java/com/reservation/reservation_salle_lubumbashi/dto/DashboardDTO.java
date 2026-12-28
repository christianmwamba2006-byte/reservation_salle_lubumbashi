package com.reservation.reservation_salle_lubumbashi.dto;

import java.util.List;

public class DashboardDTO {
    

    // Statistiques
    private long totalEspaces;
    private long totalReservations;
    private long reservationsEnAttente;
    private long reservationsAcceptees;
    private long reservationsRefusees;
    private long reservationsAnnulees;

    // Informations
    private String prochaineReservation;

    // Graphique
    private List<String> labels;
    private List<Integer> valeurs;

    public DashboardDTO() {
    }

    public long getTotalEspaces() {
        return totalEspaces;
    }

    public void setTotalEspaces(long totalEspaces) {
        this.totalEspaces = totalEspaces;
    }

    public long getTotalReservations() {
        return totalReservations;
    }

    public void setTotalReservations(long totalReservations) {
        this.totalReservations = totalReservations;
    }

    public long getReservationsEnAttente() {
        return reservationsEnAttente;
    }

    public void setReservationsEnAttente(long reservationsEnAttente) {
        this.reservationsEnAttente = reservationsEnAttente;
    }

    public long getReservationsAcceptees() {
        return reservationsAcceptees;
    }

    public void setReservationsAcceptees(long reservationsAcceptees) {
        this.reservationsAcceptees = reservationsAcceptees;
    }

    public long getReservationsRefusees() {
        return reservationsRefusees;
    }

    public void setReservationsRefusees(long reservationsRefusees) {
        this.reservationsRefusees = reservationsRefusees;
    }

    public String getProchaineReservation() {
        return prochaineReservation;
    }

    public void setProchaineReservation(String prochaineReservation) {
        this.prochaineReservation = prochaineReservation;
    }

    public List<String> getLabels() {
        return labels;
    }

    public void setLabels(List<String> labels) {
        this.labels = labels;
    }

    public List<Integer> getValeurs() {
        return valeurs;
    }

    public void setValeurs(List<Integer> valeurs) {
        this.valeurs = valeurs;
    }
    public long getReservationsAnnulees() {
    return reservationsAnnulees;
}

public void setReservationsAnnulees(long reservationsAnnulees) {
    this.reservationsAnnulees = reservationsAnnulees;
}
}