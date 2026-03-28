package legal.backend.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import legal.backend.dto.request.CitizenRegisterDto;
import legal.backend.dto.request.LawyerRegisterDto;
import legal.backend.dto.request.LoginRequest;
import legal.backend.dto.request.NgoRegisterDto;
import legal.backend.dto.response.LoginResponse;
import legal.backend.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController // Iska matlab yeh class JSON response return karegi
@RequestMapping("legal/auth/v1") // Is class ki saari APIs '/auth' se shuru hongi
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    // 1. Login API -> POST /auth/login
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        // Service se token aur user details laakar return kar do
        return ResponseEntity.ok(authService.login(request));
    }

    // 2. Citizen Registration API -> POST /auth/register/citizen
    @PostMapping("/register/citizen")
    public ResponseEntity<String> registerCitizen(@Valid @RequestBody CitizenRegisterDto request) {
        return ResponseEntity.ok(authService.registerCitizen(request));
    }

    // 3. Lawyer Registration API -> POST /auth/register/lawyer
    @PostMapping("/register/lawyer")
    public ResponseEntity<String> registerLawyer(@Valid @RequestBody LawyerRegisterDto request) {
        return ResponseEntity.ok(authService.registerLawyer(request));
    }

    // 4. NGO Registration API -> POST /auth/register/ngo
    @PostMapping("/register/ngo")
    public ResponseEntity<String> registerNgo(@Valid @RequestBody NgoRegisterDto request) {
        return ResponseEntity.ok(authService.registerNgo(request));
    }

    // 5. Logout API -> POST /auth/logout
    @PostMapping("/logout")
    public ResponseEntity<String> logout(HttpServletRequest request) {

        // Header se token nikalna
        String authHeader = request.getHeader("Authorization");

        // Validation: Check if token exists
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.badRequest().body("Invalid or missing token");
        }

        // Service ko token dekar invalidate karna
        authService.logout(authHeader);

        return ResponseEntity.ok("Logged out successfully");
    }
}
