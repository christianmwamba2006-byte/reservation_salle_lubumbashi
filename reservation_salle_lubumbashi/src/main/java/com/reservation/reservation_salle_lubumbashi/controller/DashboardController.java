package com.reservation.reservation_salle_lubumbashi.controller;

import com.reservation.reservation_salle_lubumbashi.dto.DashboardDTO;
import com.reservation.reservation_salle_lubumbashi.service.DashboardService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/{idUtilisateur}")
    public DashboardDTO chargerDashboard(
            @PathVariable Integer idUtilisateur){

        return dashboardService.chargerDashboard(idUtilisateur);

    }

}