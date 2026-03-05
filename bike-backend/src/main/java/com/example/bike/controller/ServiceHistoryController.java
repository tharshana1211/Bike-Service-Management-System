package com.example.bike.controller;

import com.example.bike.model.ServiceHistory;
import com.example.bike.repository.BikeRepository;
import com.example.bike.repository.ServiceHistoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/service-history")
public class ServiceHistoryController {

    @Autowired
    private ServiceHistoryRepository historyRepo;
    @Autowired private BikeRepository bikeRepo;

    @PostMapping
    public ServiceHistory addHistory(@RequestBody ServiceHistory history) {
        history.setCompletedOn(LocalDateTime.now());
        return historyRepo.save(history);
    }

    @GetMapping("/{bikeId}")
    public List<ServiceHistory> getHistory(@PathVariable Long bikeId) {
        return historyRepo.findByBikeId(bikeId);
    }
}
