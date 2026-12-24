package com.teapass.controller;

import com.teapass.dto.PaymentDtos.*;
import com.teapass.entity.User;
import com.teapass.security.CurrentUserHelper;
import com.teapass.service.PaymentService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;
    private final CurrentUserHelper currentUserHelper;

    public PaymentController(PaymentService paymentService, CurrentUserHelper currentUserHelper) {
        this.paymentService = paymentService;
        this.currentUserHelper = currentUserHelper;
    }

    @PostMapping("/create-order")
    public ResponseEntity<OrderResponse> createOrder(@Valid @RequestBody CreateOrderRequest request) {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(paymentService.createOrder(user, request));
    }

    @PostMapping("/verify")
    public ResponseEntity<PaymentResponse> verifyPayment(@Valid @RequestBody VerifyPaymentRequest request) {
        User user = currentUserHelper.getCurrentUser();
        return ResponseEntity.ok(paymentService.verifyAndActivate(user, request));
    }
}
