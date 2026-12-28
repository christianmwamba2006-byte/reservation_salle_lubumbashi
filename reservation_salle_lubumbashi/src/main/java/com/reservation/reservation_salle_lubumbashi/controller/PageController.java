package com.reservation.reservation_salle_lubumbashi.controller;

import com.reservation.reservation_salle_lubumbashi.service.SalleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PageController {

    @Autowired
    private SalleService salleService;

    @GetMapping("/")
    public String accueil() {
        return "index";
    }

    @GetMapping("/salles-page")
    public String afficherSalles(Model model) {

        model.addAttribute(
                "salles",
                salleService.listerSalles());

        return "salles";
    }
}
