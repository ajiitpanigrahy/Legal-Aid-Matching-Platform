package legal.backend.model;

import jakarta.persistence.*;
import legal.backend.enums.Gender;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "citizen_profiles")
public class CitizenProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String fullName;

    private LocalDate dob;

    @Enumerated(EnumType.STRING)
    private Gender gender;

    @Column(unique = true)
    private String primaryPhone;

    @Column(unique = true)
    private String aadhaarNumber; // Real world me isko baad me encrypt karenge

    private String residentialAddress;
    private String city;
    private String state;
    private String pinCode;
}