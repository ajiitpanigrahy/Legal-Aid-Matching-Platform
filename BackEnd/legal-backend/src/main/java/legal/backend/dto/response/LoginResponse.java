package legal.backend.dto.response;

import legal.backend.enums.Role;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class LoginResponse {

    // Security Token
    private String token;

    // Token ka type (Standard is "Bearer")
    @Builder.Default
    private String type = "Bearer";

    // User Details for Frontend Session (React Context / Redux)
    private Long id;
    private String username;
    private String email;
    private Role role; // Isse frontend decide karega kaunsa dashboard dikhana hai

    // Profile se nikal kar naam bhejenge taaki UI me "Welcome, [Name]" dikhe
    private String name;
}