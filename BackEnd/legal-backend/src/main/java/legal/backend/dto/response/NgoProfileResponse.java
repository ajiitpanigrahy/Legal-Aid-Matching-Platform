package legal.backend.dto.response;

import legal.backend.enums.NgoType;
import legal.backend.enums.Role;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDate;

@Data
@Builder
public class NgoProfileResponse {
    private Long userId;
    private String username;
    private String email;
    private Role role;
    private boolean isVerified;
    private boolean is80GApproved;
    private boolean isFCRAEnabled;

    private String registrationNumber;
    private String name;
    private NgoType ngoType;
    private String panNumber;
    private String mission;
    private LocalDate establishmentDate;
    private String address;
    private String city;
    private String state;
    private String pinCode;
    private String website;
}