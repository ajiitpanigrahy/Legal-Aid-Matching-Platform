package legal.backend.model;

import jakarta.persistence.*;
import legal.backend.enums.CaseCategory;
import legal.backend.enums.Gender;
import lombok.*;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "lawyer_profiles")
public class LawyerProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, unique = true)
    private String barCouncilNumber;

    @Column(nullable = false)
    private String firstName;

    @Column(nullable = false)
    private String lastName;

    private String phoneNumber;

    @Enumerated(EnumType.STRING)
    private Gender gender;

    private String qualification; // e.g., LLB, LLM

    @Enumerated(EnumType.STRING)
    private CaseCategory specialization; // Enum mapping

    private int yearsOfExperience;

    private String officeAddress;
    private String practicingCity;
    private String state;
    private String pinCode;

    private Double consultationFee;

    @Builder.Default
    private boolean isVerified = false; // Admin check karega
}