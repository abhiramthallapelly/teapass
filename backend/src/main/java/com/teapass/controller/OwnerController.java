package com.teapass.controller;

import com.teapass.dto.DashboardDtos.OwnerDashboardResponse;
import com.teapass.dto.PlanDtos.PlanRequest;
import com.teapass.dto.PlanDtos.PlanResponse;
import com.teapass.dto.RedemptionDtos.*;
import com.teapass.dto.StallDtos.StallRequest;
import com.teapass.dto.StallDtos.StallResponse;
import com.teapass.dto.SubscriptionDtos.SubscriptionResponse;
import com.teapass.entity.User;
import com.teapass.security.CurrentUserHelper;
import com.teapass.service.OwnerService;
import com.teapass.service.RedemptionService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/owner")
@PreAuthorize("hasAuthority('ROLE_OWNER')")
public class OwnerController {

    private final OwnerService ownerService;
    private final RedemptionService redemptionService;
    private final CurrentUserHelper currentUserHelper;

    public OwnerController(OwnerService ownerService,
                           RedemptionService redemptionService,
                           CurrentUserHelper currentUserHelper) {
        this.ownerService = ownerService;
        this.redemptionService = redemptionService;
        this.currentUserHelper = currentUserHelper;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<OwnerDashboardResponse> getDashboard() {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(ownerService.getDashboard(user));
    }

    @GetMapping("/stall")
    public ResponseEntity<StallResponse> getStall() {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(ownerService.getMyStall(user));
    }

    @PostMapping("/stalls")
    public ResponseEntity<StallResponse> saveStall(@Valid @RequestBody StallRequest request) {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(ownerService.registerOrUpdateStall(user, request));
    }

    @GetMapping("/plans")
    public ResponseEntity<List<PlanResponse>> getPlans() {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(ownerService.getMyPlans(user));
    }

    @PostMapping("/plans")
    public ResponseEntity<PlanResponse> createPlan(@Valid @RequestBody PlanRequest request) {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(ownerService.createPlan(user, request));
    }

    @PutMapping("/plans/{id}")
    public ResponseEntity<PlanResponse> updatePlan(@PathVariable Long id, @Valid @RequestBody PlanRequest request) {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(ownerService.updatePlan(user, id, request));
    }

    @PatchMapping("/plans/{id}/toggle")
    public ResponseEntity<PlanResponse> togglePlan(@PathVariable Long id) {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(ownerService.togglePlanStatus(user, id));
    }

    @GetMapping("/customers")
    public ResponseEntity<List<SubscriptionResponse>> getCustomers() {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(ownerService.getMySubscribers(user));
    }

    @GetMapping("/redemptions")
    public ResponseEntity<List<RedemptionResponse>> getRedemptions() {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(ownerService.getMyRedemptions(user));
    }

    @PostMapping("/redeem/verify")
    public ResponseEntity<VerifyRedemptionResponse> verifyRedemption(@RequestBody VerifyRedemptionRequest request) {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(redemptionService.verifyPass(user, request));
    }

    @PostMapping("/redeem/confirm")
    public ResponseEntity<RedemptionResponse> confirmRedemption(@Valid @RequestBody ConfirmRedemptionRequest request) {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(redemptionService.confirmRedeem(user, request));
    }
}
