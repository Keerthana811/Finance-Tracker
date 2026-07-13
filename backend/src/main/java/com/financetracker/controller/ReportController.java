package com.financetracker.controller;

import com.financetracker.model.Transaction;
import com.financetracker.model.User;
import com.financetracker.repository.TransactionRepository;
import com.financetracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping("/export")
    public ResponseEntity<byte[]> exportCsv(@RequestParam Integer month, @RequestParam Integer year) {
        User user = getCurrentUser();
        YearMonth ym = YearMonth.of(year, month);
        LocalDate start = ym.atDay(1);
        LocalDate end = ym.atEndOfMonth();

        List<Transaction> transactions = transactionRepository.findByUserAndDateBetween(user, start, end);

        StringBuilder csv = new StringBuilder();
        csv.append("Date,Type,Category,Amount,Description\n");

        for (Transaction t : transactions) {
            csv.append(t.getDate()).append(",")
               .append(t.getType()).append(",")
               .append(t.getCategory()).append(",")
               .append(t.getAmount()).append(",")
               .append(t.getDescription() == null ? "" : t.getDescription().replace(",", " ")).append("\n");
        }

        byte[] csvBytes = csv.toString().getBytes(StandardCharsets.UTF_8);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.parseMediaType("text/csv"));
        headers.setContentDispositionFormData("attachment", "transactions_" + month + "_" + year + ".csv");

        return ResponseEntity.ok().headers(headers).body(csvBytes);
    }
}
