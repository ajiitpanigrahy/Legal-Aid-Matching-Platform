package legal.backend.repository;

import legal.backend.model.LawyerProfile;
import legal.backend.enums.CaseCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LawyerProfileRepository extends JpaRepository<LawyerProfile, Long> {

    Optional<LawyerProfile> findByUserId(Long userId);

    // Bar Council number duplicate na ho
    boolean existsByBarCouncilNumber(String barCouncilNumber);

    // --- Milestone 2 & 3 (Directory & Matching Engine) Methods ---

    // Sirf unhi lawyers ko dikhao jo Admin se verified hain
    List<LawyerProfile> findByIsVerifiedTrue();

    // City aur State ke hisaab se verified lawyers dhoondo (Location Filter)
    List<LawyerProfile> findByStateAndPracticingCityAndIsVerifiedTrue(String state, String practicingCity);

    // Case type ke hisaab se verified lawyers dhoondo (Expertise Filter)
    List<LawyerProfile> findBySpecializationAndIsVerifiedTrue(CaseCategory specialization);
}