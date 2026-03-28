package legal.backend.service;

import legal.backend.logs.AppLog;
import legal.backend.repository.AppLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuditLogService {

    private final AppLogRepository appLogRepository;

    // @Async lagane se yeh background thread me chalega, user ko wait nahi karna padega
    @Async
    public void logEvent(String level, String message, String source, String userEmail) {
        AppLog log = AppLog.builder()
                .level(level)
                .message(message)
                .source(source)
                .userEmail(userEmail)
                .build();

        appLogRepository.save(log);
    }
}