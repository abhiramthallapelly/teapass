package com.teapass.service;

import com.teapass.dto.PlanDtos.PlanResponse;
import com.teapass.dto.SubscriptionDtos.*;
import com.teapass.entity.*;
import com.teapass.exception.BadRequestException;
import com.teapass.exception.ResourceNotFoundException;
import com.teapass.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.security.SecureRandom;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class SubscriptionService {

    private final SubscriptionRepository subscriptionRepository;
    private final SubscriptionPlanRepository planRepository;
    private final TeaStallRepository stallRepository;
    private final RedemptionTransactionRepository redemptionRepository;
    private final SecureRandom random = new SecureRandom();

    public SubscriptionService(SubscriptionRepository subscriptionRepository,
                               SubscriptionPlanRepository planRepository,
                               TeaStallRepository stallRepository,
                               RedemptionTransactionRepository redemptionRepository) {
        this.subscriptionRepository = subscriptionRepository;
        this.planRepository = planRepository;
        this.stallRepository = stallRepository;
        this.redemptionRepository = redemptionRepository;
    }

    public List<PlanResponse> getActivePlansByStall(Long stallId) {
        return planRepository.findByStallIdAndActiveTrue(stallId).stream()
                .map(this::mapToPlanResponse)
                .collect(Collectors.toList());
    }

    public List<PlanResponse> getAllActivePlans() {
        return planRepository.findAll().stream()
                .filter(SubscriptionPlan::isActive)
                .map(this::mapToPlanResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public Subscription createSubscription(User customer, Long planId) {
        SubscriptionPlan plan = planRepository.findById(planId)
                .orElseThrow(() -> new ResourceNotFoundException("Subscription plan not found"));

        if (!plan.isActive()) {
            throw new BadRequestException("This subscription plan is currently not available.");
        }

        TeaStall stall = plan.getStall();
        if (stall.getStatus() != StallStatus.APPROVED) {
            throw new BadRequestException("This tea stall is currently not active for subscriptions.");
        }

        // Check if customer already has an active subscription at this stall
        boolean alreadyActive = subscriptionRepository.existsByCustomerAndStallAndStatus(customer, stall, SubscriptionStatus.ACTIVE);
        if (alreadyActive) {
            throw new BadRequestException("You already have an active TeaPass subscription at " + stall.getName() + ".");
        }

        Subscription sub = new Subscription();
        sub.setCustomer(customer);
        sub.setStall(stall);
        sub.setPlan(plan);
        sub.setTotalCredits(plan.getTotalCups());
        sub.setUsedCredits(0);
        sub.setRemainingCredits(plan.getTotalCups());
        sub.setDailyLimit(plan.getDailyLimit());
        sub.setStartDate(LocalDate.now());
        sub.setExpiryDate(LocalDate.now().plusDays(plan.getValidityDays()));
        sub.setStatus(SubscriptionStatus.ACTIVE);

        // Generate unique passCode e.g. TP-MUMB-4921
        String prefix = stall.getCity().length() >= 4 ? stall.getCity().substring(0, 4).toUpperCase() : "TEA";
        int randomCode = 1000 + random.nextInt(9000);
        String passCode = "TP-" + prefix + "-" + randomCode;
        while (subscriptionRepository.findByPassCode(passCode).isPresent()) {
            randomCode = 1000 + random.nextInt(9000);
            passCode = "TP-" + prefix + "-" + randomCode;
        }
        sub.setPassCode(passCode);

        // Generate secure cryptographic QR Token
        sub.setQrToken("TPQ-" + UUID.randomUUID().toString().replace("-", ""));

        return subscriptionRepository.save(sub);
    }

    @Transactional
    public SubscriptionResponse renewSubscription(User customer, Long subscriptionId) {
        Subscription oldSub = subscriptionRepository.findById(subscriptionId)
                .orElseThrow(() -> new ResourceNotFoundException("Subscription not found"));

        if (!oldSub.getCustomer().getId().equals(customer.getId())) {
            throw new BadRequestException("You can only renew your own subscriptions.");
        }

        Subscription newSub = createSubscription(customer, oldSub.getPlan().getId());
        return mapToSubscriptionResponse(newSub);
    }

    @Transactional(readOnly = true)
    public DigitalTeaPassCardResponse getDigitalCard(User customer) {
        Subscription sub = subscriptionRepository.findFirstByCustomerAndStatus(customer, SubscriptionStatus.ACTIVE)
                .orElse(null);

        if (sub == null) {
            return null;
        }

        // Auto expire check
        if (LocalDate.now().isAfter(sub.getExpiryDate())) {
            sub.setStatus(SubscriptionStatus.EXPIRED);
            subscriptionRepository.save(sub);
            return null;
        }

        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = LocalDate.now().atTime(23, 59, 59);
        long redeemedToday = redemptionRepository.countRedemptionsToday(sub.getId(), startOfDay, endOfDay);
        int remainingDaily = Math.max(0, sub.getDailyLimit() - (int) redeemedToday);
        long daysRemaining = Math.max(0, ChronoUnit.DAYS.between(LocalDate.now(), sub.getExpiryDate()));

        return new DigitalTeaPassCardResponse(
                sub.getId(),
                sub.getPassCode(),
                customer.getFullName(),
                customer.getPhone(),
                sub.getStall().getId(),
                sub.getStall().getName(),
                sub.getStall().getAddress(),
                sub.getStall().getCity(),
                sub.getPlan().getName(),
                sub.getRemainingCredits(),
                sub.getTotalCredits(),
                sub.getDailyLimit(),
                (int) redeemedToday,
                remainingDaily,
                sub.getExpiryDate(),
                daysRemaining,
                sub.getStatus(),
                sub.getQrToken()
        );
    }

    public SubscriptionResponse mapToSubscriptionResponse(Subscription s) {
        long daysRemaining = 0;
        if (s.getExpiryDate() != null) {
            daysRemaining = ChronoUnit.DAYS.between(LocalDate.now(), s.getExpiryDate());
            if (daysRemaining < 0) daysRemaining = 0;
        }

        return new SubscriptionResponse(
                s.getId(),
                s.getPassCode(),
                s.getCustomer().getId(),
                s.getCustomer().getFullName(),
                s.getCustomer().getEmail(),
                s.getStall().getId(),
                s.getStall().getName(),
                s.getStall().getAddress(),
                s.getStall().getCity(),
                s.getPlan().getId(),
                s.getPlan().getName(),
                s.getTotalCredits(),
                s.getUsedCredits(),
                s.getRemainingCredits(),
                s.getDailyLimit(),
                s.getStartDate(),
                s.getExpiryDate(),
                s.getStatus(),
                s.getQrToken(),
                daysRemaining,
                s.getCreatedAt()
        );
    }

    public PlanResponse mapToPlanResponse(SubscriptionPlan p) {
        BigDecimal savings = p.getOriginalPrice().subtract(p.getDiscountedPrice());
        int percentage = 0;
        if (p.getOriginalPrice().compareTo(BigDecimal.ZERO) > 0) {
            percentage = savings.multiply(BigDecimal.valueOf(100))
                    .divide(p.getOriginalPrice(), 0, RoundingMode.HALF_UP).intValue();
        }

        return new PlanResponse(
                p.getId(),
                p.getStall().getId(),
                p.getStall().getName(),
                p.getStall().getCity(),
                p.getName(),
                p.getDescription(),
                p.getTotalCups(),
                p.getDailyLimit(),
                p.getValidityDays(),
                p.getOriginalPrice(),
                p.getDiscountedPrice(),
                savings,
                percentage,
                p.isActive(),
                p.getCreatedAt()
        );
    }
}
