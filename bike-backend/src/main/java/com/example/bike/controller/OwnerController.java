package com.example.bike.controller;

import com.example.bike.model.Owner;
import com.example.bike.repository.OwnerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@RequestMapping("/api/owners")
@CrossOrigin(origins = "http://localhost:3000")
public class OwnerController {

    @Autowired
    private OwnerRepository ownerRepo;

    @PostMapping("/register")
    public Owner register(@RequestBody Owner owner) {
        return ownerRepo.save(owner);
    }

    @PostMapping("/login")
    public Owner login(@RequestBody Owner login) {
        return ownerRepo.findAll().stream()
                .filter(o -> o.getUsername().equals(login.getUsername())
                        && o.getPassword().equals(login.getPassword()))
                .findFirst()
                .orElse(null);
    }
}