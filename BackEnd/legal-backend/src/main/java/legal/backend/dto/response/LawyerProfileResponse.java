package legal.backend.dto.response;

import legal.backend.enums.CaseCategory;
import legal.backend.enums.Gender;
import legal.backend.enums.Role;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class LawyerProfileResponse {
    private Long userId;
    private String username;
    private String email;
    private Role role;
    private boolean isVerified;

    private String barCouncilNumber;
    private String firstName;
    private String lastName;
    private String phoneNumber;
    private Gender gender;
    private String qualification;
    private CaseCategory specialization;
    private int yearsOfExperience;
    private String officeAddress;
    private String practicingCity;
    private String state;
    private String pinCode;
    private Double consultationFee;
}