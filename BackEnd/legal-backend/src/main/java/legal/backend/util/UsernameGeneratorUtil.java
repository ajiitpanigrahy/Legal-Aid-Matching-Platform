package legal.backend.util;

import legal.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
@RequiredArgsConstructor
public class UsernameGeneratorUtil {

    private final UserRepository userRepository;

    public String generateUniqueUsername(String email) {
        // 1. Email me se '@' ke pehle wala hissa nikal lo (e.g., rahul.sharma@gmail.com -> rahul.sharma)
        String baseName = email.split("@")[0];

        // 2. Sirf alphabets aur numbers rakho (special characters hata do)
        String cleanBase = baseName.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();

        String generatedUsername;
        boolean isUnique;

        do {
            // 3. 4 digit ka ek random string banao (UUID ka use karke)
            String randomSuffix = UUID.randomUUID().toString().substring(0, 4);

            // 4. Dono ko jod do (e.g., rahulsharma_a7f2)
            generatedUsername = cleanBase + "_" + randomSuffix;

            // 5. Database me check karo ki kya yeh pehle se kisi aur ka toh nahi hai?
            isUnique = !userRepository.existsByUsername(generatedUsername);

        } while (!isUnique); // Agar unique nahi hai, toh wapas naya suffix banao

        return generatedUsername;
    }
}