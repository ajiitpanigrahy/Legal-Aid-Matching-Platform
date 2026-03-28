package legal.backend.config.security;

import legal.backend.config.jwt.JwtAuthFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration // Spring ko batata hai ki yeh configuration class hai
@EnableWebSecurity // Spring Security features ko chalu karta hai
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;
    private final UserDetailsService userDetailsService;

    // 1. Password ko encrypt aur match karne ka tool (BCrypt industry standard hai)
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // 2. Authentication Provider banata hai jo Database aur PasswordEncoder ko use karke user ko verify karega
    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();
        authProvider.setUserDetailsService(userDetailsService); // Database se dhoondne ka logic
        authProvider.setPasswordEncoder(passwordEncoder()); // Password check karne ka tool
        return authProvider;
    }

    // 3. Login karne ka manager (AuthController me isko bulayenge)
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    // 4. Sabse main rules (Kaun aa sakta hai, kaun nahi)
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(AbstractHttpConfigurer::disable) // CSRF disable kiya kyunki hum React use karenge aur Token bhejenge (Cookies nahi)
                .cors(org.springframework.security.config.Customizer.withDefaults()) // <-- YEH LINE ADD KARNI HAI
                .authorizeHttpRequests(auth -> auth
                        // '/auth/' se shuru hone wali saari APIs sabke liye khuli hain (Login/Register karne ke liye)
                        .requestMatchers("/legal/auth/v1/**","/auth/**", "/error").permitAll()
                        // Baaki koi bhi API hit karni ho, toh JWT token (login) zaruri hai
                        .anyRequest().authenticated()
                )
                // Hum session (state) server par save nahi karenge, har request me naya token aayega (Stateless)
                .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authenticationProvider(authenticationProvider()) // Apna custom provider set kiya
                // Default UsernamePassword filter chalne se pehle humara apna JwtAuthFilter chalao
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
