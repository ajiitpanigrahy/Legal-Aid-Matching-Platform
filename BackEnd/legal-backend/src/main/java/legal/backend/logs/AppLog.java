package legal.backend.logs;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "system_logs") // Table ka naam system_logs best rahega
public class AppLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Log ka level: INFO, WARN, ERROR
    @Column(nullable = false)
    private String level;

    // Asli message (Lamba ho sakta hai isliye TEXT use kiya)
    @Column(columnDefinition = "TEXT", nullable = false)
    private String message;

    // Kis class ya method se error aaya
    private String source;

    // Kis user ne yeh action kiya (Optional, kyunki error bina login ke bhi aa sakta hai)
    private String userEmail;

    // Kab hua yeh action
    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime timestamp;
}