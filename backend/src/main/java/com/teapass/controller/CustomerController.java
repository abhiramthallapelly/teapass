package com.teapass.controller;

import com.teapass.dto.DashboardDtos.CustomerDashboardResponse;
import com.teapass.dto.RedemptionDtos.RedemptionResponse;
import com.teapass.dto.StallDtos.StallResponse;
import com.teapass.dto.SubscriptionDtos.DigitalTeaPassCardResponse;
import com.teapass.dto.SubscriptionDtos.SubscriptionResponse;
import com.teapass.entity.User;
import com.teapass.security.CurrentUserHelper;
import com.teapass.service.CustomerService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/customer")
@PreAuthorize("hasAuthority('ROLE_CUSTOMER')")
public class CustomerController {

    private final CustomerService customerService;
    private final CurrentUserHelper currentUserHelper;

    public CustomerController(CustomerService customerService, CurrentUserHelper currentUserHelper) {
        this.customerService = customerService;
        this.currentUserHelper = currentUserHelper;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<CustomerDashboardResponse> getDashboard() {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(customerService.getDashboard(user));
    }

    @GetMapping("/stalls")
    public ResponseEntity<List<StallResponse>> getStalls(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String search) {
        return ResponseEntity.ok(customerService.getStalls(city, search));
    }

    @GetMapping("/stalls/{id}")
    public ResponseEntity<StallResponse> getStallById(@PathVariable Long id) {
        return ResponseEntity.ok(customerService.getStallById(id));
    }

    @GetMapping("/subscriptions")
    public ResponseEntity<List<SubscriptionResponse>> getSubscriptions() {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(customerService.getSubscriptions(user));
    }

    @GetMapping("/digital-card")
    public ResponseEntity<DigitalTeaPassCardResponse> getDigitalCard() {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(customerService.getDigitalCard(user));
    }

    @GetMapping("/transactions")
    public ResponseEntity<List<RedemptionResponse>> getTransactions() {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(customerService.getTransactions(user));
    }

    @GetMapping("/profile")
    public ResponseEntity<Map<String, Object>> getProfile() {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(Map.of(
                "id", user.getId(),
                "fullName", user.getFullName(),
                "email", user.getEmail(),
                "phone", user.getPhone() != null ? user.getPhone() : "",
                "role", user.getRole().name(),
                "createdAt", user.getCreatedAt()
        ));
    }

    @GetMapping("/cities")
    public ResponseEntity<List<String>> getCities() {
        return ResponseEntity.ok(customerService.getApprovedCities());
    }
}
