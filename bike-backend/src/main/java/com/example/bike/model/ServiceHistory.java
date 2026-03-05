package com.example.bike.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "service_history")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class ServiceHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "bike_id")
    private Bike bike;

    private LocalDateTime completedOn;
    private String partsChanged;
    private String workDone;
    private String recommendations;
}