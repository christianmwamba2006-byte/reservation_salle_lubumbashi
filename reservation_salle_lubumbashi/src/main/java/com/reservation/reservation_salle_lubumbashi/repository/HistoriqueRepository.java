package com.reservation.reservation_salle_lubumbashi.repository;

import com.reservation.reservation_salle_lubumbashi.model.Historique;

import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HistoriqueRepository
        extends JpaRepository<Historique,Integer>{

    List<Historique>

    findTop20ByIdUtilisateurOrderByDateActionDesc(

            Integer idUtilisateur

    );

}