package legal.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import legal.backend.enums.CaseCategory;
import legal.backend.enums.Gender;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
public class LawyerRegisterDto extends BaseRegisterDto {

    @NotBlank(message = "Bar Council Number is required")
    private String barCouncilNumber;

    @NotBlank(message = "First name is required")
    private String firstName;
    private String lastName;
    private String phoneNumber;
    private Gender gender;

    @NotBlank(message = "Qualification is required")
    private String qualification;

    @NotNull(message = "Specialization is required")
    private CaseCategory specialization;

    private int yearsOfExperience;
    private String officeAddress;

    @NotBlank(message = "Practicing city is required")
    private String practicingCity;
    private String state;

    @Pattern(regexp = "^[1-9][0-9]{5}$", message = "Invalid Indian Pincode")
    private String pinCode;

    private Double consultationFee;
}