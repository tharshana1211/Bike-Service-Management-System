package com.example.bike.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "owners")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class Owner {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)  // ← use jakarta.persistence.Id
    private Long id;

    private String username;
    private String password;
    private String email;
}