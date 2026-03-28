package legal.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import legal.backend.enums.NgoType;
import lombok.Data;
import lombok.EqualsAndHashCode;
import java.time.LocalDate;

@Data
@EqualsAndHashCode(callSuper = true)
public class NgoRegisterDto extends BaseRegisterDto {

    @NotBlank(message = "Registration number is required")
    private String registrationNumber;

    @NotBlank(message = "NGO Name is required")
    private String name;

    @NotNull(message = "NGO Type is required")
    private NgoType ngoType;

    private String panNumber;
    private String mission;
    private LocalDate establishmentDate;

    private String address;
    private String city;
    private String state;

    @Pattern(regexp = "^[1-9][0-9]{5}$", message = "Invalid Indian Pincode")
    private String pinCode;

    private String website;
}