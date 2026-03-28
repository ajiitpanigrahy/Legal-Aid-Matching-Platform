package legal.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import legal.backend.enums.Gender;
import lombok.Data;
import lombok.EqualsAndHashCode;
import java.time.LocalDate;

@Data
@EqualsAndHashCode(callSuper = true)
public class CitizenRegisterDto extends BaseRegisterDto {

    @NotBlank(message = "Full name is required")
    private String fullName;

    private LocalDate dob;
    private Gender gender;
    private String primaryPhone;
    private String aadhaarNumber;

    private String residentialAddress;

    @NotBlank(message = "City is required")
    private String city;

    @NotBlank(message = "State is required")
    private String state;

    @Pattern(regexp = "^[1-9][0-9]{5}$", message = "Invalid Indian Pincode")
    private String pinCode;
}