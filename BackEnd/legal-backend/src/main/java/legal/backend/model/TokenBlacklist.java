package legal.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "token_blacklist")
public class TokenBlacklist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 512) // Token lamba hota hai
    private String token;

    // Token ka actual expiration time, taaki baad me hum expire ho chuke tokens ko DB se delete kar sakein (cleanup)
    @Column(nullable = false)
    private Date expiresAt;
}