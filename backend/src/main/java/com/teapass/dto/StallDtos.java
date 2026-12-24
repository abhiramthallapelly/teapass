package com.teapass.dto;

import com.teapass.entity.StallStatus;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class StallDtos {

    public record StallRequest(
            @NotBlank(message = "Stall name is required")
            String name,

            String tagline,
            String description,

            @NotBlank(message = "Address is required")
            String address,

            @NotBlank(message = "City is required")
            String city,

            String state,
            String pincode,

            @NotNull(message = "Tea price is required")
            @DecimalMin(value = "1.0", message = "Tea price must be at least ₹1")
            BigDecimal teaPrice,

            String imageUrl,
            String openingTime,
            String closingTime
    ) {}

    public record StallResponse(
            Long id,
            Long ownerId,
            String ownerName,
            String ownerEmail,
            String name,
            String tagline,
            String description,
            String address,
            String city,
            String state,
            String pincode,
            BigDecimal teaPrice,
            String imageUrl,
            StallStatus status,
            BigDecimal ratingAvg,
            int totalReviews,
            String openingTime,
            String closingTime,
            LocalDateTime createdAt
    ) {}

    public record StallApprovalRequest(
            @NotNull(message = "Status is required")
            StallStatus status,
            String remarks
    ) {}
}
