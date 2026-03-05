package com.example.bike.controller;

import com.example.bike.model.Bike;
import com.example.bike.repository.BikeRepository;
import com.example.bike.repository.OwnerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bikes")
public class BikeController {

    @Autowired
    private BikeRepository bikeRepo;
    @Autowired private OwnerRepository ownerRepo;

    @PostMapping
    public Bike registerBike(@RequestBody Bike bike) {
        return bikeRepo.save(bike);
    }

    @GetMapping("/owner/{ownerId}")
    public List<Bike> getBikesByOwner(@PathVariable Long ownerId) {
        return bikeRepo.findByOwnerId(ownerId);
    }

    @PutMapping("/{bikeId}")
    public Bike updateStatus(@PathVariable Long bikeId, @RequestBody Bike bikeDetails) {
        Bike bike = bikeRepo.findById(bikeId).orElseThrow();
        bike.setStatus(bikeDetails.getStatus());
        bike.setServiceNotes(bikeDetails.getServiceNotes());
        return bikeRepo.save(bike);
    }
}