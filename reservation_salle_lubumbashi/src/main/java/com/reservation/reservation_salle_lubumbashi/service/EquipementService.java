package com.reservation.reservation_salle_lubumbashi.service;

import com.reservation.reservation_salle_lubumbashi.model.Equipement;
import com.reservation.reservation_salle_lubumbashi.repository.EquipementRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EquipementService {

    @Autowired
    private EquipementRepository equipementRepository;

    public List<Equipement> listerEquipements() {

        return equipementRepository.findAll();

    }

}