package com.teapass.dto;

import com.teapass.entity.SubscriptionStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class SubscriptionDtos {

    public record SubscriptionCreateRequest(
            Long planId,
            String paymentMethod
    ) {}

    public record SubscriptionResponse(
            Long id,
            String passCode,
            Long customerId,
            String customerName,
            String customerEmail,
            Long stallId,
            String stallName,
            String stallAddress,
            String stallCity,
            Long planId,
            String planName,
            int totalCredits,
            int usedCredits,
            int remainingCredits,
            int dailyLimit,
            LocalDate startDate,
            LocalDate expiryDate,
            SubscriptionStatus status,
            String qrToken,
            long daysRemaining,
            LocalDateTime createdAt
    ) {}

    public record DigitalTeaPassCardResponse(
            Long subscriptionId,
            String passCode,
            String customerName,
            String customerPhone,
            Long stallId,
            String stallName,
            String stallAddress,
            String stallCity,
            String planName,
            int remainingCredits,
            int totalCredits,
            int dailyLimit,
            int cupsRedeemedToday,
            int dailyLimitRemainingToday,
            LocalDate expiryDate,
            long daysRemaining,
            SubscriptionStatus status,
            String qrToken
    ) {}
}
