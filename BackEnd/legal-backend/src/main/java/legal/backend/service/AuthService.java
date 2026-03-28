package legal.backend.service;

import legal.backend.dto.request.CitizenRegisterDto;
import legal.backend.dto.request.LawyerRegisterDto;
import legal.backend.dto.request.LoginRequest;
import legal.backend.dto.request.NgoRegisterDto;
import legal.backend.dto.response.LoginResponse;

public interface AuthService {

    // Login method jo JWT token aur details return karega
    LoginResponse login(LoginRequest request);

    // Registration methods jo success message return karenge
    String registerCitizen(CitizenRegisterDto request);
    String registerLawyer(LawyerRegisterDto request);
    String registerNgo(NgoRegisterDto request);
    void logout(String token) ;

}