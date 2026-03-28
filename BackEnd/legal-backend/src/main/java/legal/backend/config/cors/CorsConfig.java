package legal.backend.config.cors;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.Arrays;
import java.util.List;

@Configuration
public class CorsConfig {

    @Bean
    public CorsFilter corsFilter() {
        CorsConfiguration config = new CorsConfiguration();

        // 1. Kahan se requests aa sakti hain? (React ke default ports)
        // Production mein yahan actual domain name aayega (e.g., https://legalaid.com)
        config.setAllowedOrigins(List.of(
                "http://localhost:3000",  // Default Create React App
                "http://localhost:5173"   // Default Vite React App
        ));

        // 2. Kaun kaun se HTTP methods allowed hain?
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));

        // 3. Kaun kaun se Headers allowed hain?
        // 'Authorization' sabse zaroori hai kyunki humara JWT token isi header mein aayega
        config.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "Accept"));

        // 4. Kya frontend cookies ya credentials bhej sakta hai?
        config.setAllowCredentials(true);

        // 5. Yeh rules kis URL pattern par lagoo honge? ("/**" matlab saari APIs par)
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return new CorsFilter(source);
    }
}
