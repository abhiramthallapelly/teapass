package com.teapass.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "subscription_plans", indexes = {
    @Index(name = "idx_plans_stall", columnList = "stall_id")
})
public class SubscriptionPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "stall_id", nullable = false)
    private TeaStall stall;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "total_cups", nullable = false)
    private int totalCups;

    @Column(name = "daily_limit", nullable = false)
    private int dailyLimit = 1;

    @Column(name = "validity_days", nullable = false)
    private int validityDays = 30;

    @Column(name = "original_price", nullable = false, precision = 8, scale = 2)
    private BigDecimal originalPrice;

    @Column(name = "discounted_price", nullable = false, precision = 8, scale = 2)
    private BigDecimal discountedPrice;

    @Column(nullable = false)
    private boolean active = true;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public SubscriptionPlan() {}

    public SubscriptionPlan(TeaStall stall, String name, String description, int totalCups, int dailyLimit,
                            int validityDays, BigDecimal originalPrice, BigDecimal discountedPrice) {
        this.stall = stall;
        this.name = name;
        this.description = description;
        this.totalCups = totalCups;
        this.dailyLimit = dailyLimit;
        this.validityDays = validityDays;
        this.originalPrice = originalPrice;
        this.discountedPrice = discountedPrice;
        this.active = true;
    }

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public TeaStall getStall() { return stall; }
    public void setStall(TeaStall stall) { this.stall = stall; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public int getTotalCups() { return totalCups; }
    public void setTotalCups(int totalCups) { this.totalCups = totalCups; }

    public int getDailyLimit() { return dailyLimit; }
    public void setDailyLimit(int dailyLimit) { this.dailyLimit = dailyLimit; }

    public int getValidityDays() { return validityDays; }
    public void setValidityDays(int validityDays) { this.validityDays = validityDays; }

    public BigDecimal getOriginalPrice() { return originalPrice; }
    public void setOriginalPrice(BigDecimal originalPrice) { this.originalPrice = originalPrice; }

    public BigDecimal getDiscountedPrice() { return discountedPrice; }
    public void setDiscountedPrice(BigDecimal discountedPrice) { this.discountedPrice = discountedPrice; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
