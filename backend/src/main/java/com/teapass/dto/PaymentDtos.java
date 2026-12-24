package com.teapass.dto;

import com.teapass.entity.PaymentStatus;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class PaymentDtos {

    public record CreateOrderRequest(
            @NotNull(message = "Plan ID is required")
            Long planId
    ) {}

    public record OrderResponse(
            String orderId,
            BigDecimal amount,
            String currency,
            String razorpayKeyId,
            Long planId,
            String planName,
            Long stallId,
            String stallName,
            boolean isMockMode
    ) {}

    public record VerifyPaymentRequest(
            String razorpayOrderId,
            String razorpayPaymentId,
            String razorpaySignature,
            Long planId
    ) {}

    public record PaymentResponse(
            Long id,
            String razorpayOrderId,
            String razorpayPaymentId,
            BigDecimal amount,
            String currency,
            PaymentStatus status,
            String paymentMethod,
            Long planId,
            String planName,
            Long stallId,
            String stallName,
            Long customerId,
            String customerName,
            Long subscriptionId,
            LocalDateTime createdAt
    ) {}
}
