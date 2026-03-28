package legal.backend.service.impl;

import legal.backend.dto.request.*;
import legal.backend.dto.response.LoginResponse;
import legal.backend.model.*;
import legal.backend.enums.Role;
import legal.backend.repository.*;
import legal.backend.config.jwt.JwtUtil;
import legal.backend.service.AuditLogService;
import legal.backend.service.AuthService;
import legal.backend.util.UsernameGeneratorUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final CitizenProfileRepository citizenProfileRepository;
    private final LawyerProfileRepository lawyerProfileRepository;
    private final NgoProfileRepository ngoProfileRepository;
    private final AuditLogService auditLogService;

    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;
    private final UsernameGeneratorUtil usernameGeneratorUtil; // System-generated username ke liye
     private final TokenBlacklistRepository tokenBlacklistRepository;

    @Override
    public LoginResponse login(LoginRequest request) {
        log.info("Login attempt initiated for email: {}", request.getEmail());

        try {
            // 1. Verify credentials
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );

            // 2. Fetch User
            User user = userRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            // 3. Generate Token
            String token = jwtUtil.generateToken(user.getEmail());

            // 4. Get Display Name
            String displayName = "User";
            if (user.getRole() == Role.CITIZEN) {
                displayName = citizenProfileRepository.findByUserId(user.getId()).map(CitizenProfile::getFullName).orElse("Citizen");
            } else if (user.getRole() == Role.LAWYER) {
                displayName = lawyerProfileRepository.findByUserId(user.getId()).map(LawyerProfile::getFirstName).orElse("Lawyer");
            } else if (user.getRole() == Role.NGO) {
                displayName = ngoProfileRepository.findByUserId(user.getId()).map(NgoProfile::getName).orElse("NGO");
            }

            // SUCCESS LOGS
            log.info("User {} logged in successfully with role {}", user.getEmail(), user.getRole());
            auditLogService.logEvent("INFO", "User logged in successfully", "AuthServiceImpl.login", user.getEmail());

            return LoginResponse.builder()
                    .token(token)
                    .id(user.getId())
                    .username(user.getUsername())
                    .email(user.getEmail())
                    .role(user.getRole())
                    .name(displayName)
                    .build();

        } catch (Exception e) {
            // FAILURE LOGS
            log.error("Login failed for email {}: {}", request.getEmail(), e.getMessage());
            auditLogService.logEvent("WARN", "Failed login attempt: " + e.getMessage(), "AuthServiceImpl.login", request.getEmail());
            throw new RuntimeException("Invalid email or password");
        }
    }

    @Override
    @Transactional
    public String registerCitizen(CitizenRegisterDto request) {
        log.info("Attempting to register new Citizen with email: {}", request.getEmail());
        validateEmailNotTaken(request.getEmail()); // Username ki check hata di

        try {
            User user = createUserEntity(request, Role.CITIZEN);
            User savedUser = userRepository.save(user);

            CitizenProfile profile = CitizenProfile.builder()
                    .user(savedUser)
                    .fullName(request.getFullName())
                    .dob(request.getDob())
                    .gender(request.getGender())
                    .primaryPhone(request.getPrimaryPhone())
                    .aadhaarNumber(request.getAadhaarNumber())
                    .residentialAddress(request.getResidentialAddress())
                    .city(request.getCity())
                    .state(request.getState())
                    .pinCode(request.getPinCode())
                    .build();

            citizenProfileRepository.save(profile);

            // SUCCESS LOGS
            log.info("Citizen registered successfully with User ID: {}", savedUser.getId());
            auditLogService.logEvent("INFO", "New Citizen registered successfully", "AuthServiceImpl.registerCitizen", request.getEmail());

            return "Citizen registered successfully!";
        } catch (Exception e) {
            // ERROR LOGS (Database level issues)
            log.error("Error occurred while saving Citizen profile for email {}: {}", request.getEmail(), e.getMessage());
            auditLogService.logEvent("ERROR", "Citizen registration failed due to server error", "AuthServiceImpl.registerCitizen", request.getEmail());
            throw e; // Zaroori hai taaki @Transactional rollback kar sake
        }
    }

    @Override
    @Transactional
    public String registerLawyer(LawyerRegisterDto request) {
        log.info("Attempting to register new Lawyer with email: {}", request.getEmail());
        validateEmailNotTaken(request.getEmail());

        if(lawyerProfileRepository.existsByBarCouncilNumber(request.getBarCouncilNumber())){
            log.warn("Lawyer registration failed: Bar Council Number {} already exists", request.getBarCouncilNumber());
            throw new RuntimeException("Bar Council Number already registered!");
        }

        try {
            User user = createUserEntity(request, Role.LAWYER);
            User savedUser = userRepository.save(user);

            LawyerProfile profile = LawyerProfile.builder()
                    .user(savedUser)
                    .barCouncilNumber(request.getBarCouncilNumber())
                    .firstName(request.getFirstName())
                    .lastName(request.getLastName())
                    .phoneNumber(request.getPhoneNumber())
                    .gender(request.getGender())
                    .qualification(request.getQualification())
                    .specialization(request.getSpecialization())
                    .yearsOfExperience(request.getYearsOfExperience())
                    .officeAddress(request.getOfficeAddress())
                    .practicingCity(request.getPracticingCity())
                    .state(request.getState())
                    .pinCode(request.getPinCode())
                    .consultationFee(request.getConsultationFee())
                    .build();

            lawyerProfileRepository.save(profile);

            // SUCCESS LOGS
            log.info("Lawyer registered successfully with User ID: {}", savedUser.getId());
            auditLogService.logEvent("INFO", "New Lawyer registered (Pending Verification)", "AuthServiceImpl.registerLawyer", request.getEmail());

            return "Lawyer registered successfully! Pending admin verification.";
        } catch (Exception e) {
            log.error("Error occurred while saving Lawyer profile for email {}: {}", request.getEmail(), e.getMessage());
            auditLogService.logEvent("ERROR", "Lawyer registration failed due to server error", "AuthServiceImpl.registerLawyer", request.getEmail());
            throw e;
        }
    }

    @Override
    @Transactional
    public String registerNgo(NgoRegisterDto request) {
        log.info("Attempting to register new NGO with email: {}", request.getEmail());
        validateEmailNotTaken(request.getEmail());

        if(ngoProfileRepository.existsByRegistrationNumber(request.getRegistrationNumber())){
            log.warn("NGO registration failed: Registration Number {} already exists", request.getRegistrationNumber());
            throw new RuntimeException("NGO Registration Number already exists!");
        }

        try {
            User user = createUserEntity(request, Role.NGO);
            User savedUser = userRepository.save(user);

            NgoProfile profile = NgoProfile.builder()
                    .user(savedUser)
                    .registrationNumber(request.getRegistrationNumber())
                    .name(request.getName())
                    .ngoType(request.getNgoType())
                    .panNumber(request.getPanNumber())
                    .mission(request.getMission())
                    .establishmentDate(request.getEstablishmentDate())
                    .address(request.getAddress())
                    .city(request.getCity())
                    .state(request.getState())
                    .pinCode(request.getPinCode())
                    .website(request.getWebsite())
                    .build();

            ngoProfileRepository.save(profile);

            // SUCCESS LOGS
            log.info("NGO registered successfully with User ID: {}", savedUser.getId());
            auditLogService.logEvent("INFO", "New NGO registered (Pending Verification)", "AuthServiceImpl.registerNgo", request.getEmail());

            return "NGO registered successfully! Pending admin verification.";
        } catch (Exception e) {
            log.error("Error occurred while saving NGO profile for email {}: {}", request.getEmail(), e.getMessage());
            auditLogService.logEvent("ERROR", "NGO registration failed due to server error", "AuthServiceImpl.registerNgo", request.getEmail());
            throw e;
        }
    }

    // --- Helper Methods ---

    // Updated: Ab sirf email check karta hai
    private void validateEmailNotTaken(String email) {
        if (userRepository.existsByEmail(email)) {
            log.warn("Registration failed: Email {} is already in use", email);
            throw new RuntimeException("Email already in use!");
        }
    }

    // Updated: Username util use karta hai
    private User createUserEntity(BaseRegisterDto dto, Role role) {
        String uniqueUsername = usernameGeneratorUtil.generateUniqueUsername(dto.getEmail());

        // Log the generated username for debugging/auditing
        log.info("System generated unique username: {} for email: {}", uniqueUsername, dto.getEmail());

        return User.builder()
                .username(uniqueUsername) // Yahan seedha generated username assign ho gaya
                .email(dto.getEmail())
                .password(passwordEncoder.encode(dto.getPassword()))
                .role(role)
                .build();
    }

    @Override
    public void logout(String token) {
        try {
            // 1. Validation: Extract token string (Remove "Bearer ")
            String actualToken = token;
            if (token.startsWith("Bearer ")) {
                actualToken = token.substring(7);
            }

            // 2. Extract Details (Kaun logout kar raha hai aur token kab expire ho raha hai)
            String username = jwtUtil.extractUsername(actualToken);
            Date expirationDate = jwtUtil.extractExpiration(actualToken);

            // 3. Invalidation: Token ko blacklist database me save karo
            TokenBlacklist blacklistedToken = TokenBlacklist.builder()
                    .token(actualToken)
                    .expiresAt(expirationDate)
                    .build();
            tokenBlacklistRepository.save(blacklistedToken);

            // 4. Logging: Audit logs me record karo
            log.info("User {} logged out successfully. Token blacklisted.", username);
            auditLogService.logEvent("INFO", "User logged out securely", "AuthServiceImpl.logout", username);

        } catch (Exception e) {
            log.error("Error during logout process: {}", e.getMessage());
            auditLogService.logEvent("ERROR", "Failed logout attempt", "AuthServiceImpl.logout", "Unknown");
            throw new RuntimeException("Could not process logout. Invalid token.");
        }
    }

}