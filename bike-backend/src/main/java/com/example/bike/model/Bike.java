package com.example.bike.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "bikes")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class Bike {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "owner_id", nullable = false)
    private Owner owner;

    private String ownerName;
    private String contact;
    private String bikeModel;
    private String licenseNo;
    private String serviceType;
    private String issues;
    private String status;
    private String serviceNotes;
}