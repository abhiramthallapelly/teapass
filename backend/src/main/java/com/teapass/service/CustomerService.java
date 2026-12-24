package com.teapass.service;

import com.teapass.dto.DashboardDtos.CustomerDashboardResponse;
import com.teapass.dto.PlanDtos.PlanResponse;
import com.teapass.dto.RedemptionDtos.RedemptionResponse;
import com.teapass.dto.StallDtos.StallResponse;
import com.teapass.dto.SubscriptionDtos.DigitalTeaPassCardResponse;
import com.teapass.dto.SubscriptionDtos.SubscriptionResponse;
import com.teapass.entity.*;
import com.teapass.exception.ResourceNotFoundException;
import com.teapass.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CustomerService {

    private final SubscriptionRepository subscriptionRepository;
    private final RedemptionTransactionRepository redemptionRepository;
    private final TeaStallRepository stallRepository;
    private final SubscriptionPlanRepository planRepository;
    private final CustomerProfileRepository profileRepository;
    private final SubscriptionService subscriptionService;
    private final RedemptionService redemptionService;

    public CustomerService(SubscriptionRepository subscriptionRepository,
                           RedemptionTransactionRepository redemptionRepository,
                           TeaStallRepository stallRepository,
                           SubscriptionPlanRepository planRepository,
                           CustomerProfileRepository profileRepository,
                           SubscriptionService subscriptionService,
                           RedemptionService redemptionService) {
        this.subscriptionRepository = subscriptionRepository;
        this.redemptionRepository = redemptionRepository;
        this.stallRepository = stallRepository;
        this.planRepository = planRepository;
        this.profileRepository = profileRepository;
        this.subscriptionService = subscriptionService;
        this.redemptionService = redemptionService;
    }

    @Transactional(readOnly = true)
    public CustomerDashboardResponse getDashboard(User customer) {
        Subscription activeSub = subscriptionRepository.findFirstByCustomerAndStatus(customer, SubscriptionStatus.ACTIVE)
                .orElse(null);

        SubscriptionResponse subResp = null;
        int remainingBalance = 0;
        if (activeSub != null) {
            if (LocalDate.now().isAfter(activeSub.getExpiryDate())) {
                activeSub.setStatus(SubscriptionStatus.EXPIRED);
                subscriptionRepository.save(activeSub);
            } else {
                subResp = subscriptionService.mapToSubscriptionResponse(activeSub);
                remainingBalance = activeSub.getRemainingCredits();
            }
        }

        DigitalTeaPassCardResponse digitalCard = subscriptionService.getDigitalCard(customer);
        long totalConsumed = redemptionRepository.sumTotalCupsRedeemedByCustomer(customer.getId());

        List<Subscription> allSubs = subscriptionRepository.findByCustomerOrderByCreatedAtDesc(customer);
        int activeCount = (int) allSubs.stream().filter(s -> s.getStatus() == SubscriptionStatus.ACTIVE).count();

        List<RedemptionResponse> recentRedemptions = redemptionRepository.findByCustomerOrderByRedeemedAtDesc(customer)
                .stream().limit(10).map(redemptionService::mapToRedemptionResponse).collect(Collectors.toList());

        List<PlanResponse> recommendedPlans = planRepository.findAll().stream()
                .filter(p -> p.isActive() && p.getStall().getStatus() == StallStatus.APPROVED)
                .limit(4)
                .map(subscriptionService::mapToPlanResponse)
                .collect(Collectors.toList());

        return new CustomerDashboardResponse(
                subResp,
                digitalCard,
                remainingBalance,
                totalConsumed,
                activeCount,
                recentRedemptions,
                recommendedPlans
        );
    }

    @Transactional(readOnly = true)
    public List<StallResponse> getStalls(String city, String search) {
        return stallRepository.searchStalls(StallStatus.APPROVED, city, search).stream()
                .map(this::mapToStallResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public StallResponse getStallById(Long id) {
        TeaStall stall = stallRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Tea stall not found with ID: " + id));
        return mapToStallResponse(stall);
    }

    @Transactional(readOnly = true)
    public DigitalTeaPassCardResponse getDigitalCard(User customer) {
        return subscriptionService.getDigitalCard(customer);
    }

    @Transactional(readOnly = true)
    public List<SubscriptionResponse> getSubscriptions(User customer) {
        return subscriptionRepository.findByCustomerOrderByCreatedAtDesc(customer).stream()
                .map(subscriptionService::mapToSubscriptionResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<RedemptionResponse> getTransactions(User customer) {
        return redemptionRepository.findByCustomerOrderByRedeemedAtDesc(customer).stream()
                .map(redemptionService::mapToRedemptionResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<String> getApprovedCities() {
        return stallRepository.findDistinctApprovedCities();
    }

    public StallResponse mapToStallResponse(TeaStall s) {
        return new StallResponse(
                s.getId(),
                s.getOwner().getId(),
                s.getOwner().getFullName(),
                s.getOwner().getEmail(),
                s.getName(),
                s.getTagline(),
                s.getDescription(),
                s.getAddress(),
                s.getCity(),
                s.getState(),
                s.getPincode(),
                s.getTeaPrice(),
                s.getImageUrl(),
                s.getStatus(),
                s.getRatingAvg(),
                s.getTotalReviews(),
                s.getOpeningTime(),
                s.getClosingTime(),
                s.getCreatedAt()
        );
    }
}
