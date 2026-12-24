package com.teapass.dto;

import com.teapass.entity.RedemptionMethod;
import com.teapass.entity.RedemptionStatus;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public class RedemptionDtos {

    public record VerifyRedemptionRequest(
            String qrToken,
            String passCode
    ) {}

    public record VerifyRedemptionResponse(
            boolean valid,
            String message,
            Long subscriptionId,
            String passCode,
            String qrToken,
            Long customerId,
            String customerName,
            String customerPhone,
            Long stallId,
            String stallName,
            String planName,
            int totalCredits,
            int remainingCredits,
            int dailyLimit,
            int cupsRedeemedToday,
            int dailyLimitRemainingToday,
            String expiryDate,
            boolean isExpired
    ) {}

    public record ConfirmRedemptionRequest(
            Long subscriptionId,
            String qrToken,
            String passCode,

            @NotNull(message = "Cups to redeem is required")
            @Min(value = 1, message = "Must redeem at least 1 cup")
            Integer cups,

            RedemptionMethod method,
            String notes
    ) {}

    public record RedemptionResponse(
            Long id,
            String transactionRef,
            Long subscriptionId,
            String passCode,
            Long stallId,
            String stallName,
            Long customerId,
            String customerName,
            int cupsRedeemed,
            int creditsBefore,
            int creditsAfter,
            RedemptionMethod redemptionMethod,
            RedemptionStatus status,
            String notes,
            LocalDateTime redeemedAt
    ) {}
}
