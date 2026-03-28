package legal.backend.enums;

public enum Role {
    CITIZEN("Citizen"),
    LAWYER("Legal Professional"),
    NGO("Non-Governmental Organization"),
    ADMIN("Administrator");

    private final String label;

    Role(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
