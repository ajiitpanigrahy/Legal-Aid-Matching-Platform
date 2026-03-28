package legal.backend.repository;

import legal.backend.model.NgoProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface NgoProfileRepository extends JpaRepository<NgoProfile, Long> {

    Optional<NgoProfile> findByUserId(Long userId);

    // Registration IDs duplicate na ho
    boolean existsByRegistrationNumber(String registrationNumber);
    boolean existsByPanNumber(String panNumber);

    // --- Milestone 2 (Directory) Methods ---

    // Sirf verified NGOs ki list
    List<NgoProfile> findByIsVerifiedTrue();

    // City aur State ke hisaab se verified NGOs (Location Filter)
    List<NgoProfile> findByStateAndCityAndIsVerifiedTrue(String state, String city);
}