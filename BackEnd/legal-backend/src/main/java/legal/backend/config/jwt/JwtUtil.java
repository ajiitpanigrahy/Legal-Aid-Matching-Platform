package legal.backend.config.jwt;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;
import java.util.function.Function;

@Component // Isse Spring Boot is class ka object apne aap bana kar manage karega
public class JwtUtil {

    // application.properties se secret key nikal rahe hain (Token ko sign karne ke liye)
    @Value("${app.jwt.secret:9a4f2c8d3b7a1e6f45c8a0b3f267d8b1d4e6f3c8a9d2b5f8e3a9c8b5f6v8a3d9}")
    private String secretKey;

    // Token kitni der valid rahega (e.g., 24 ghante = 86400000 milliseconds)
    @Value("${app.jwt.expiration-ms:86400000}")
    private long jwtExpirationMs;

    // 1. Token Generate karne ka method (Login ke time use hoga)
    public String generateToken(String username) {
        return Jwts.builder()
                .setSubject(username) // Token ke andar kiska naam likhna hai (Subject)
                .setIssuedAt(new Date(System.currentTimeMillis())) // Token kab bana (Current time)
                .setExpiration(new Date(System.currentTimeMillis() + jwtExpirationMs)) // Token kab expire hoga
                .signWith(getSigningKey(), SignatureAlgorithm.HS256) // Secret key se token par digital signature lagana, taaki koi hack na kar sake
                .compact(); // Sab kuch pack karke ek String (Token) bana do
    }

    // 2. Token me se Username nikalne ka method
    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject); // JWT se 'Subject' (username) nikal lo
    }

    // 3. Check karna ki token valid hai ya nahi
    public boolean isTokenValid(String token, UserDetails userDetails) {
        final String username = extractUsername(token);
        // Agar token ka username aur database ka username match karta hai, aur token expire nahi hua hai, toh valid hai
        return (username.equals(userDetails.getUsername())) && !isTokenExpired(token);
    }

    // --- Helper Methods (Internal use ke liye) ---

    private boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date()); // Check if expiration date is before current time
    }

    public Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    private <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey()) // Secret key dekar lock kholna taaki data padh sakein
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    private Key getSigningKey() {
        byte[] keyBytes = Decoders.BASE64.decode(secretKey); // String key ko byte array me convert karna
        return Keys.hmacShaKeyFor(keyBytes); // JWT library ke format me key return karna
    }
}