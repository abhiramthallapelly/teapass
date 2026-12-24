package com.teapass.controller;

import com.teapass.dto.PlanDtos.PlanResponse;
import com.teapass.dto.SubscriptionDtos.*;
import com.teapass.entity.Subscription;
import com.teapass.entity.User;
import com.teapass.security.CurrentUserHelper;
import com.teapass.service.SubscriptionService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping
public class SubscriptionController {

    private final SubscriptionService subscriptionService;
    private final CurrentUserHelper currentUserHelper;

    public SubscriptionController(SubscriptionService subscriptionService, CurrentUserHelper currentUserHelper) {
        this.subscriptionService = subscriptionService;
        this.currentUserHelper = currentUserHelper;
    }

    @GetMapping("/api/plans")
    public ResponseEntity<List<PlanResponse>> getAllPlans() {
        return ResponseEntity.ok(subscriptionService.getAllActivePlans());
    }

    @GetMapping("/api/plans/stall/{stallId}")
    public ResponseEntity<List<PlanResponse>> getPlansByStall(@PathVariable Long stallId) {
        return ResponseEntity.ok(subscriptionService.getActivePlansByStall(stallId));
    }

    @PostMapping("/api/subscriptions")
    public ResponseEntity<SubscriptionResponse> createSubscription(@Valid @RequestBody SubscriptionCreateRequest request) {
        User user = currentUserHelper.getCurrentUser();
        Subscription sub = subscriptionService.createSubscription(user, request.planId());
        return ResponseEntity.ok(subscriptionService.mapToSubscriptionResponse(sub));
    }

    @PostMapping("/api/subscriptions/{id}/renew")
    public ResponseEntity<SubscriptionResponse> renewSubscription(@PathVariable Long id) {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(subscriptionService.renewSubscription(user, id));
    }
}
