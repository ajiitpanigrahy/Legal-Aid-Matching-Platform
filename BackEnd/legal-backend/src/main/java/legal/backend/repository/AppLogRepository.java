package legal.backend.repository;

import legal.backend.logs.AppLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AppLogRepository extends JpaRepository<AppLog, Long> {
    // Aage chal kar Admin panel ke liye hum methods bana sakte hain
    // jaise: List<AppLog> findByLevel(String level);
}