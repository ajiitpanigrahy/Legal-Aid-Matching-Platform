package legal.backend.dto.response;

import legal.backend.enums.Gender;
import legal.backend.enums.Role;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDate;

@Data
@Builder
public class CitizenProfileResponse {
    // User Core Details
    private Long userId;
    private String username;
    private String email;
    private Role role;

    // Profile Details
    private String fullName;
    private LocalDate dob;
    private Gender gender;
    private String primaryPhone;
    // Aadhaar ko frontend pe mask karke ya hide karke bhej sakte ho real app mein
    private String aadhaarNumber;
    private String residentialAddress;
    private String city;
    private String state;
    private String pinCode;
}