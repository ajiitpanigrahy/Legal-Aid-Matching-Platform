package legal.backend.custom.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.Map;

@Data
@Builder
public class ErrorResponse {
    private LocalDateTime timestamp;
    private int status;
    private String error;
    private String message;

    // Agar form validation fail hoti hai (jaise email galat format me hai)
    // toh kis field me kya error hai, wo is map me aayega
    private Map<String, String> validationErrors;
}