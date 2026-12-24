package com.teapass.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class PlanDtos {

    public record PlanRequest(
            Long stallId,

            @NotBlank(message = "Plan name is required")
            String name,

            String description,

            @NotNull(message = "Total cups is required")
            @Min(value = 1, message = "Total cups must be at least 1")
            Integer totalCups,

            @NotNull(message = "Daily limit is required")
            @Min(value = 1, message = "Daily limit must be at least 1")
            Integer dailyLimit,

            @NotNull(message = "Validity days is required")
            @Min(value = 1, message = "Validity must be at least 1 day")
            Integer validityDays,

            @NotNull(message = "Original price is required")
            @DecimalMin(value = "1.0", message = "Original price must be positive")
            BigDecimal originalPrice,

            @NotNull(message = "Discounted price is required")
            @DecimalMin(value = "1.0", message = "Discounted price must be positive")
            BigDecimal discountedPrice,

            Boolean active
    ) {}

    public record PlanResponse(
            Long id,
            Long stallId,
            String stallName,
            String stallCity,
            String name,
            String description,
            int totalCups,
            int dailyLimit,
            int validityDays,
            BigDecimal originalPrice,
            BigDecimal discountedPrice,
            BigDecimal savingsAmount,
            int savingsPercentage,
            boolean active,
            LocalDateTime createdAt
    ) {}
}
