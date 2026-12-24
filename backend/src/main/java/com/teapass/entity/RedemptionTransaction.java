package com.teapass.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "redemption_transactions", indexes = {
    @Index(name = "idx_rdm_sub", columnList = "subscription_id"),
    @Index(name = "idx_rdm_stall", columnList = "stall_id"),
    @Index(name = "idx_rdm_customer", columnList = "customer_id"),
    @Index(name = "idx_rdm_ref", columnList = "transaction_ref", unique = true)
})
public class RedemptionTransaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "transaction_ref", nullable = false, unique = true, length = 50)
    private String transactionRef;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "subscription_id", nullable = false)
    private Subscription subscription;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "stall_id", nullable = false)
    private TeaStall stall;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private User customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "redeemed_by_owner_id", nullable = false)
    private User redeemedByOwner;

    @Column(name = "cups_redeemed", nullable = false)
    private int cupsRedeemed = 1;

    @Column(name = "credits_before", nullable = false)
    private int creditsBefore;

    @Column(name = "credits_after", nullable = false)
    private int creditsAfter;

    @Enumerated(EnumType.STRING)
    @Column(name = "redemption_method", nullable = false, length = 30)
    private RedemptionMethod redemptionMethod = RedemptionMethod.QR_SCAN;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private RedemptionStatus status = RedemptionStatus.SUCCESS;

    @Column(length = 255)
    private String notes;

    @Column(name = "redeemed_at", nullable = false, updatable = false)
    private LocalDateTime redeemedAt;

    public RedemptionTransaction() {}

    @PrePersist
    protected void onCreate() {
        this.redeemedAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTransactionRef() { return transactionRef; }
    public void setTransactionRef(String transactionRef) { this.transactionRef = transactionRef; }

    public Subscription getSubscription() { return subscription; }
    public void setSubscription(Subscription subscription) { this.subscription = subscription; }

    public TeaStall getStall() { return stall; }
    public void setStall(TeaStall stall) { this.stall = stall; }

    public User getCustomer() { return customer; }
    public void setCustomer(User customer) { this.customer = customer; }

    public User getRedeemedByOwner() { return redeemedByOwner; }
    public void setRedeemedByOwner(User redeemedByOwner) { this.redeemedByOwner = redeemedByOwner; }

    public int getCupsRedeemed() { return cupsRedeemed; }
    public void setCupsRedeemed(int cupsRedeemed) { this.cupsRedeemed = cupsRedeemed; }

    public int getCreditsBefore() { return creditsBefore; }
    public void setCreditsBefore(int creditsBefore) { this.creditsBefore = creditsBefore; }

    public int getCreditsAfter() { return creditsAfter; }
    public void setCreditsAfter(int creditsAfter) { this.creditsAfter = creditsAfter; }

    public RedemptionMethod getRedemptionMethod() { return redemptionMethod; }
    public void setRedemptionMethod(RedemptionMethod redemptionMethod) { this.redemptionMethod = redemptionMethod; }

    public RedemptionStatus getStatus() { return status; }
    public void setStatus(RedemptionStatus status) { this.status = status; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public LocalDateTime getRedeemedAt() { return redeemedAt; }
    public void setRedeemedAt(LocalDateTime redeemedAt) { this.redeemedAt = redeemedAt; }
}
