package com.reservation.reservation_salle_lubumbashi.repository;

import com.reservation.reservation_salle_lubumbashi.model.Equipement;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EquipementRepository
        extends JpaRepository<Equipement, Integer> {

}