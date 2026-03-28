package legal.backend.repository;

import legal.backend.model.CitizenProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CitizenProfileRepository extends JpaRepository<CitizenProfile, Long> {

    // Logged-in user ki profile nikalne ke liye (Foreign Key 'user_id' se)
    Optional<CitizenProfile> findByUserId(Long userId);

    // Registration validation
    boolean existsByPrimaryPhone(String primaryPhone);
    boolean existsByAadhaarNumber(String aadhaarNumber);
}