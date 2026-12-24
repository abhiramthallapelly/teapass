package com.teapass.service;

import com.teapass.dto.DashboardDtos.OwnerDashboardResponse;
import com.teapass.dto.PlanDtos.PlanRequest;
import com.teapass.dto.PlanDtos.PlanResponse;
import com.teapass.dto.RedemptionDtos.RedemptionResponse;
import com.teapass.dto.StallDtos.StallRequest;
import com.teapass.dto.StallDtos.StallResponse;
import com.teapass.dto.SubscriptionDtos.SubscriptionResponse;
import com.teapass.entity.*;
import com.teapass.exception.BadRequestException;
import com.teapass.exception.ResourceNotFoundException;
import com.teapass.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OwnerService {

    private final TeaStallRepository stallRepository;
    private final SubscriptionPlanRepository planRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final RedemptionTransactionRepository redemptionRepository;
    private final PaymentRepository paymentRepository;
    private final SubscriptionService subscriptionService;
    private final RedemptionService redemptionService;
    private final CustomerService customerService;

    public OwnerService(TeaStallRepository stallRepository,
                        SubscriptionPlanRepository planRepository,
                        SubscriptionRepository subscriptionRepository,
                        RedemptionTransactionRepository redemptionRepository,
                        PaymentRepository paymentRepository,
                        SubscriptionService subscriptionService,
                        RedemptionService redemptionService,
                        CustomerService customerService) {
        this.stallRepository = stallRepository;
        this.planRepository = planRepository;
        this.subscriptionRepository = subscriptionRepository;
        this.redemptionRepository = redemptionRepository;
        this.paymentRepository = paymentRepository;
        this.subscriptionService = subscriptionService;
        this.redemptionService = redemptionService;
        this.customerService = customerService;
    }

    @Transactional(readOnly = true)
    public OwnerDashboardResponse getDashboard(User owner) {
        TeaStall stall = stallRepository.findFirstByOwner(owner).orElse(null);
        if (stall == null) {
            return new OwnerDashboardResponse(
                    null, 0, 0, 0, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO,
                    List.of(), List.of(), List.of()
            );
        }

        StallResponse stallResp = customerService.mapToStallResponse(stall);
        long activeSubs = subscriptionRepository.countByStallIdAndStatus(stall.getId(), SubscriptionStatus.ACTIVE);
        long totalSubs = subscriptionRepository.findByStallIdOrderByCreatedAtDesc(stall.getId()).size();

        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = LocalDate.now().atTime(23, 59, 59);
        long todayCups = redemptionRepository.sumCupsRedeemedTodayForStall(stall.getId(), startOfDay, endOfDay);
        BigDecimal todayEstRevenue = stall.getTeaPrice().multiply(BigDecimal.valueOf(todayCups));

        LocalDateTime startOfMonth = LocalDate.now().withDayOfMonth(1).atStartOfDay();
        BigDecimal monthlyRev = paymentRepository.sumRevenueForStallBetweenDates(stall.getId(), startOfMonth, endOfDay);
        BigDecimal allTimeRev = paymentRepository.sumTotalRevenueForStall(stall.getId());

        List<RedemptionResponse> recentRedemptions = redemptionRepository.findByStallIdOrderByRedeemedAtDesc(stall.getId())
                .stream().limit(10).map(redemptionService::mapToRedemptionResponse).collect(Collectors.toList());

        List<SubscriptionResponse> activeCustomers = subscriptionRepository.findByStallIdOrderByCreatedAtDesc(stall.getId())
                .stream().filter(s -> s.getStatus() == SubscriptionStatus.ACTIVE)
                .map(subscriptionService::mapToSubscriptionResponse).collect(Collectors.toList());

        List<PlanResponse> plans = planRepository.findByStallId(stall.getId())
                .stream().map(subscriptionService::mapToPlanResponse).collect(Collectors.toList());

        return new OwnerDashboardResponse(
                stallResp,
                totalSubs,
                activeSubs,
                todayCups,
                todayEstRevenue,
                monthlyRev,
                allTimeRev,
                recentRedemptions,
                activeCustomers,
                plans
        );
    }

    @Transactional(readOnly = true)
    public StallResponse getMyStall(User owner) {
        TeaStall stall = stallRepository.findFirstByOwner(owner)
                .orElseThrow(() -> new ResourceNotFoundException("You have not set up a tea stall profile yet."));
        return customerService.mapToStallResponse(stall);
    }

    @Transactional
    public StallResponse registerOrUpdateStall(User owner, StallRequest request) {
        TeaStall stall = stallRepository.findFirstByOwner(owner).orElse(new TeaStall());
        boolean isNew = stall.getId() == null;

        stall.setOwner(owner);
        stall.setName(request.name().trim());
        stall.setTagline(request.tagline());
        stall.setDescription(request.description());
        stall.setAddress(request.address().trim());
        stall.setCity(request.city().trim());
        stall.setState(request.state());
        stall.setPincode(request.pincode());
        stall.setTeaPrice(request.teaPrice());
        if (request.imageUrl() != null && !request.imageUrl().trim().isEmpty()) {
            stall.setImageUrl(request.imageUrl().trim());
        } else if (isNew) {
            stall.setImageUrl("https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800");
        }
        if (request.openingTime() != null) stall.setOpeningTime(request.openingTime());
        if (request.closingTime() != null) stall.setClosingTime(request.closingTime());

        if (isNew) {
            stall.setStatus(StallStatus.PENDING); // Requires admin approval
            stall.setRatingAvg(BigDecimal.valueOf(4.8));
            stall.setTotalReviews(12);
        }

        stall = stallRepository.save(stall);
        return customerService.mapToStallResponse(stall);
    }

    @Transactional
    public PlanResponse createPlan(User owner, PlanRequest request) {
        TeaStall stall = stallRepository.findFirstByOwner(owner)
                .orElseThrow(() -> new BadRequestException("Please register your tea stall before creating subscription plans."));

        SubscriptionPlan plan = new SubscriptionPlan(
                stall,
                request.name().trim(),
                request.description(),
                request.totalCups(),
                request.dailyLimit(),
                request.validityDays() != null ? request.validityDays() : 30,
                request.originalPrice(),
                request.discountedPrice()
        );
        plan.setActive(request.active() != null ? request.active() : true);
        plan = planRepository.save(plan);

        return subscriptionService.mapToPlanResponse(plan);
    }

    @Transactional
    public PlanResponse updatePlan(User owner, Long planId, PlanRequest request) {
        SubscriptionPlan plan = planRepository.findById(planId)
                .orElseThrow(() -> new ResourceNotFoundException("Plan not found"));

        if (!plan.getStall().getOwner().getId().equals(owner.getId())) {
            throw new BadRequestException("Unauthorized: You do not own this plan.");
        }

        plan.setName(request.name().trim());
        plan.setDescription(request.description());
        plan.setTotalCups(request.totalCups());
        plan.setDailyLimit(request.dailyLimit());
        if (request.validityDays() != null) plan.setValidityDays(request.validityDays());
        plan.setOriginalPrice(request.originalPrice());
        plan.setDiscountedPrice(request.discountedPrice());
        if (request.active() != null) plan.setActive(request.active());

        plan = planRepository.save(plan);
        return subscriptionService.mapToPlanResponse(plan);
    }

    @Transactional
    public PlanResponse togglePlanStatus(User owner, Long planId) {
        SubscriptionPlan plan = planRepository.findById(planId)
                .orElseThrow(() -> new ResourceNotFoundException("Plan not found"));

        if (!plan.getStall().getOwner().getId().equals(owner.getId())) {
            throw new BadRequestException("Unauthorized: You do not own this plan.");
        }

        plan.setActive(!plan.isActive());
        plan = planRepository.save(plan);
        return subscriptionService.mapToPlanResponse(plan);
    }

    @Transactional(readOnly = true)
    public List<PlanResponse> getMyPlans(User owner) {
        TeaStall stall = stallRepository.findFirstByOwner(owner)
                .orElseThrow(() -> new BadRequestException("No registered tea stall found."));
        return planRepository.findByStallId(stall.getId()).stream()
                .map(subscriptionService::mapToPlanResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<SubscriptionResponse> getMySubscribers(User owner) {
        TeaStall stall = stallRepository.findFirstByOwner(owner)
                .orElseThrow(() -> new BadRequestException("No registered tea stall found."));
        return subscriptionRepository.findByStallIdOrderByCreatedAtDesc(stall.getId()).stream()
                .map(subscriptionService::mapToSubscriptionResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<RedemptionResponse> getMyRedemptions(User owner) {
        TeaStall stall = stallRepository.findFirstByOwner(owner)
                .orElseThrow(() -> new BadRequestException("No registered tea stall found."));
        return redemptionRepository.findByStallIdOrderByRedeemedAtDesc(stall.getId()).stream()
                .map(redemptionService::mapToRedemptionResponse)
                .collect(Collectors.toList());
    }
}
