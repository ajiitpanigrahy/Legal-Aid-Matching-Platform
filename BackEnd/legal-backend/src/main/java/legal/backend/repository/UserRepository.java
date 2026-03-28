package legal.backend.repository;

import legal.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Login ke time email se user dhoondne ke liye
    Optional<User> findByEmail(String email);

    // JWT token validation ke time username se dhoondne ke liye
    Optional<User> findByUsername(String username);

    // Registration ke time check karna ki email pehle se toh nahi hai
    boolean existsByEmail(String email);

    // Registration ke time check karna ki username taken toh nahi hai
    boolean existsByUsername(String username);
}