package legal.backend.model;

import jakarta.persistence.*;
import legal.backend.enums.NgoType;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "ngo_profiles")
public class NgoProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, unique = true)
    private String registrationNumber;

    @Column(nullable = false)
    private String name;

    @Enumerated(EnumType.STRING)
    private NgoType ngoType;

    @Column(unique = true)
    private String panNumber;

    @Column(columnDefinition = "TEXT")
    private String mission;

    private LocalDate establishmentDate;

    private String address;
    private String city;
    private String state;
    private String pinCode;

    private String website;

    @Builder.Default
    private boolean is80GApproved = false;

    @Builder.Default
    private boolean isFCRAEnabled = false;

    @Builder.Default
    private boolean isVerified = false; // Admin approval
}