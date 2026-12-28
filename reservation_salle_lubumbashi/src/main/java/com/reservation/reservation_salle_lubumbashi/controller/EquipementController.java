package com.reservation.reservation_salle_lubumbashi.controller;

import com.reservation.reservation_salle_lubumbashi.model.Equipement;
import com.reservation.reservation_salle_lubumbashi.service.EquipementService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/equipements")

@CrossOrigin("*")

public class EquipementController {

    @Autowired
    private EquipementService EquipementService;

    @GetMapping

    public List<Equipement> listerEquipements() {

        return EquipementService.listerEquipements();

    }

}