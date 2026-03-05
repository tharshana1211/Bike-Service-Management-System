package com.example.bike.repository;

import com.example.bike.model.Bike;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BikeRepository extends JpaRepository<Bike, Long> {
    List<Bike> findByOwnerId(Long ownerId);
}
