package com.teapass.dto;

import java.math.BigDecimal;
import java.util.List;

public class DashboardDtos {

    public record CustomerDashboardResponse(
            SubscriptionDtos.SubscriptionResponse activeSubscription,
            SubscriptionDtos.DigitalTeaPassCardResponse digitalCard,
            int remainingTeaBalance,
            long totalCupsConsumed,
            int totalActiveSubscriptions,
            List<RedemptionDtos.RedemptionResponse> recentRedemptions,
            List<PlanDtos.PlanResponse> recommendedPlans
    ) {}

    public record OwnerDashboardResponse(
            StallDtos.StallResponse stall,
            long totalSubscribers,
            long activeSubscriptions,
            long todayRedeemedCups,
            BigDecimal todayEstimatedRevenue,
            BigDecimal monthlyRevenue,
            BigDecimal allTimeRevenue,
            List<RedemptionDtos.RedemptionResponse> recentRedemptions,
            List<SubscriptionDtos.SubscriptionResponse> activeCustomers,
            List<PlanDtos.PlanResponse> plans
    ) {}

    public record AdminDashboardResponse(
            long totalCustomers,
            long totalTeaStalls,
            long approvedStalls,
            long pendingStallApprovals,
            long activeSubscriptions,
            long totalRedemptions,
            BigDecimal totalPlatformRevenue,
            List<StallDtos.StallResponse> pendingStalls,
            List<PaymentDtos.PaymentResponse> recentTransactions,
            List<DailyStatItem> analyticsTrend
    ) {}

    public record DailyStatItem(
            String date,
            long redemptions,
            BigDecimal revenue
    ) {}
}
