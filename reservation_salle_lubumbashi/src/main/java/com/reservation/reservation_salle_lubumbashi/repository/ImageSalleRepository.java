package com.reservation.reservation_salle_lubumbashi.repository;

import com.reservation.reservation_salle_lubumbashi.model.ImageSalle;
import com.reservation.reservation_salle_lubumbashi.model.Salle;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ImageSalleRepository
        extends JpaRepository<ImageSalle, Integer> {

    // RECHERCHER LES IMAGES D'UNE SALLE

    List<ImageSalle> findBySalle(Salle salle);

}
