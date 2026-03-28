package legal.backend.config.jwt;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import legal.backend.config.security.CustomUserDetailsService;
import legal.backend.repository.TokenBlacklistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
// OncePerRequestFilter matlab har HTTP request par yeh sirf ek baar chalega
public class JwtAuthFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;
    private final CustomUserDetailsService userDetailsService;
    private final TokenBlacklistRepository tokenBlacklistRepository;

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain) throws ServletException, IOException {

        // 1. Request ke Header me se 'Authorization' wala part nikalo
        final String authHeader = request.getHeader("Authorization");
        final String jwt;
        final String userEmail;

        // 2. Agar header khali hai ya 'Bearer ' se shuru nahi hota, toh token nahi hai. Request ko aage jaane do (bina login ke).
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        // 3. "Bearer " word ko hata kar asli token nikal lo (Pehle 7 characters hata do)
        jwt = authHeader.substring(7);

        if (tokenBlacklistRepository.existsByToken(jwt)) {
            // Agar token blacklist me hai, toh aage mat jane do (401 Unauthorized fek do)
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.getWriter().write("Token has been invalidated (Logged out)");
            return;
        }

        // 4. Token me se user ka email (ya username) nikal lo
        userEmail = jwtUtil.extractUsername(jwt);

        // 5. Agar email mil gaya aur user abhi tak Spring Context (memory) me login nahi hai
        if (userEmail != null && SecurityContextHolder.getContext().getAuthentication() == null) {

            // Database se user ki details nikalo
            UserDetails userDetails = this.userDetailsService.loadUserByUsername(userEmail);

            // 6. Check karo ki token asli aur valid hai ya nahi
            if (jwtUtil.isTokenValid(jwt, userDetails)) {
                // 7. Token valid hai! Ab Spring Security ko batao ki yeh banda authenticated hai
                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                        userDetails,
                        null,
                        userDetails.getAuthorities() // Roles add karo
                );

                // Request ki extra details save karo (IP address, session id)
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                // 8. Spring ke Security Context me is user ko set kar do (User officially logged in ho gaya is request ke liye)
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }
        // 9. Agle filter ya controller par request ko bhej do
        filterChain.doFilter(request, response);
    }
}