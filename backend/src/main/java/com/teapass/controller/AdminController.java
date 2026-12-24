package com.teapass.controller;

import com.teapass.dto.DashboardDtos.AdminDashboardResponse;
import com.teapass.dto.PaymentDtos.PaymentResponse;
import com.teapass.dto.RedemptionDtos.RedemptionResponse;
import com.teapass.dto.StallDtos.StallApprovalRequest;
import com.teapass.dto.StallDtos.StallResponse;
import com.teapass.dto.SubscriptionDtos.SubscriptionResponse;
import com.teapass.entity.User;
import com.teapass.service.AdminService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasAuthority('ROLE_ADMIN')")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardResponse> getDashboard() {
        return ResponseEntity.ok(adminService.getDashboard());
    }

    @GetMapping("/stalls")
    public ResponseEntity<List<StallResponse>> getAllStalls() {
        return ResponseEntity.ok(adminService.getAllStalls());
    }

    @PutMapping("/stalls/{id}/approval")
    public ResponseEntity<StallResponse> approveOrRejectStall(
            @PathVariable Long id,
            @Valid @RequestBody StallApprovalRequest request) {
        return ResponseEntity.ok(adminService.approveOrRejectStall(id, request));
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @PatchMapping("/users/{id}/toggle-status")
    public ResponseEntity<User> toggleUserStatus(@PathVariable Long id) {
        return ResponseEntity.ok(adminService.toggleUserStatus(id));
    }

    @GetMapping("/subscriptions")
    public ResponseEntity<List<SubscriptionResponse>> getAllSubscriptions() {
        return ResponseEntity.ok(adminService.getAllSubscriptions());
    }

    @GetMapping("/transactions")
    public ResponseEntity<List<RedemptionResponse>> getAllTransactions() {
        return ResponseEntity.ok(adminService.getAllRedemptions());
    }

    @GetMapping("/payments")
    public ResponseEntity<List<PaymentResponse>> getAllPayments() {
        return ResponseEntity.ok(adminService.getAllPayments());
    }
}
