package legal.backend.config.security;

import legal.backend.model.User;
import legal.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    // Yeh method Spring Security automatically call karta hai jab usko user check karna hota hai
    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        // 1. Database se user dhoondo (Hum login ke liye Email use kar rahe hain)
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        // 2. Spring Security ke samajh aane wale 'UserDetails' object me apna data daal do
        return new org.springframework.security.core.userdetails.User(
                user.getEmail(), // Spring isko username maanta hai
                user.getPassword(), // Hashed password
                Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + user.getRole().name())) // User ka role batana (e.g., ROLE_LAWYER)
        );
    }
}